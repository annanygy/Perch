import assert from 'node:assert/strict'
import test from 'node:test'
import {indexSpots, spotScale} from '../Habitat/spotIndex.ts'

function lookup(grid, x, y) {
  const u = Math.min(31, Math.max(0, Math.floor(x * spotScale) + 16))
  const v = Math.min(15, Math.max(0, Math.floor(y * spotScale) + 8))
  const ids = []
  for (let mask = grid[v * 32 + u]; mask; mask >>>= 8) ids.push((mask & 255) - 1)
  return ids
}

test('spatial index never drops or reorders highlights across cell edges or pointer drift', () => {
  const spots = [
    {x:-.1,y:-.01,z:.14}, {x:.01,y:.01,z:.08333},
    {x:-.01,y:.03,z:.07}, {x:0,y:0,z:.073}, {x:-1.1,y:.5,z:.098},
  ]
  const grid = indexSpots(spots)
  assert.ok(grid)
  assert.equal(grid.byteLength,2048)
  assert.deepEqual(lookup(grid,0,0), [0,1,2,3])
  for (const [i,spot] of spots.entries()) {
    for (const drift of [-.007,0,.007]) {
      for (let angle=0; angle<Math.PI*2; angle+=.031) {
        for (const r of [0, .5, .999999, 1]) {
          const x=Math.fround(spot.x+r*spot.z*Math.cos(angle)+drift)
          const y=Math.fround(spot.y+r*spot.z*Math.sin(angle)-drift)
          assert.ok(lookup(grid,Math.fround(x-drift),Math.fround(y+drift)).includes(i))
        }
      }
    }
  }
})

test('out-of-range and overloaded grids fall back to the full disc loop', () => {
  assert.equal(indexSpots([{x:2,y:.1,z:.1}]),null)
  assert.equal(indexSpots(Array(5).fill({x:0,y:0,z:.1})),null)
})
