import test from 'node:test'
import assert from 'node:assert/strict'
import { Approach, Life, sky, canvasSize, fps, budget } from '../Habitat/cycle.ts'
import { Decisions } from '../Habitat/decisions.ts'
import { simulate } from './behaviour-sim.mjs'

test('clock and overrides reach each lighting phase, no midnight discontinuity', () => {
  for (const [h, name] of [
    [6, 'dawn'],
    [1, 'night'],
    [11, 'day'],
    [18, 'dusk'],
  ]) {
    assert.equal(sky('auto', h).phase, name)
    assert.equal(sky(name, 9).phase, name)
  }
  assert.equal(sky('auto', 23.99).sun, sky('auto', 0).sun)
  for (let i = 1; i < 24 * 60; i++) {
    const a = sky('auto', i / 60),
      b = sky('auto', (i - 1) / 60)
    for (const k of ['sun', 'mist', 'dark', 'amber']) assert.ok(Math.abs(a[k] - b[k]) < 0.03)
  }
})
test('rest, sleep and wake respond to the surroundings', () => {
  const life = new Life(0, () => 0.2)
  for (let j = 0; j < 320; j++) life.step(0.1, 1, false, false)
  assert.ok(life.drowsy > 0.99)
  life.alarm(true)
  for (let j = 0; j < 10; j++) life.step(0.1, 1, false, false)
  assert.ok(life.drowsy < 0.01)
})
test('food, familiarity, flight cooldown and gentle mode', () => {
  const a = new Life(0)
  assert.equal(a.alarm(true), true)
  assert.equal(a.alarm(true), false)
  assert.equal(a.available, false)
  const b = new Life(0)
  for (let j = 0; j < 15; j++) b.eat(true)
  assert.equal(b.hunger, 0)
  assert.equal(b.trust, 1)
  assert.equal(b.alarm(true), true)
  assert.equal(b.trust, 0.975)
  for (let j = 0; j < 45; j++) b.step(0.1, 0, false, false)
  assert.equal(b.available, true)
  assert.equal(b.alarm(true), false)
})
test('each quality bounds pixel cost including Retina, panoramic and portrait', () => {
  for (const q of Object.keys(budget)) {
    for (const [w, h] of [
      [3008, 1692],
      [3840, 2160],
      [1024, 1700],
      [7680, 1440],
      [1920, 1080],
    ]) {
      const b = canvasSize(w, h, 2, q)
      assert.ok(b.w * b.h <= budget[q].pixels && b.w <= 4096 && b.h <= 4096)
      assert.ok(Math.abs(b.w / b.h / (w / h) - 1) < 0.01)
    }
  }
})
test('desktop preset caps for activity, rest and sleep; visible viewer always targets 60', () => {
  for (const [q, active, idle, sleep] of [['economy',30,15,6], ['balanced',60,30,8], ['fine',60,60,12]]) {
    for (const moving of [false,true]) for (const asleep of [false,true]) {
      assert.equal(fps(q, moving, asleep), asleep ? sleep : moving ? active : idle, q)
      assert.equal(fps(q, moving, asleep, null, true), 60, q)
    }
  }
})
test('a full virtual week has bounded state and varied day actions', () => {
  // simulate checks every physiological step, and only rewards nectar or a swallowed insect.
  const week = simulate({ scenario: 'cycle', seed: 4, seconds: 7 * 86400 })
  for (const key of ['preen', 'inspect', 'fly', 'sing', 'puff', 'hop', 'sip', 'hunt', 'clean', 'stretch'])
    assert.ok(week.starts[key] > 0, key)
  assert.ok(week.meals > 0 && week.misses > 0 && week.visits > 0)
  assert.equal(week.peakEvents, 24)
  assert.ok(week.nightSleepFraction > .98)
  assert.ok(week.inactiveDayFraction > .5 && week.inactiveDayFraction < .97)
  assert.ok(week.longestDayIdleSeconds > 30)
  assert.ok(week.sameAdjacentStartFraction < .2 && week.longestRun < 8)
})

test('approach filters tangents, retreat, stale samples, distance, trust and reduced motion', () => {
  function pass(from, to, d, trust = 0, gentle = false, dt = 0.04) {
    const a = new Approach()
    a.sample(1, from, 0.5, 0.7, 0.5, 1, trust, gentle)
    return a.sample(1 + dt, to, 0.5, 0.7, 0.5, d, trust, gentle)
  }
  assert.equal(pass(0.45,0.7,0), 'escape')
  assert.equal(pass(0.7,0.82,0.2), 'notice')
  assert.equal(pass(0.57,0.83,0.21), 'notice')
  assert.equal(pass(0.25,0.52,0.8), 'ignore')
  assert.equal(pass(0.59,0.7,0), 'startle')
  assert.equal(pass(0.59,0.7,0,1), 'notice')
  assert.equal(pass(0.35,0.7,0,0,true), 'notice')
  assert.equal(pass(0.35,0.7,0,0,false,0.2), 'notice')
  const a = new Approach()
  let looks = 0
  for (let i=0; i<120; i++) {
    if (a.sample(i/30, .5 + 0.004 * Math.cos(i), .5, .5, .5, .1, .2, false) === 'watch') looks++
  }
  assert.equal(looks, 1)
  a.reset()
  assert.equal(a.sample(4, .1, .5, .1, .5, 0, 0, false), 'notice')
})

test('hour of slow passes cannot keep the bird awake at night', () => {
  const life = new Life(.6, () => .4)
  const decisions = new Decisions(life)
  const view = { eye: {x:0,y:0,z:0}, forward: {x:0,y:0,z:1}, objects: [
    { kind:'pointer', id:'cursor', point:{x:0,y:0,z:.8}, near:1, motion:.1 },
  ] }
  const situation = { view, x:0, gentle:false, twilight:false, busy:false, canSee:true }
  const cursor = new Approach()
  let asleep = 0
  for (let i=0; i<3600*30; i++) {
    const reaction = cursor.sample(i/30, .5 + .003 * Math.sin(i), .5, .5, .5, .05, life.trust, false)
    assert.ok(!['escape','startle'].includes(reaction))
    life.step(1/30, 1, false, false)
    decisions.update(situation, a => assert.fail('Unprompted night action ' + a.goal))
    assert.equal(life.available, false)
    if (life.state === 'sleep') asleep++
  }
  assert.ok(asleep / 30 > 3580)
  assert.equal(decisions.explain().decisions, 0)
  assert.equal(decisions.memory.habituation, 0)
  assert.equal(life.alarm(true), true)
  assert.equal(life.state, 'alert')
  assert.equal(life.trust, .6)
  for (let i=0; i<20; i++) {
    assert.equal(life.alarm(true), false)
    life.step(1,1,false,false)
  }
  assert.equal(life.state, 'sleep')
  life.step(.05,.5,false,false)
  assert.equal(life.state,'sleep')
  life.step(.05,.2,false,false)
  assert.equal(life.state,'waking')
  assert.equal(life.available,false)
  for (let i=0; i<40; i++) life.step(.1,.1,false,false)
  assert.equal(life.state,'awake')
  assert.equal(life.available,true)
})

test('dusk has hysteresis, finishes landing and then settles', () => {
  const life = new Life(0, () => .2)
  life.lighting(.62)
  assert.equal(life.available, true)
  life.lighting(.67)
  assert.equal(life.available,false)
  for(let i=0;i<120;i++) life.step(.1,.5,true,false)
  assert.equal(life.drowsy,0)
  for(let i=0;i<60;i++) life.step(.1,.5,false,false)
  assert.equal(life.state,'sleep')
})
