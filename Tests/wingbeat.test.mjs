import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadBirdModel } from './model.mjs'

const { createBird, mountainGem, createNectarFlight, createWingbeat, WingFrame,
  Group, Vector3, ShaderLib } = await loadBirdModel()

function fixture(t) {
  const b = createBird({ species: mountainGem, seed: 432 })
  t.after(() => b.dispose())
  const g = new Group()
  g.add(b.root)
  b.mind.quiet = true
  const nectar = createNectarFlight(b, g, new Vector3(1.4, .71, .2))
  const wing = createWingbeat(b, nectar)
  b.onPose = pose => { nectar.pose(pose); wing.steer(pose) }
  const arc = b.root.getObjectByName('bird.wingBlur.L')
  function step(dt, present = true) {
    g.position.set(0, 0, 0)
    nectar.update(dt)
    b.update(dt)
    wing.update(present)
    g.updateMatrixWorld(true)
  }
  return { b, arc, nectar, wing, step }
}

const tau = 2 * Math.PI
const distance = (a,b) => Math.abs(a-b)
const phaseStep = (a,b) => (b - a + tau) % tau

test('folded and airborne remiges share a single surface and the depth pass follows it', t => {
  const { b, arc, wing } = fixture(t)
  const { geometry, material, customDepthMaterial } = b.feathers.flight
  const { aFlight, aData, uv, position } = geometry.attributes
  const shafts = new Set()
  for (const v of geometry.index.array) {
    if (aData.getW(v) !== 3 || aData.getY(v) < 1.5) continue
    assert.ok(aData.getY(v) < 3.5, 'duplicate spread blade')
    const name = b.rig.list[aFlight.getW(v)].name
    assert.match(name, /^(primary|secondary)\./)
    shafts.add(name)
  }
  assert.equal(shafts.size, 32)
  assert.equal(arc.visible, false)
  assert.equal(wing.exposure, 0)
  let uniform
  for (const [mat, source] of [[material, ShaderLib.standard], [customDepthMaterial, ShaderLib.depth]]) {
    const shader = { ...source, uniforms: {} }
    mat.onBeforeCompile(shader, {})
    assert.match(shader.vertexShader, /getBoneMatrix\(aFlight.w\)/)
    assert.match(shader.fragmentShader, /vWingFade.*discard/)
    uniform ??= shader.uniforms.uWingExposure
    assert.equal(uniform, shader.uniforms.uWingExposure)
  }
  // Reconstruct the same two skinned endpoints as the shader. The tip
  // must not disappear into a quill, cross the midline or snap open.
  const index = b.rig.index('primary.L.10')
  const i = Array.from({length: position.count}, (_, j) => j).find(j =>
    aFlight.getW(j) === index && uv.getY(j) === 1 && uv.getX(j) === 0)
  const folded = new Vector3().fromBufferAttribute(position, i)
  const local = new Vector3().fromBufferAttribute(aFlight, i).applyMatrix4(b.rig.skeleton.boneInverses[index])
  const frame = new WingFrame(b.rig.wings.L)
  let last, min = Infinity, max = 0
  for (let j = 0; j <= 500; j++) {
    const spread = j / 500
    frame.sample(0, 0, spread, 0)
    frame.apply()
    b.root.updateMatrixWorld(true)
    const u = Math.min(1, spread / .52)
    const tip = b.feathers.flight.applyBoneTransform(i, folded.clone())
      .lerp(local.clone().applyMatrix4(b.rig.list[index].matrixWorld), u*u*(3-2*u))
    min = Math.min(min, tip.distanceTo(b.rig.bones['shoulder.L'].getWorldPosition(new Vector3())))
    if (last) max = Math.max(max, tip.distanceTo(last))
    assert.ok(tip.x > -.03)
    last = tip
  }
  t.diagnostic('min shoulder-tip span ' + min + ', max displacement per 0.002 spread ' + max)
  assert.ok(min > 1.14 && max < .01)
})

