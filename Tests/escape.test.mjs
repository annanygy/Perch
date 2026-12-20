import assert from 'node:assert/strict'
import test from 'node:test'
import { loadBirdModel } from './model.mjs'
import { metresPerUnit } from '../Habitat/flightTable.ts'

const { createBird, createFeet, createNectarFlight, createWingbeat, mountainGem, Group, Vector3 } = await loadBirdModel()

function flat(x, out) {
  out.point.set(x,0,0)
  out.up.set(0,1,0)
  out.tangent.set(1,0,0)
  out.radius = mountainGem.legs.perchRadius
  return out
}

function rig(t, seed=432) {
  const bird = createBird({seed,species:mountainGem})
  t.after(() => bird.dispose())
  const rider = new Group()
  rider.add(bird.root)
  bird.root.position.x = .2
  bird.mind.quiet = true
  bird.setPerch(flat,[-.25,.65])
  const feet = createFeet(bird, flat, {at: (_,v) => v.set(0,0,0)})
  const visit = createNectarFlight(bird,rider,new Vector3(1.4,.71,.2))
  const beat = createWingbeat(bird,visit)
  const flee = bird.layer('flee')
  bird.onPose = p => beat.steer(p)
  function step(dt) {
    rider.position.set(0,0,0)
    bird.update(dt)
    beat.update()
    feet()
    rider.updateMatrixWorld(true)
  }
  for (let i=0;i<45;i++) step(1/60)
  return {bird,beat,flee,step}
}

test('every re-entry starts in the airborne pose before the feet can attach to the twig', t => {
  for (const seed of [432, 345682, 17]) checkReturns(t, seed)
})

function checkReturns(t, seed) {
  const {bird,beat,flee,step} = rig(t, seed)
  const {bones} = bird.rig
  let count = 0, peak = 0
  for (const rate of [60,30,24,15,120,'jitter']) for (const side of [-1,1]) {
    flee.escapeSide = side
    let coast = false, wake = false
    assert.ok(bird.flee())
    for (let i=0;bird.fleeing && i<2400;i++) {
      const elapsed = rate==='jitter' ? [.011,.036,.013,.24,.021][i%5] : 1/rate
      beat.frameDuration = elapsed
      const sub = Math.ceil(elapsed*35)
      for (let j=0;j<sub;j++) {
        const hidden = bird.away
        step(elapsed/sub)
        if (beat.coasting) {
          assert.ok(bird.away && !wake)
          coast = true
        } else if (bird.away && coast) wake = true
        if (hidden && !bird.away) {
          assert.ok(coast && wake, 'wake while still hidden at '+rate+' Hz')
          count++
          assert.equal(flee.phase,'approach')
          assert.ok(bird.root.visible && Math.abs(bird.root.position.x)>2)
          assert.equal(bird.pose.grip,0, 'grip on the first visible step at '+rate+' Hz')
          assert.ok(bird.pose.bodyPitch>.35 && beat.exposure===1)
        }
        if (!bird.root.visible) continue
        for (const s of ['L','R']) {
          const length = bones['tarsus.'+s].scale.z * bones['foot.'+s].scale.x
          peak = Math.max(length,peak)
          assert.ok(length<1.6,'overextended tarsus at '+rate+' Hz in '+flee.phase+' '+length)
          if (flee.phase==='approach') assert.equal(bird.pose.grip,0)
        }
      }
    }
    assert.equal(flee.phase,'idle')
    assert.equal(bird.pose.grip,1)
  }
  assert.equal(count,12)
  t.diagnostic('seed '+seed+', visible peak leg ratio '+peak.toFixed(4))
}

test('escape push is along the departure tangent, with no step-dependent speed or planted toes', t => {
  const {bird,beat,flee,step} = rig(t)
  const speeds = [], means = []
  const last = new Vector3(), delta = new Vector3()
  for (const rate of [35,60,120,240]) {
    flee.escapeSide = rate === 60 ? -1 : 1
    assert.ok(bird.flee())
    let released = false
    for (let i=0;bird.fleeing && i<rate*12;i++) {
      const prev = flee.phase
      bird.root.getWorldPosition(last)
      step(1/rate)
      if (prev==='ready' && flee.phase==='takeoff') {
        assert.ok(bird.root.getWorldPosition(delta).distanceTo(last)<1e-6)
        assert.equal(bird.pose.grip,0)
        released = true
      } else if (released) {
        bird.root.getWorldPosition(delta).sub(last).multiplyScalar(metresPerUnit*rate)
        assert.ok(delta.x*flee.escapeSide>0 && delta.y>0)
        assert.equal(bird.pose.grip,0)
        // Recover the velocity at release from x(dt) = x0 + v0 dt + a dt²/2.
        // Comparing uncorrected mean speeds would also compare different
        // durations of wing-driven acceleration.
        means.push(delta.length())
        const a = beat.flight.force.clone()
        a.y -= 1
        delta.addScaledVector(a,-.5*9.80665/rate)
        assert.ok(delta.distanceTo(new Vector3(.55*flee.escapeSide,1,.12).normalize()
          .multiplyScalar(1.8/.27*metresPerUnit))<1e-8)
        speeds.push(delta.length())
        released = false
      }
    }
  }
  assert.equal(speeds.length,4)
  t.diagnostic('launch m/s '+speeds.map(x=>x.toFixed(4))+'; first interval means '+means.map(x=>x.toFixed(4)))
  assert.ok(Math.min(...speeds)>.37 && Math.max(...speeds)<.41)
  assert.ok(Math.max(...speeds)-Math.min(...speeds)<.012)
})
