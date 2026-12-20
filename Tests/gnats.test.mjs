import test from 'node:test'
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { Scene, Vector3 } from 'three'
import { adaptFeather } from '../Tools/feather.mjs'
import { Emergence, createGnats } from '../Habitat/gnats.ts'
import { Ecology } from '../Habitat/ecology.ts'
import { sky } from '../Habitat/cycle.ts'

// Exercise the same adapted meshes, live target references and retirement
// paths as the WebKit bundle, without needing a GPU or browser fixtures.
const code = await build({
  entryPoints: ['ThirdParty/Feather/src/insects.ts'], bundle: true, platform: 'node', format: 'esm',
  write: false, plugins: [{ name: 'feather', setup: adaptFeather }],
})
const { createInsects } = await import('data:text/javascript;base64,' + Buffer.from(code.outputFiles[0].contents).toString('base64'))
const random = seed => () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
const clear = { dark: 0, sun: 1, gust: 0, wind: 0, activity: 1, humidity: .6, cloud: 0, mist: 0 }
const night = { ...clear, dark: 1, sun: 0, activity: 0 }
function habitat(seed = 71) {
  const scene = new Scene()
  const bugs = createGnats(createInsects, scene, () => new Vector3(.2, .85, 0), random(seed))
  const head = new Vector3(.2, .9, 0), tip = new Vector3(.2, .93, .52)
  const bill = out => out.copy(tip)
  const flowers = [{ mouth: new Vector3(1, .76, .22), open: true }]
  let t = 0
  function tick(steps, air = clear, flying = false, gentle = false) {
    for (let i = 0; i < steps; ++i) bugs.update(1/60, t += 1/60, bill, air, flowers, head, flying, gentle)
  }
  return { bugs, scene, head, tip, flowers, tick }
}

test('admission clock is rate independent, inactive in dark and bounded under crowding', () => {
  function run(hz, air, count = 0, gentle = false) {
    const arrivals = new Emergence(random(610))
    let n = 0
    for (let i = 0; i < hz * 1800; i++) if (arrivals.step(1/hz, air, count, gentle)) n++
    return n
  }
  const day = run(8, clear)
  assert.ok(day > 40)
  assert.equal(day, run(60, clear))
  assert.equal(0, run(15, night))
  assert.equal(0, run(30, clear, 2))
  assert.equal(0, run(30, clear, 1, true))
  assert.ok(run(30, clear, 0, true) < day * .65)
  assert.ok(run(30, { ...clear, gust: .9, activity: .3 }) < day * .35)
})

test('replay is seeded, flowers and airflow change steering, night clears the scene', () => {
  function sample(seed, wind, open) {
    const { bugs, scene, tick, flowers } = habitat(seed)
    flowers[0].open = open
    const frames = []
    for (let i = 0; i < 180; i++) {
      tick(60, { ...clear, wind })
      const s = bugs.explain()
      assert.equal(scene.children.length, s.current.length)
      frames.push(s)
    }
    tick(60 * 25, night)
    assert.equal(scene.children.length, 0)
    assert.equal(bugs.food().length, 0)
    return frames
  }
  const open = sample(45, .7, true), closed = sample(45, .7, false)
  assert.deepEqual(open, sample(45, .7, true))
  assert.notDeepEqual(open, sample(45, -.7, true))
  assert.ok(open.at(-1).floralDarts > 0)
  assert.equal(closed.at(-1).floralDarts, 0)
})

