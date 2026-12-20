import assert from 'node:assert/strict'
import test from 'node:test'
import { Euler, Quaternion } from 'three'
import { loadBirdModel } from './model.mjs'

const { createBird, mountainGem, createBlossom, createNectarFlight, createWingbeat,
  Vector3, Group, Scene, ShaderLib } = await loadBirdModel()
const deg = 180 / Math.PI
const range = xs => Math.max(...xs) - Math.min(...xs)
const at = bone => bone.getWorldPosition(new Vector3())

function fixture(t, flower, mouth) {
  const bird = createBird({ species: mountainGem, seed: 432 })
  t.after(() => bird.dispose())
  const rider = new Group()
  rider.add(bird.root)
  bird.mind.quiet = true
  const visit = createNectarFlight(bird, rider, flower, mouth)
  const beat = createWingbeat(bird, visit)
  bird.onPose = p => { visit.pose(p); beat.steer(p) }
  function step(dt) {
    rider.position.set(0,0,0)
    visit.update(dt)
    beat.frameDuration = dt
    bird.update(dt)
    beat.update()
    rider.updateMatrixWorld(true)
  }
  return { bird, visit, beat, flight: beat.flight, step, rider }
}

test('a flower impulse moves the pelvis under the fixed gaze and the tail follows, then settles', t => {
  const flower = new Vector3(0,.72,1.5), mouth = new Vector3(0,.74,1.44)
  const { bird, visit, step, flight } = fixture(t, flower, mouth)
  const { head, hips } = bird.rig.bones
  const rate = 120, dt = 1/rate
  const trials = []
  for (const sign of [0, 1, -1]) {
    const rows = []
    assert.ok(visit.start())
    for (let i=1; visit.active && i<5*rate; i++) {
      const time = i*dt
      // A translated tube with exactly the same attitude. All three
      // trials have the same route. Only the observed flower differs.
      const x = sign * .023 * Math.max(0, Math.min(1, (time-1.68)/.08))
      flower.x = mouth.x = x
      step(dt)
      if (time >= 1.55 && time <= 2.4) {
        assert.ok(bird.billTip(new Vector3()).distanceTo(flower) < 1e-6)
        rows.push({ time, gaze: at(head).sub(flower), axis: at(head).sub(at(hips)),
          roll: bird.pose.bodyRoll, tail: bird.pose.tailYaw,
          delta: flight.wings.L.load - flight.wings.R.load, side: flight.force.x })
      }
    }
    assert.ok(!visit.active)
    flower.x = mouth.x = 0
    trials.push(rows)
  }
  const [still, left, right] = trials
  assert.ok(range(still.map(r=>r.roll)) < .0002)
  assert.ok(range(still.map(r=>r.delta)) < .0002)
  for (const rows of trials) {
    assert.ok(rows.every(r=>r.gaze.distanceTo(still[0].gaze) < 1e-6))
  }
  for (const [sign, rows] of [[1,left],[-1,right]]) {
    const first = rows.find(r => r.time >= 1.75)
    assert.ok(sign*first.side > .001 && sign*first.delta < -.01)
    assert.ok(sign*first.roll < -.01 && sign*first.axis.x > .008)
    const peak = key => rows.reduce((a,b) => Math.abs(a[key])>Math.abs(b[key]) ? a : b)
    assert.ok(peak('tail').time > peak('roll').time)
    assert.ok(rows.some(r=>sign*r.side < -.001), 'brake after the branch stops')
    assert.ok(Math.abs(rows.at(-1).roll) < .003)
    assert.ok(Math.abs(rows.at(-1).delta) < .003)
  }
  assert.ok(left.every((r,i)=>Math.abs(r.roll + right[i].roll) < .0002))
})

test('natural brush response remains visible under full insertion across simulation rates', t => {
  const bloom = createBlossom(new Scene()), base = new Vector3(1.4,.71,.2)
  const { bird, visit, step } = fixture(t,bloom.nectar,bloom.mouth)
  const { head, hips } = bird.rig.bones
  const ranges = []
  for (const rate of [36,60,120,480]) {
    const dt = 1/rate, angles = [], chest = []
    for (let i=0;i<5*rate;i++) bloom.update(base,dt,i*dt,0,false)
    assert.ok(visit.start())
    for (let i=1;i<5*rate && visit.active;i++) {
      const time = i*dt
      bloom.update(base,dt,5+time,0,true)
      step(dt)
      const prior = visit.sips
      visit.touch(dt,bloom.drain)
      if (prior!==visit.sips) bloom.brush()
      if (time >= 1.55 && time <= 2.3) {
        assert.equal(visit.insertion,1)
        assert.ok(bird.billTip(new Vector3()).distanceTo(bloom.nectar) < 1e-6)
        const axis = at(head).sub(at(hips))
        angles.push(deg*Math.atan2(axis.x,axis.y))
        chest.push(deg*bird.pose.chestPitch)
      }
    }
    assert.ok(range(chest) > .6)
    assert.ok(range(angles)>3 && range(angles)<7)
    ranges.push(range(angles))
    t.diagnostic(rate+' Hz, projected head–hips excursion '+range(angles).toFixed(3)+' deg')
  }
  assert.ok(range(ranges) < .7)
})

