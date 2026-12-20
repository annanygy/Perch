import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Raycaster } from 'three'
import { loadBirdModel } from './model.mjs'

const { createBird, mountainGem, releasePose, Vector3 } = await loadBirdModel()
const shot = { dur: 4.845942047424614, order: [2, 0, 1], seed: 2.1411926485598087, tBreak: .5139398840814828 }

// Compare the centreline endpoints of each nape vane, including the lift
// about its hinge before skinning (the order used in plumageMaterial).
function napeStretch(bird) {
  const mesh = bird.root.getObjectByName('bird.contour')
  const { position, uv, aData, aHinge, aRoot } = mesh.geometry.attributes
  const { uLift, uFluff, uCrest } = bird.plumage
  const a = new Vector3(), b = new Vector3(), root = new Vector3(), axis = new Vector3()
  const vanes = []
  let start = -1
  for (let i = 0; i < position.count; i++) {
    if (uv.getX(i) !== 0) continue
    if (uv.getY(i) === 0) start = i
    if (uv.getY(i) !== 1 || aData.getY(i) > 1 || start < 0) continue
    if (aRoot.getZ(i) > -.025 || aRoot.getY(i) < .63 || aRoot.getY(i) > .90) continue
    assert.ok(a.fromBufferAttribute(aRoot, start).equals(b.fromBufferAttribute(aRoot, i)))
    const length = a.fromBufferAttribute(position, start).distanceTo(b.fromBufferAttribute(position, i))
    vanes.push({ start, end: i, length })
  }
  assert.ok(vanes.length > 1000)
  function vertex(i, out) {
    const s = aData.getY(i) * 7, k = Math.min(6, Math.floor(s)), t = s - k
    const wave = uLift.value[k] * (1 - t) + uLift.value[k + 1] * t
    const angle = aData.getZ(i) * (uFluff.value + wave) * (.6 + .8 * aData.getX(i))
      + (aData.getW(i) === 2 ? uCrest.value : 0)
    out.fromBufferAttribute(position, i).sub(root.fromBufferAttribute(aRoot, i))
      .applyAxisAngle(axis.fromBufferAttribute(aHinge, i), angle).add(root)
    return mesh.applyBoneTransform(i, out)
  }
  return () => {
    let peak = 0
    for (const { start, end, length } of vanes)
      peak = Math.max(peak, vertex(start, a).distanceTo(vertex(end, b)) / length)
    return peak
  }
}

function fixture(t) {
  const bird = createBird({ species: mountainGem, seed: 432 })
  t.after(() => bird.dispose())
  bird.mind.quiet = true
  const { rest, bones } = bird.rig
  const span = rest.head.worldPos.distanceTo(rest.chest.worldPos)
  const skin = bird.root.getObjectByName('bird.skin')
  const ray = new Raycaster()
  const head = new Vector3(), chest = new Vector3(), tip = new Vector3()
  const jawTip = new Vector3(), jawMid = new Vector3(), base = new Vector3()
  // The jaw rotates about a different hinge. Convert bill-local samples
  // to jaw bind space before applying the animated jaw transform.
  const jawPoint = (y, z) => new Vector3(0, y, z).applyQuaternion(rest.bill.worldQuat)
    .add(rest.bill.worldPos).sub(rest.jaw.worldPos).applyQuaternion(rest.jaw.worldQuat.clone().invert())
  const distal = jawPoint(-.016, .399), mid = jawPoint(-.008, .20)
  function clear(a, b) {
    ray.ray.origin.copy(a)
    ray.ray.direction.subVectors(b, a).normalize()
    ray.far = a.distanceTo(b)
    assert.equal(ray.intersectObject(skin, false).length, 0, 'bill axis passes through body')
  }
  function step(dt) {
    bird.update(dt)
    bird.root.updateMatrixWorld(true)
    bones.head.getWorldPosition(head)
    bones.chest.getWorldPosition(chest)
    bird.billTip(tip)
    assert.equal(bird.pose.grip, 1)
    return head.distanceTo(chest) / span
  }
  function checkBill() {
    skin.computeBoundingSphere()
    bones.bill.getWorldPosition(base)
    bones.jaw.localToWorld(jawTip.copy(distal))
    bones.jaw.localToWorld(jawMid.copy(mid))
    clear(tip, base)
    clear(jawTip, jawMid)
    clear(jawMid, base)
  }
  return { bird, rest, bones, step, tip, checkBill }
}

