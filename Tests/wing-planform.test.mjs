import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { loadBirdModel } from './model.mjs'
import { makeModel } from '../Tools/wing-loads.mjs'
import { measurePlanform } from '../Tools/wing-planform.mjs'

const { createBird, mountainGem, WingFrame, createWingbeat, createNectarFlight, Group, Vector3 } = await loadBirdModel()
const bird = createBird({ species: mountainGem, seed: 432 })
after(() => bird.dispose())
const { planform, metres } = makeModel(bird, WingFrame)
const frame = new WingFrame(bird.rig.wings.L)

test('blade elements conserve area and its radial second moment through resampling', () => {
  const shape = planform.summary
  const finer = measurePlanform(bird, frame, metres, 2*shape.phases, 2*shape.stations).summary
  for (const key of ['meanArea', 'outerArea', 'rmsRadiusFraction'])
    assert.ok(Math.abs(shape[key] / finer[key] - 1) < .005, key)

  for (const [steps, strips] of [[360,32], [720,64]]) {
    const sizes = []
    let outer = 0, second = 0
    for (const sections of planform.strips(steps, strips)) {
      let size = 0
      for (const {r, fraction} of sections) {
        assert.ok(r >= 0 && r <= 1 && fraction >= 0)
        size += fraction
        if (r > .5) outer += fraction
        second += fraction * r*r
      }
      sizes.push(size)
    }
    assert.ok(Math.max(...sizes) - Math.min(...sizes) > .01)
    assert.ok(Math.abs(sizes.reduce((a,b) => a+b) / steps - 1) < 1e-10)
    assert.ok(Math.abs(outer / steps - shape.outerFraction) < 1e-10)
    assert.ok(Math.abs(second / steps - shape.rmsRadiusFraction**2) < 1e-10)
  }
})

test('projected area tracks deployed triangles, ignores overlaps and survives the display binding', () => {
  const geometry = bird.feathers.flight.geometry
  const { index, attributes: { skinIndex } } = geometry
  const sample = () => measurePlanform(bird, frame, metres).summary
  try {
    geometry.setIndex([...index.array, ...index.array])
    assert.deepEqual(sample(), planform.summary)
    // Remove the penultimate primary, retaining the same tip and bone poses.
    const id = bird.rig.index(bird.rig.wings.L.primaries.at(-2).name)
    geometry.setIndex([...index.array].filter(i => skinIndex.getX(i) !== id))
    assert.ok(sample().outerArea < planform.summary.outerArea * .99)
  } finally {
    geometry.setIndex(index)
  }
  const rider = new Group()
  rider.add(bird.root)
  createWingbeat(bird, createNectarFlight(bird, rider, new Vector3(1.4,.71,.2)))
  assert.deepEqual(sample(), planform.summary)
})