test('sweep, pitch reversal, wrist lag and mirrored endpoints stay continuous around the cycle', t => {
  const { b } = fixture(t)
  const frames = [new WingFrame(b.rig.wings.L), new WingFrame(b.rig.wings.R)]
  let min = Infinity, max = -Infinity, last, previous, maxRotation = 0
  const wristPitch = []
  for (let j = 0; j <= 720; j++) {
    for (const f of frames) {
      f.sample(tau * j / 720, 1, 1, 0)
      f.apply()
    }
    const [l,r] = frames
    const endpoints = frames.map(f => {
      const bone = f.wing.primaries.at(-1)
      return new Vector3(0, 0, .9).applyQuaternion(bone.quaternion).add(bone.position)
        .applyQuaternion(f.hand).add(f.wrist)
    })
    const tip = endpoints[0]
    assert.ok(tip.distanceTo(endpoints[1].multiply(new Vector3(-1,1,1))) < 1e-7)
    assert.ok(l.wrist.distanceTo(r.wrist.clone().multiply(new Vector3(-1,1,1))) < 1e-7)
    assert.ok(tip.length() > 1.18 && tip.length() < 1.23)
    const angle = Math.atan2(tip.z, tip.x) * 180 / Math.PI
    min = Math.min(min, angle)
    max = Math.max(max, angle)
    if (last) {
      assert.ok(last.distanceTo(tip) < .014)
      for (const [i, bone] of l.wing.bones.entries())
        maxRotation = Math.max(maxRotation, previous[i].angleTo(bone.quaternion))
    }
    previous = l.wing.bones.map(bone => bone.quaternion.clone())
    last = tip
    if (j === 180 || j === 540) {
      wristPitch.push(new Vector3(0,1,0).applyQuaternion(l.hand).y)
      const wrist = Math.atan2(l.wrist.z, l.wrist.x)
      assert.ok(j === 180 ? angle < wrist * 180 / Math.PI : angle > wrist * 180 / Math.PI)
    }
  }
  t.diagnostic('sweep ' + min + ' to ' + max + ' deg, max local rotation ' + maxRotation + ' rad per 1/720 cycle')
  assert.ok(min < -55 && max > 50 && maxRotation < .04)
  assert.ok(wristPitch[0] > .7 && wristPitch[1] < -.7)
})

test('nectar approach, feeding, pause and interrupted retreat keep one forward beat clock', t => {
  const { b, wing, arc, step, nectar } = fixture(t)
  for (const cut of [.18, .26, .42, 1.46, 1.83, 3.75, Infinity]) {
    assert.ok(nectar.start())
    for (let j = 0; j < 1100 && nectar.active; j++) {
      if (j / 240 >= cut) nectar.interrupt()
      const before = wing.phase, spread = b.pose.wing.L.spread
      step(1/240)
      if (!nectar.active) break
      const hz = phaseStep(before, wing.phase) * 240 / tau
      assert.ok(hz >= 30.299 && hz <= 35.501, 'rewind or phase jump at ' + cut)
      if (cut === Infinity && j === 239) assert.ok(distance(hz, 30.3) < 1e-7)
      if (cut === Infinity && j === 479) {
        assert.ok(distance(hz, 35.5) < 1e-7)
        assert.equal(wing.exposure, 1)
        const captured = wing.phase
        wing.sharp = true
        assert.equal(arc.visible, false)
        assert.equal(wing.exposure, 0)
        wing.sharp = false
        assert.equal(wing.phase, captured)
        assert.equal(arc.visible, true)
      }
      assert.ok(distance(spread, b.pose.wing.L.spread) < .035)
      assert.equal(b.pose.wing.L.spread, b.pose.wing.R.spread)
      if (wing.exposure) assert.equal(b.pose.wing.L.spread, 1)
    }
    assert.equal(nectar.active, false)
    assert.equal(b.pose.wing.L.spread, 0)
    assert.equal(arc.visible, false)
  }
})