test('a nearby flight clears wild targets, offers keep their IDs and leave without false swallows', () => {
  const { bugs, tick, head, tip } = habitat()
  const wild = bugs.spawn(tip)
  const hand = bugs.spawn(tip, true)
  assert.ok(hand > wild && bugs.owns(wild))
  tick(35)
  const prey = bugs.food().find(g => g.id === wild)
  head.copy(prey.position).addScalar(.08)
  tick(1, clear, true)
  assert.deepEqual(bugs.food().map(g => g.id), [hand])
  assert.equal(bugs.explain().escapes, 1)
  bugs.pick(hand)
  tick(1)
  assert.equal(bugs.explain().current.find(g => g.id === hand).state, 'carried')
  bugs.scatter(hand)
  bugs.swallowed(hand) // default startle callback, after the release
  tick(1)
  assert.equal(bugs.explain().current.find(g => g.id === hand).state, 'leave')
  tick(60)
  assert.ok(!bugs.explain().current.some(g => g.id === hand))
})

test('the actual forage layer can miss and swallow wild targets without repeating the one hand-fed ID', async t => {
  const { loadBirdModel } = await import('./model.mjs')
  const { createBird, mountainGem } = await loadBirdModel()
  const bird = createBird({ seed: 325, species: mountainGem })
  t.after(() => bird.dispose())
  bird.root.position.x = .2
  bird.setPerch((x, f) => {
    f.point.set(x, 0, 0)
    f.up.set(0, 1, 0)
    f.tangent.set(1, 0, 0)
    f.radius = mountainGem.legs.perchRadius
    return f
  }, [-.25, .65])
  const { bugs, flowers, head } = habitat(39)
  flowers.push({ mouth: new Vector3(1.2, 1.13, -.18), open: true }, { mouth: new Vector3(1.55, .86, .43), open: true })
  const picked = [], swallowed = []
  let strikes = 0
  bird.onPick = id => { bugs.pick(id); picked.push(id) }
  bird.onSwallow = bugs.swallowed
  bird.mind.on('strike', () => { bugs.strike(); strikes++ })
  bird.mind.on('ate', ({ id }) => swallowed.push(id))
  const hand = bugs.spawn(new Vector3(.2, 1.01, .56), true)
  // Keep the executor supplied with all visible targets, without decision
  // cooldowns. This is a reach and identity check, not a rate estimate.
  for (let i = 1; i <= 60 * 70; i++) {
    bird.setFood(bugs.food())
    bird.update(1/60)
    bugs.update(1/60, i/60, bird.billTip, clear, flowers, bird.headPosition(head), false, false)
  }
  assert.equal(swallowed[0], hand)
  assert.ok(swallowed.length > 1 && strikes > swallowed.length && bugs.explain().escapes > 0)
  assert.deepEqual(swallowed, picked)
  assert.equal(new Set(swallowed).size, swallowed.length)
})

test('repeated inspection cannot consume the reserved hand capacity', () => {
  const { bugs, tip } = habitat()
  for (let i = 0; i < 3; i++) assert.ok(bugs.spawn() >= 0)
  assert.equal(bugs.spawn(), -1)
  for (let i = 0; i < 2; i++) assert.ok(bugs.spawn(tip, true) >= 0)
  assert.equal(bugs.spawn(tip, true), -1)
})

test('an unattended hour uses actual wind, cohorts converge back to zero and buffers stay bounded', t => {
  const rng = random(702), light = sky('day', 12)
  const world = new Ecology(rng, light)
  const { bugs, scene, tick } = habitat(591)
  const geometry = new Set()
  let clustered = 0, quiet = 0
  for (let i = 0; i < 3600; i++) {
    world.advance(1, light)
    tick(60, world.air)
    const n = scene.children.length
    if (n > 1) clustered++
    if (!n) quiet++
    for (const g of scene.children) {
      assert.ok(g.position.toArray().every(Number.isFinite))
      for (const part of g.children) geometry.add(part.geometry)
    }
  }
  const { peak, admitted, floralDarts } = bugs.explain()
  t.diagnostic(JSON.stringify({ peak, admitted, floralDarts, clustered, quiet }))
  assert.equal(peak, 2)
  assert.ok(clustered > 0 && quiet > 1800)
  assert.ok(admitted > 30 && floralDarts > 0)
  assert.equal(geometry.size, 2)
  tick(1200, night)
  assert.equal(scene.children.length, 0)
})
