import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Raycaster } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { loadBirdModel } from './model.mjs'
import { metresPerUnit } from '../Habitat/flightTable.ts'

const { maintenance, releasePose, createBird, createFeet, mountainGem, Group, Vector3,
  createSway, perchFrames } = await loadBirdModel()

// Reuse the actual branch geometry without loading its bitmap materials in Node.
const bytes = readFileSync(new URL('../ThirdParty/Feather/public/branch.glb', import.meta.url))
const end = 20 + bytes.readUInt32LE(12)
const gltf = JSON.parse(bytes.toString('utf8', 20, end))
for (const m of gltf.meshes) for (const primitive of m.primitives) delete primitive.material
bytes.fill(32, 20, end)
bytes.write(JSON.stringify(gltf), 20, end - 20)
const { scene } = await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), '')

function fixture(t) {
  const bird = createBird({ species: mountainGem, seed: 432 })
  t.after(() => bird.dispose())
  const at = perchFrames(scene), sway = createSway(), root = new Group()
  root.add(bird.root)
  const feet = createFeet(bird, at, sway)
  const care = maintenance(bird, at, sway)
  const { rest, bones } = bird.rig
  const span = rest.head.worldPos.distanceTo(rest.chest.worldPos)
  const head = new Vector3(), chest = new Vector3(), tip = new Vector3()
  bird.setPerch(at, [-.25, .65])
  bird.mind.quiet = true
  function seat(x) {
    bird.root.position.x = x
    bird.layer('hop').reseat()
    sway.load(x)
    sway.settle()
    sway.push(x, .65, .8)
  }
  function step(dt = 1/60) {
    sway.update(dt)
    sway.at(bird.root.position.x, root.position)
    bird.update(dt)
    feet()
    root.updateMatrixWorld(true)
    bird.billTip(tip)
    bones.head.getWorldPosition(head)
    bones.chest.getWorldPosition(chest)
    assert.equal(bird.pose.grip, 1)
    assert.ok(tip.toArray().every(Number.isFinite))
    return head.distanceTo(chest) / span
  }
  return { bird, care, seat, step, tip, sway, bones }
}

test('a closed bill wipes the rising bark only within reach, without pulling the neck', t => {
  const { bird, care, seat, step, tip, sway, bones } = fixture(t)
  const surface = perchFrames(scene, [-.5, 1.15])
  const frame = { point: new Vector3(), tangent: new Vector3(), up: new Vector3(), radius: 0 }
  const expected = new Vector3(), axis = new Vector3()
  const skin = bird.root.getObjectByName('bird.skin')
  const ray = new Raycaster()
  let worst = 0, tightest = Infinity, maxSpan = 0, contactSteps = 0
  for (const x of [-.25, -.18, -.10, -.03, 0, .05, .10, .14, .18, .20, .23, .25, .29, .43, .65]) {
    seat(x)
    let start, end
    for (let i = 0; i <= 126; ++i) {
      bird.onPose = () => care.pose('clean', i / 126, 1)
      const span = step()
      maxSpan = Math.max(maxSpan, span)
      assert.ok(span <= 1.02 && span >= .84, 'head to chest span ' + span)
      if (bird.pose.reachWeight === 0) continue
      assert.equal(bird.pose.jaw, 0)
      assert.equal(bird.pose.tongueOut, 0)
      assert.ok(surface(tip.x, frame))
      sway.at(frame.point.x, expected).add(frame.point)
      tightest = Math.min(tightest, tip.y - expected.y)
      if (i % 6 === 0) {
        skin.computeBoundingSphere()
        ray.set(tip, bones.bill.getWorldPosition(axis).sub(tip).normalize())
        assert.ok(ray.intersectObject(skin, false).every(h => h.distance > bird.species.bill.length),
          'bill crosses breast')
      }
      if (bird.pose.reachWeight === 1) {
        start ??= tip.x
        end = tip.x
        contactSteps++
        worst = Math.max(worst, expected.distanceTo(tip))
      }
    }
    if (x === .2 || x === -.03) assert.ok(start - end > .05, 'one inward stroke along the twig')
    if (x >= .29) assert.equal(start, undefined, 'use a flick at the far end')
    assert.equal(bird.pose.reachWeight, 0)
  }
  assert.ok(contactSteps > 160)
  assert.ok(worst < .005, 'bill tip to moving bark ' + worst)
  assert.ok(tightest >= 0, 'below bark by ' + -tightest)
  t.diagnostic(JSON.stringify({ contactSteps, maxSpan, maxErrorMm: worst * metresPerUnit * 1000 }))
})

test('an unreachable side gets a flick, a stretch opens just the selected folded wing', t => {
  const { bird, care, seat, step } = fixture(t)
  seat(.2)
  const { pose } = bird
  for (const [side, selected, other] of [[1, 'L', 'R'], [-1, 'R', 'L']]) {
    bird.onPose = () => care.pose('stretch', .5, side)
    step()
    assert.ok(pose.wing[selected].out > .3 && pose.wing[selected].twist > .2)
    assert.equal(pose.wing[other].out, 0)
    assert.equal(pose.wing[selected].spread, 0)
    bird.onPose = () => care.pose('stretch', 1, side)
    step()
    assert.equal(pose.wing[selected].out, 0)
  }
  const yaw = []
  for (const progress of [.31,.42,.52,.64]) {
    bird.onPose = () => care.pose('clean', progress, -1)
    step()
    assert.equal(pose.reachWeight, 0)
    yaw.push(pose.headYaw)
  }
  assert.ok(yaw[0] < yaw[1] && yaw[1] > yaw[2] && yaw[2] < yaw[3])
})

test('a startle during a wipe releases the pinned head while the chest still supports it', t => {
  const { bird, care, seat, step } = fixture(t)
  seat(.2)
  bird.layer('hop').hold = true
  const release = releasePose()
  for (const progress of [.36, .45, .5, .59, .63]) {
    bird.onPose = () => care.pose('clean', progress, 1)
    step()
    assert.ok(bird.pose.reachWeight > 0)
    release.begin(bird.pose, bird.mind.t, true)
    bird.startle(.83)
    bird.onPose = p => release.apply(p, bird.mind.t)
    for (let i = 0; i < 40; ++i) {
      const span = step(1/120)
      assert.ok(span < 1.06, 'neck stretched during release ' + span)
      if (i >= 18) assert.equal(bird.pose.reachWeight, 0)
    }
  }
})
