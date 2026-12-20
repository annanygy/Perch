import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3, Euler, Quaternion } from 'three'
import { loadBirdModel } from './model.mjs'
import { makeModel, calibrate, specimen, gravity } from '../Tools/wing-loads.mjs'
import { flightTable, hoverHz, feedingHz, metresPerUnit, harmonics } from '../Habitat/flightTable.ts'

const { createBird, mountainGem, WingFrame, StrokeControl, Flight, Group,
  createNectarFlight, createWingbeat } = await loadBirdModel()
const bird = createBird({species:mountainGem, seed:432})
after(() => bird.dispose())
const model = makeModel(bird, WingFrame)
const { gain, table, reference } = calibrate(model)

test('offline table follows the live pose, mass, frequency and geometry', () => {
  assert.deepEqual(table, flightTable)
  assert.equal(hoverHz, specimen.hoverHz)
  assert.equal(feedingHz, specimen.feedHz)
  assert.ok(Math.abs(metresPerUnit - model.metres) < 1e-9)
  assert.deepEqual(harmonics, reference.verticalHarmonics.map(row => row.map(x => +x.toFixed(7))))
  const old = model.cycle({plane:.19})
  const faster = model.cycle({plane:.19, hz:feedingHz})
  assert.ok(old.support < .55 && old.thrust > .1 && old.momentNm[0] > .00008)
  assert.ok(Math.abs(faster.support/old.support - (feedingHz/hoverHz)**2) < 1e-9)
  const thin = makeModel(bird,WingFrame,{...specimen,density:.9}).cycle({plane:.19})
  assert.ok(Math.abs(thin.support/old.support - .75) < 1e-9)
  assert.ok(gain > 1 && gain < 1.6)
})

test('interpolated controls predict trim, acceleration and braking at double integration resolution', () => {
  for (const [hz,request,angle] of [[hoverHz,1,0],[feedingHz,1,0],[34,1.45,.28],[hoverHz,1.14,-.22]]) {
    const stroke = new StrokeControl().solve(request, hz)
    const calc = model.cycle({hz,amplitude:stroke.amplitude,offset:stroke.centre,
      plane:stroke.trim+angle,steps:720,strips:64})
    assert.ok(Math.abs(calc.support*gain - request*Math.cos(angle)) < .004)
    assert.ok(Math.abs(calc.thrust*gain - request*Math.sin(angle)) < .004)
    assert.ok(Math.abs(calc.momentNm[0] - .007*calc.forceN[2]) < 1e-7)
    assert.equal(calc.momentNm[1],0)
    assert.equal(calc.momentNm[2],0)
    if (hz === feedingHz) assert.ok(stroke.amplitude < 1.1)
  }
  assert.ok(new StrokeControl().solve(4,hoverHz).load < 1.5)
})

const pose = () => ({ bodyPitch:.31, bodyYaw:.19, bodyRoll:-.12, chestPitch:.03 })

test('world thrust remains aligned through yaw and lean and drives displacement and restoring torque', () => {
  const f = new Flight(), dt = 1/120, heading = .9
  const point = new Vector3()
  let lastPos = 0, lastV = 0, turned = false
  for (let i=0;i<200;i++) {
    point.z = Math.min(1, Math.max(0,(i-10)/40))
    const p = pose()
    f.follow(point,dt,1,null,true,hoverHz,p,heading)
    const local = new Vector3(0,1,0).applyEuler(new Euler(f.plane-f.stroke.trim,0,f.bank,'ZXY'))
      .applyAxisAngle(new Vector3(1,0,0),p.chestPitch)
      .applyQuaternion(new Quaternion().setFromEuler(new Euler(p.bodyPitch,heading+p.bodyYaw,p.bodyRoll,'YXZ')))
    assert.ok(local.multiplyScalar(f.stroke.load).distanceTo(f.force) < 1e-9)
    const now = (point.z + f.correction.z)*metresPerUnit
    const a = f.force.z*gravity
    assert.ok(Math.abs(now - (lastPos+lastV*dt+.5*a*dt*dt)) < 1e-7)
    lastV += dt*a
    lastPos = now
    if (i>10 && i<30 && p.bodyPitch > .315 && p.bodyRoll > -.115) turned=true
    if (i===52) assert.ok(f.force.z < 0)
  }
  assert.ok(turned)
  assert.ok(f.correction.length() < .0001)
  f.follow(point,dt,0,null,true,hoverHz,pose(),heading)
  assert.equal(f.correction.length(),0)
  assert.equal(f.force.y,1)
})

test('sub-millimetre stroke response has no drift and cannot alias onto 30/60 Hz displays', () => {
  const f = new Flight()
  let sum = 0, peak = 0
  for (let i=0;i<720;i++) {
    const phase = i*Math.PI/360
    const h = f.heave(phase,1/960)*metresPerUnit
    peak = Math.max(peak, Math.abs(h))
    sum += h
    for (const rate of [30,60]) assert.equal(Math.abs(f.heave(phase,1/rate)),0)
  }
  assert.ok(Math.abs(sum)<1e-10 && peak>.00005 && peak<.00025)
})

test('leaving the flower never repeats the takeoff push, braking opposes approach and locks the feet', t => {
  const b = createBird({species:mountainGem,seed:432})
  t.after(() => b.dispose())
  const g = new Group()
  g.add(b.root)
  b.mind.quiet = true
  const visit = createNectarFlight(b,g,new Vector3(1.4,.71,.2))
  const beat = createWingbeat(b,visit)
  b.onPose = p => {visit.pose(p);beat.steer(p)}
  const f = beat.flight
  for (const rate of [36,60,120,480]) {
    const step = () => {
      g.position.set(0,0,0)
      visit.update(1/rate)
      b.update(1/rate)
      beat.update()
    }
    assert.ok(visit.start())
    let free = 0, starts = 0
    for(let i=0;i<rate*5 && visit.active;i++) {
      step()
      if (visit.freedom>0 && !free) {
        starts++
        if (starts===2) assert.ok(f.correction.length()<1e-8)
      }
      free=visit.freedom
      if (visit.insertion) assert.equal(f.correction.length(),0)
    }
    assert.equal(starts,2)
    assert.ok(b.flee())
    let braking = false, initial = 0, maxDeviation=0
    for(let i=0;i<rate*20 && b.fleeing;i++) {
      step()
      const phase=b.layer('flee').phase
      if (phase==='takeoff') initial=Math.max(initial,f.force.y)
      if (phase==='approach') {
        const x=b.root.position.x
        if (Math.abs(x)>1 && x*f.force.x>0.12) braking=true
        maxDeviation=Math.max(maxDeviation,f.correction.length())
      }
      if (phase==='land'||phase==='away') assert.equal(f.correction.length(),0)
    }
    t.diagnostic('rate '+rate+', peak support '+initial+', return deviation '+maxDeviation)
    assert.ok(!b.fleeing && braking && initial>1.35 && maxDeviation<.19)
  }
})