test('underwing grooming keeps the crown compact and still reaches the flank on both sides', t => {
  const { bird, rest, bones, step, tip, checkBill } = fixture(t)
  const layer = bird.layer('preen')
  const stretch = napeStretch(bird)
  for (const [side, fps] of [['L', 60], ['R', 60], ['L', 30], ['R', 24]]) {
    for (let i = 0; i < 2 * fps; i++) step(1 / fps)
    assert.ok(bird.preen(side))
    if (fps === 60) {
      Object.assign(layer, shot)
      layer.spot.copy(layer.spots[side][layer.order[0]])
    }
    let maxVane = 0, maxSpan = 0, maxHead = 0, visits = 0, inContact = false, contacts = 0
    for (let i = 0; i < 6 * fps && bird.preening; i++) {
      const span = step(1 / fps)
      if (fps === 60) maxVane = Math.max(maxVane, stretch())
      maxSpan = Math.max(maxSpan, span)
      maxHead = Math.max(maxHead, bones.head.position.length() / rest.head.pos.length())
      assert.ok(span > .8 && span < 1.4, 'head-chest span ' + span)
      assert.ok(maxHead < 1.75, 'upper neck stretch ' + maxHead)
      if (bird.pose.reachWeight > 0) checkBill()
      if (bird.pose.reachWeight !== 1) continue
      // Aim at the actual folded-wing surface, allowing short nibbling strokes.
      const local = bones.hips.worldToLocal(tip.clone()).add(rest.hips.worldPos)
      const gap = local.distanceTo(layer.spot)
      if (gap < .02) {
        if (!inContact) visits++
        inContact = true
        contacts++
        assert.ok(bird.pose.wing[side].out > .3)
        assert.ok(Math.sign(local.x) === (side === 'L' ? 1 : -1))
      } else if (gap > .08) inContact = false
    }
    if (fps === 60) assert.ok(maxVane < 3.6, 'stretched nape feather ' + maxVane)
    assert.ok(!bird.preening && !bird.mind.gazeLock)
    assert.equal(bird.pose.groomTurn, 0)
    assert.equal(visits, 2, 'withdraw and reinsert between bouts')
    assert.ok(contacts > fps * .75)
    t.diagnostic(JSON.stringify({ side, fps, maxSpan, maxHead, maxVane: maxVane || undefined, contacts }))
  }
})

test('a startle uncurls the neck without dropping the grooming pose in one frame', t => {
  const { bird, step, bones } = fixture(t)
  const recovery = releasePose()
  const dt = 1 / 120
  bird.onPose = p => recovery.apply(p, bird.mind.t)
  for (const side of ['L', 'R']) {
    for (let i = 0; i < 240; ++i) step(dt)
    assert.ok(bird.preen(side))
    for (let i = 0; i < 170; ++i) step(dt)
    assert.equal(bird.pose.groomTurn, 1)
    const before = bones.neck2.getWorldPosition(new Vector3())
    recovery.begin(bird.pose, bird.mind.t)
    bird.startle(.83)
    for (let i = 0; i < 46; ++i) {
      const span = step(dt)
      assert.ok(span < 1.42 && span > .7, 'neck span on release ' + span)
      if (!i) assert.ok(before.distanceTo(bones.neck2.getWorldPosition(new Vector3())) < .012)
      if (i > 18) assert.equal(bird.pose.reachWeight, 0)
    }
    assert.equal(bird.pose.groomTurn, 0)
    assert.ok(!bird.preening && !bird.mind.gazeLock)
  }
})
