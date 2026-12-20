import assert from 'node:assert/strict'
import test from 'node:test'
import { loadBirdModel } from './model.mjs'

const { createBird, createWingbeat, createNectarFlight, Vector3, Group, mountainGem } = await loadBirdModel()

function fixture(t) {
  const bird = createBird({ species: mountainGem, seed: 432 })
  const rider = new Group()
  rider.add(bird.root)
  bird.root.position.x = .2
  bird.mind.quiet = true
  const visit = createNectarFlight(bird, rider, new Vector3(1.4,.71,.2))
  const wings = createWingbeat(bird, visit)
  bird.onPose = p => { visit.pose(p); wings.steer(p) }
  t.after(() => bird.dispose())
  function step(dt) {
    rider.position.set(0,0,0)
    visit.update(dt)
    wings.frameDuration = dt
    bird.update(dt)
    wings.update()
    return rider.rotation.y + bird.root.rotation.y + bird.pose.bodyYaw
  }
  return { visit, wings, bird, step }
}

test('startle brakes through the heading reversal instead of flipping the turn rate', t => {
  const { visit, step } = fixture(t)
  for (const hz of [60,120,240]) {
    for (const cut of [.30,.55,.70,.9,3.21]) {
      assert.ok(visit.start())
      let yaw = 0, rate = 0, peak = 0
      for (let i=0; visit.active && i<5*hz; i++) {
        // Repeated requests must not restart braking.
        if (i/hz >= cut) visit.interrupt()
        const next = step(1/hz)
        const speed = (next-yaw)*hz
        if (i/hz >= cut && i/hz < cut+.2)
          peak = Math.max(peak, Math.abs(speed-rate)*hz)
        yaw = next
        rate = speed
      }
      assert.ok(peak < 120, `${hz} Hz interrupt at ${cut} s, yaw acceleration ${peak} rad/s²`)
      assert.ok(!visit.active)
    }
  }
})

test('differential sweep plane changes sign before each turn finishes', t => {
  const { visit, wings, step } = fixture(t)
  const planes = []
  assert.ok(visit.start())
  for (let i=1;i<=440;i++) {
    step(1/120)
    const { L, R } = wings.flight.wings
    planes[i] = R.plane - L.plane
  }
  // The right wing first drives left yaw then actively brakes it.
  assert.ok(planes[72] > .08 && planes[108] < -.025)
  assert.ok(planes[384] < -.08 && planes[420] > .025)
})

test('a fixed flower needs just one acceleration and brake through insertion and extraction', t => {
  const { visit, bird, step } = fixture(t)
  const point = new Vector3()
  for (const hz of [36,60,120,240]) {
    const speed = []
    assert.ok(visit.start())
    let x = bird.root.getWorldPosition(point).x
    for (let i=1; visit.active && i<=hz*5; i++) {
      step(1/hz)
      const next = bird.root.getWorldPosition(point).x
      speed[i] = (next-x)*hz
      x = next
    }
    for (const [a,b,sign] of [[.95,1.54,1],[2.4,3.02,-1]]) {
      const pass = speed.slice(Math.ceil(a*hz),Math.floor(b*hz)+1).map(v => v*sign)
      const peak = Math.max(...pass)
      assert.ok(peak > .5)
      // Include the final insertion, where adding a separate trim ease
      // used to make the bird accelerate again after coming to a stop.
      for (let i=pass.indexOf(peak)+1; i<pass.length; i++)
        assert.ok(pass[i] <= pass[i-1]+1e-6, `second lunge after ${a}s at ${hz} Hz`)
    }
  }
})
