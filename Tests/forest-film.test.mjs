import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { width, height, frames, strips, renderForestFilm } from '../Tools/forest-film.mjs'

const film = renderForestFilm()
const tau = 2*Math.PI
const idx = (x,y) => (y*width+x)*4
const value = (k) => (film[k]*256+film[k+1])/65535
function sample(ray,angle,channel) {
  const frac = v => v-Math.floor(v)
  const u = frac(ray/tau)*strips
  const x = frac(u)*(width-1)
  const y = Math.floor(u)*(frames+1)+frac(angle/tau)*frames
  const base = idx(Math.floor(x),Math.floor(y))+channel
  const horizontal = k => value(k)*(1-frac(x))+value(k+4)*frac(x)
  return horizontal(base)*(1-frac(y))+horizontal(base+4*width)*frac(y)
}

test('all offline wind frames loop and join across every light strip', () => {
  assert.equal(film.length,width*height*4)
  assert.ok(width<=2048 && height<=2048)
  assert.ok(frames>=128)
  for(let strip=0;strip<strips;strip++){
    const row = strip*(frames+1)
    assert.deepEqual(film.subarray(idx(0,row),idx(0,row+1)),film.subarray(idx(0,row+frames),idx(0,row+frames+1)))
    for(let n=0;n<frames;n++){
      const last=idx(width-1,row+n), first=idx(0,(row+frames+1+n)%height)
      assert.deepEqual(film.subarray(last,last+4),film.subarray(first,first+4))
    }
  }
  assert.ok(Math.abs(sample(.27,Math.PI/2,0)-sample(.27,Math.PI*1.5,0))>.001)
})

test('reconstructed light and displacement track the original independent of replay or viewport', () => {
  for (let i=0;i<60000;i++) {
    const x=i*.7113%11-5.5, a=i*.1271%40-20
    const delta=.002*Math.sin(a)
    const path=x+delta
    const light=.5+.27*Math.sin(path*33)+.15*Math.sin(path*49)+.08*Math.sin(path*102)
    assert.ok(Math.abs(sample(x,a,0)-light)<.00008)
    assert.ok(Math.abs((sample(x,a,2)*2-1)*.002-delta)<.00000065)
  }
})

test('archived build 25 samples the offline film on the simulation clock and full views retain the analytic shader',()=>{
  const grove=readFileSync('Tests/Results/1.13.0/scene25/Habitat/grove.ts','utf8')
  assert.match(grove,/if \(cached\) \{\s*vec2 layers=sampleFilm/)
  assert.ok(grove.includes('shafts=.5+.27*sin(path*33.)+.15*sin(path*49.)+.08*sin(path*102.);'))
  assert.ok(grove.includes('Math.fround(t)*Math.fround(.31)'))
  assert.ok(grove.includes('tex.generateMipmaps = false'))
  assert.ok(grove.includes('tex.flipY = false'))
})
