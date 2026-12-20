import test from 'node:test'
import assert from 'node:assert/strict'
import { Life } from '../Habitat/cycle.ts'
import { simulate } from './behaviour-sim.mjs'

test('seeded controller replays agree on times, targets, actions, outcomes and physiology', () => {
  const a = simulate({ seed: 345682, hz: 60, seconds: 180 })
  assert.deepEqual(a, simulate({ seed: 345682, hz: 60, seconds: 180 }))
  assert.notEqual(a.startSequenceSHA256, simulate({ seed: 345683, hz: 60, seconds: 180 }).startSequenceSHA256)
  assert.ok(a.actions > 2 && a.visits > 0 && a.harvest > 0)
})

test('flight effort raises both energy demand and fatigue, resting recovers, nectar cannot supply protein', () => {
  const rest = new Life(0), flight = new Life(0)
  for (let i = 0; i < 32; ++i) {
    rest.step(.125, 0, false, false)
    flight.step(.125, 0, true, true)
  }
  assert.ok(flight.hunger > rest.hunger && flight.fatigue > rest.fatigue && flight.upkeep > rest.upkeep)
  const { fatigue, protein, hunger } = flight
  flight.eat(false, .38, 'nectar')
  assert.equal(flight.protein, protein)
  assert.equal(flight.hunger, hunger - .38)
  flight.eat(false, .045)
  assert.ok(flight.protein < protein)
  assert.equal(flight.hunger, hunger - .38 - .045)
  for (let i = 0; i < 80; ++i) flight.step(.125, 0, false, false)
  assert.ok(flight.fatigue < fatigue)
})

test('misses give no phantom meals and a rich supply suppresses repeated hunting', () => {
  const failed = simulate({ capture: 0 }), rich = simulate({ capture: 1 })
  assert.ok(failed.misses > 0 && failed.visits > 0)
  assert.equal(failed.meals, 0)
  assert.ok(rich.meals > 0 && rich.starts.hunt < failed.starts.hunt)
  assert.ok(rich.dayMeans.protein < failed.dayMeans.protein)
  assert.equal(rich.trust, .32)
})

test('empty habitat and visible but dry flower keep a quiet repertoire without a food reward', () => {
  const empty = simulate({ scenario: 'empty' }), dry = simulate({ scenario: 'dry' })
  for (const s of [empty, dry]) {
    assert.ok(s.starts.inspect > 0 && s.starts.preen > 0 && s.inactiveDayFraction > .5)
    assert.equal(s.meals + s.visits + s.harvest, 0)
    assert.equal(s.starts.hunt, undefined)
  }
  assert.equal(empty.starts.sip, undefined)
  const flower = simulate({ scenario: 'flower' }) // Same view as dry, only the reservoir differs.
  assert.ok(flower.visits > 0 && flower.harvest > 0)
  assert.ok(dry.starts.sip > 0 && dry.starts.sip < flower.starts.sip * .7)
})

test('reduced motion excludes self-initiated flights and jumps but preserves foraging and grooming', () => {
  const gentle = simulate({ scenario: 'gentle' })
  for (const goal of ['fly', 'hop', 'sip']) assert.equal(gentle.starts[goal], undefined)
  assert.ok(gentle.starts.inspect > 0 && gentle.starts.preen > 0 && gentle.starts.hunt > 0)
  assert.ok(gentle.dayMeans.hunger <= .58)
  assert.ok(gentle.inactiveDayFraction > .6)
})

test('repeated harmless motion fades while persistent danger interrupts and suppresses comfort behaviours', () => {
  const passes = simulate({ scenario: 'passes' }), threats = simulate({ scenario: 'threats' })
  const [, firstMinute, lastMinute] = passes.pointerSeconds
  assert.ok(passes.habituation > .5 && firstMinute > lastMinute)
  assert.equal(passes.trust, .32)
  assert.ok(threats.trust < passes.trust)
  assert.ok(threats.interrupted > 0 && threats.alarms < threats.virtualSeconds / 14)
  assert.ok((threats.starts.preen ?? 0) < passes.starts.preen)
})

test('5, 15, 24 and 60 FPS substeps keep decision and feeding rates comparable', () => {
  // main.draw splits each frame into ceil(dt * 35) substeps. These are virtual
  // cadences only. The renderer and actual display scheduling are not sampled.
  const at = fps => simulate({ hz: fps * Math.ceil(35 / fps) })
  const baseline = at(60)
  for (const rate of [5, 15, 24]) {
    const s = at(rate)
    assert.ok(s.scans < s.virtualSeconds * 9 && s.decisions < s.virtualSeconds / 2)
    assert.ok(Math.abs(s.actions / baseline.actions - 1) < .35)
    assert.ok(Math.abs(s.visits / baseline.visits - 1) < .25)
    assert.ok(Math.abs(s.inactiveDayFraction - baseline.inactiveDayFraction) < .12)
  }
})
