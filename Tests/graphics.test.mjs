import test from 'node:test'
import assert from 'node:assert/strict'
import { renderPlan, fps } from '../Habitat/cycle.ts'

const custom = { base: 'fine', resolution: 'native', active: 30, idle: 15, samples: 4, depth: 2, full: true, supersample: 1 }
const plan = (changes = {}, w = 1920, h = 1080, d = 2) => renderPlan(w, h, d, 'fine', { ...custom, ...changes })

test('legacy presets retain their 16:9 drawing buffers and lens settings', () => {
  for (const [name, width, height] of [['economy', 1359, 764], ['balanced', 1920, 1080], ['fine', 2712, 1526]]) {
    const p = renderPlan(1920, 1080, 2, name, null)
    assert.deepEqual([p.width, p.height, p.innerWidth, p.innerHeight], [width, height, width, height])
    assert.equal(p.aperture === 0, name === 'economy')
    assert.equal(p.full, name !== 'economy')
    assert.equal(p.samples, 4)
    assert.equal(plan({ base: name, resolution: 'auto' }).width, width)
  }
})

test('resolution and supersampling are independent, retina and GPU limits apply', () => {
  for (const [resolution, w, h] of [['native', 3840, 2160], ['1440', 2560, 1440], ['1080', 1920, 1080], ['720', 1280, 720]]) {
    for (const ss of [1, 1.5, 2]) {
      const p = plan({ resolution, supersample: ss })
      assert.deepEqual([p.width, p.height, p.innerWidth, p.innerHeight], [w, h, w * ss, h * ss])
    }
  }
  assert.equal(plan({}, 960, 540).width, 1920)
  assert.equal(plan({}, 1920, 1080, 1).width, 1920)
  assert.equal(plan({ resolution: '1440' }, 1080, 1920).height, 2560)
  assert.equal(plan({}, 5120, 1440).width, 3840)
  assert.ok(renderPlan(1920,1080,2,'fine',{...custom, supersample: 2},4096).innerWidth <= 4096)
})

test('changing individual effects preserves the other controls', () => {
  const p = plan()
  assert.deepEqual(plan({ samples: 0 }), { ...p, samples: 0 })
  assert.deepEqual(plan({ full: false }), { ...p, full: false })
  assert.deepEqual(plan({ depth: 0 }), { ...p, aperture: 0, depth: 0 })
  assert.ok(plan({ depth: 1 }).aperture < p.aperture && p.aperture < plan({ depth: 3 }).aperture)
  assert.equal(renderPlan(960,540,2,'fine',{...custom, samples: 2},8192,[4]).samples, 4)
  assert.equal(renderPlan(960,540,2,'fine',custom,8192,[]).samples, 0)
})

test('physical native ignores scaled desktop pixels, forced 4K downsamples to the panel', () => {
  const sizes = p => [p.width, p.height, p.innerWidth, p.innerHeight]
  for (const panel of [[1920, 1080], [2560, 1440], [3840, 2160]]) {
    for (const [w, h, d] of [[1920, 1080, 1], [2560, 1440, 2]]) {
      assert.deepEqual(sizes(plan({ panel }, w, h, d)), [...panel, ...panel])
      assert.deepEqual(sizes(plan({ panel, resolution: '2160' }, w, h, d)), [...panel, 3840, 2160])
    }
  }
  assert.deepEqual(sizes(plan({ panel: [2560,1440], resolution: '2160' }, 1080,1920,1)), [1440,2560,2160,3840])
  assert.deepEqual(sizes(plan({ panel: [5120,2880] })), [3840,2160,3840,2160])
  assert.deepEqual(sizes(plan({ panel: [2560,1440], resolution: '2160', supersample: 1.5 })), [2560,1440,5760,3240])
  assert.deepEqual(sizes(plan({ resolution: '2160' },1920,1080,1)), [1920,1080,3840,2160])
  assert.deepEqual(sizes(plan({ panel: [3440,1440], resolution:'2160' },3440,1440,1)), [3440,1440,3840,1607])
})

test('separate frame caps always respect lower activity states', () => {
  for (const active of [20,24,30,60]) for (const idle of [5,10,15,24,30,60]) {
    const g = { ...custom, active, idle }
    assert.equal(fps('fine', true, false, g), active)
    assert.equal(fps('fine', false, false, g), Math.min(active, idle))
    assert.equal(fps('fine', false, true, g), Math.min(12, active, idle))
    assert.equal(fps('fine', true, true, g), Math.min(12, active, idle))
    assert.equal(fps('fine', false, true, g, true), 60)
    assert.equal(fps('fine', true, false, g, true), 60)
  }
})
