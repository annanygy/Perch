import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { demonstration, Orbit, plumage } from '../Habitat/presentation.ts'
import { PALETTES, paletteMatrices } from '../ThirdParty/Feather/src/bird/palettes.ts'

test('front, rear, interrupted turns, free orbit limits and reset', () => {
  const view = new Orbit()
  view.face(true, false)
  view.update(0.8)
  assert.equal(view.angle, -Math.PI / 2)
  view.face(false, false)
  view.update(1.6)
  assert.equal(view.angle, 0)
  view.face(true, false)
  view.update(2)
  assert.equal(view.angle, -Math.PI)
  view.face(false, false)
  view.update(0.2)
  view.drag(0.3, 3, 20)
  assert.equal(view.turning, false)
  assert.equal(view.zoom, 3.4)
  assert.ok(view.tilt < Math.PI / 2)
  view.drag(-0.1, -4, -20)
  assert.equal(view.zoom, 0.64)
  assert.ok(view.tilt > -Math.PI / 2)
  view.face(false, true)
  assert.deepEqual([view.angle, view.tilt, view.zoom], [0, 0, 1])
})

test('all five palettes reach the original shader matrices, including a mid-blend change', () => {
  const live = paletteMatrices(PALETTES[0])
  const colors = plumage({ plumage: { uPal: { value: live } }, ruffle() {} })
  assert.equal(PALETTES.length, 5)
  for (const index of [1, 2, 3, 4, 0]) {
    colors.select(index, false)
    colors.update(0.2)
    const before = live.map(m => m.clone())
    colors.select((index + 1) % 5, false)
    colors.update(0)
    assert.deepEqual(live, before)
    colors.update(0.3)
    colors.select(index, false)
    colors.update(0.56)
    assert.deepEqual(live, paletteMatrices(PALETTES[index]))
  }
})

test('one demo, including busy retries, stops after 35 simulation seconds and can be cancelled', () => {
  const events = []
  const bird = {
    busy: true, root: new Group(),
    ruffle: kind => events.push(kind), sing: () => events.push('sing'), lick: () => events.push('lick'),
    headPosition: p => p.set(0, 1, 0),
    hopBy(dx) { this.root.position.x += dx; events.push('hop') },
    hopTo(x) { this.root.position.x = x; events.push('home') },
  }
  const demo = demonstration(bird, new Vector3(0, 0, 1), {
    home: 0, gnat: () => events.push('gnat'), flyBy: () => events.push('flyby'), seed: () => events.push('seed'),
  })
  demo.toggle()
  demo.update(3.5)
  assert.deepEqual(events, ['shake'])
  bird.busy = false
  for (let i = 0; i < 63; i++) demo.update(0.5)
  assert.equal(demo.active, false)
  assert.deepEqual(events, ['shake', 'gnat', 'sing', 'lick', 'hop', 'sing', 'flyby', 'home', 'seed', 'puff', 'sing'])
  demo.toggle()
  demo.update(0.2)
  demo.toggle()
  demo.update(40)
  assert.equal(events.length, 11)
})