test('takeoff and landing bracket full strokes, including the invisible leg of flight', t => {
  const { b, wing, arc, step } = fixture(t)
  const flee = b.layer('flee')
  const phases = new Set()
  assert.ok(b.flee())
  let spread = 0, early = 0, late = 0
  for (let j = 0; j < 1100 && b.fleeing; j++) {
    step(1/120)
    phases.add(flee.phase)
    const s = b.pose.wing.L.spread
    assert.ok(s >= 0 && s <= 1 && distance(s,spread) < .06)
    assert.equal(b.plumage.uWingSpread.value.x, s)
    if (!flee.perched) {
      assert.equal(s, 1)
      assert.equal(wing.exposure, 1)
    }
    if (wing.exposure && flee.phase === 'ready') early++
    if (wing.exposure && flee.phase === 'land') late++
    spread = s
  }
  assert.deepEqual([...phases], ['ready','takeoff','away','approach','brake','land','idle'])
  assert.ok(early > 7 && late > 5)
  assert.equal(spread, 0)
  assert.equal(arc.visible, false)
  assert.equal(wing.exposure, 0)
})

test('exposure uploads only for presented power changes and attenuates aliasing', t => {
  const { wing, arc, nectar, step } = fixture(t)
  const shader = { ...ShaderLib.basic, uniforms: {} }
  arc.material.onBeforeCompile(shader, {})
  const gain = shader.uniforms.uPhase.value
  const { position, normal } = arc.geometry.attributes
  assert.ok(nectar.start())
  let uploads = 0
  for (let i=0; i<15; i++) {
    wing.frameDuration = 1/30
    const before = position.version, phase = wing.phase
    step(1/60, false)
    assert.notEqual(wing.phase, phase)
    assert.equal(position.version, before)
    step(1/60)
    uploads += position.version - before
    assert.equal(position.version, normal.version)
  }
  assert.ok(uploads > 0 && uploads <= 4)
  assert.ok(arc.visible)
  const full = position.version
  for (const rate of [24,30,60,120]) {
    wing.frameDuration = 1/rate
    step(1/120)
    if (rate < 60) assert.equal(gain.length(), 0)
    else if (rate === 60) assert.ok(gain.length() > 0 && gain.length() < .05)
    else assert.ok(gain.length() > .17)
    assert.equal(position.version, full)
  }
})

test('landing reveals the vanes gradually and folds them before the perch action ends', t => {
  const { b, wing, arc, step, nectar } = fixture(t)
  for (const visit of [true, false]) {
    const timing = visit ? nectar : b.layer('flee')
    assert.ok(visit ? nectar.start() : b.flee())
    let previous = 1, maxFade = 0, firstSolid = 0, closed = 0, folding = 0
    let paused = false
    for (let i = 0; i < 1200 && timing.active; i++) {
      step(1/120)
      const down = timing.wingLanding
      if (!down) continue
      const s = b.pose.wing.L.spread
      assert.ok(wing.exposure <= previous)
      maxFade = Math.max(maxFade, previous - wing.exposure)
      previous = wing.exposure
      if (!paused && wing.exposure > 0 && wing.exposure < 1) {
        const phase = wing.phase
        wing.sharp = true
        assert.equal(arc.visible, false)
        wing.sharp = false
        assert.equal(wing.exposure, previous)
        assert.equal(wing.phase, phase)
        paused = true
      }
      if (s > 0 && s < 1) {
        assert.equal(wing.exposure, 0)
        if (!firstSolid) firstSolid = down
        if (s >= .25 && s <= .85) folding++
      }
      if (!s && !closed) closed = down
    }
    t.diagnostic(JSON.stringify({ visit, maxFade, firstSolid, closed, folding }))
    assert.ok(paused && !timing.active && closed > firstSolid && firstSolid > 0)
    assert.ok(maxFade < .3, 'no single 120 Hz step replaces most of the wing shadow')
    assert.ok(folding >= (visit ? 18 : 21), 'readable intermediate wrist positions')
    assert.equal(b.pose.wing.L.spread, 0)
    assert.equal(arc.visible, false)
  }
})