test('the body and stroke plane lead approach, braking and extraction', t => {
  const bloom = createBlossom(new Scene()), base = new Vector3(1.4,.71,.2)
  const { bird, visit, step, flight } = fixture(t,bloom.nectar,bloom.mouth)
  bird.root.position.x = .2
  const rate = 120
  for (let i=0;i<5*rate;i++) bloom.update(base,1/rate,i/rate,0,false)
  assert.ok(visit.start())
  const rows = []
  let last = at(bird.root)
  for (let i=1; i<=3*rate; i++) {
    step(1/rate)
    const root = at(bird.root)
    rows[i] = { pitch: bird.pose.bodyPitch, plane: flight.plane, speed: (root.x-last.x)*rate,
      force: flight.force.x, insertion: visit.insertion }
    last = root
  }
  const frame = seconds => rows[Math.round(seconds*rate)]
  const level = frame(2)
  assert.ok(frame(.85).speed < 0 && frame(.85).pitch > level.pitch+.03)
  assert.ok(frame(.85).plane < level.plane-.025)
  assert.ok(frame(1.1).speed > frame(1).speed && frame(1.1).pitch < frame(1).pitch-.025)
  assert.ok(frame(1.1).plane > frame(1).plane+.012)
  assert.ok(frame(1.25).force < -.005 && frame(1.25).pitch < level.pitch-.04)
  const speeds = rows.slice(120,169).map(r=>r.speed)
  const peaks = speeds.filter((s,i) => s>speeds[i-1] && s>=speeds[i+1])
  assert.equal(peaks.length,1,'a second acceleration at the rim')
  const leaving = frame(2.39)
  assert.ok(leaving.insertion === 1 && Math.abs(leaving.speed)<1e-6)
  assert.ok(leaving.force < -.001 && leaving.pitch < level.pitch-.008)
  assert.ok(frame(2.6).speed < -.15)
})

test('both turn directions steer the solid wings and exposure without changing calibrated net force', t => {
  const { bird, visit, step, flight, beat, rider } = fixture(t, new Vector3(1.4,.71,.2))
  const arcs = ['L','R'].map(side => {
    const mesh = bird.root.getObjectByName('bird.wingBlur.'+side)
    const shader = { ...ShaderLib.basic, uniforms:{} }
    mesh.material.onBeforeCompile(shader,{})
    return { side, mesh, sweep: shader.uniforms.uSweep.value }
  })
  assert.equal(arcs[0].mesh.geometry,arcs[1].mesh.geometry)
  assert.notEqual(arcs[0].sweep,arcs[1].sweep)
  assert.ok(visit.start())
  let departure = false, landing = false, escape = false
  const X = new Vector3(1,0,0)
  for (const fly of [false,true]) {
    if (fly) assert.ok(bird.flee())
    for (let i=1;i<=120*20 && (visit.active || bird.fleeing);i++) {
      step(1/120)
      if (beat.exposure !== 1 || !bird.root.visible) continue
      const p = bird.pose, sum = new Vector3()
      // The arc reaches full opacity earlier than full power.
      const timing = fly ? bird.layer('flee') : visit
      const ease = x => x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x)
      const power = ease((timing.wingLead+.115)/.09) * (1-ease(timing.wingLanding/.094))
      for (const { side, mesh, sweep } of arcs) {
        const s = flight.wings[side]
        const normal = new Vector3(0,1,0)
          .applyEuler(new Euler(s.plane-s.trim,0,flight.bank,'ZXY'))
          .applyAxisAngle(X,p.chestPitch)
          .applyQuaternion(new Quaternion().setFromEuler(new Euler(p.bodyPitch,
            rider.rotation.y+bird.root.rotation.y+p.bodyYaw,p.bodyRoll,'YXZ')))
        sum.addScaledVector(normal,.5*s.load)
        assert.ok(mesh.visible && Math.abs(mesh.rotation.x-power*s.plane) < 1e-9)
        assert.ok(Math.abs(sweep.x-power*s.centre)<1e-9 && Math.abs(sweep.y-power*(s.amplitude-1.02))<1e-9)
        const angle = -.88 + power*(.84 + s.centre - s.amplitude*Math.cos(beat.phase))
        assert.ok(Math.abs(p.wing[side].sweep-angle) < 1e-8)
      }
      assert.ok(sum.distanceTo(flight.force)<1e-8)
      const { L, R } = flight.wings
      if (!fly && i===72) departure = L.amplitude < R.amplitude && L.plane < R.plane-.08
      if (!fly && i===384) landing = L.amplitude > R.amplitude && L.plane > R.plane+.08
      if (fly && bird.layer('flee').phase==='ready' && Math.abs(L.load-R.load)>.03) escape=true
    }
  }
  assert.ok(departure && landing && escape)
})
