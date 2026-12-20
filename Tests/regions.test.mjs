import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as T from 'three'
import { Regions, columns, regionPlanner } from '../Habitat/regions.ts'
import { adaptLens } from './Results/1.10.0/scene21/Tools/lens.mjs'

const rectangles = region => Array.from({length:region.rects.length / 4},
  (_,i) => region.rects.slice(i*4,i*4+4))

test('conservative disjoint regions, partial edge tiles and exact band/blit correspondence', () => {
  let seed = 4321
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
  for (const [w,h] of [[1,1],[61,67],[1280,720],[1523,1051],[3840,2160],[4095,900]]) {
    const area = new Regions()
    for (let trial=0;trial<32;trial++) {
      area.reset(w,h)
      const points = []
      for (let j=0;j<=trial;j++) {
        const x = Math.floor(random()*w), y = Math.floor(random()*h)
        area.add(x-.1,y-.1,x+.1,y+.1)
        points.push([x,y])
      }
      const fraction = area.finish()
      const rects = rectangles(area)
      let last=0, pixels=0
      for (const [x,y,r,t] of rects) {
        assert.ok(x>=last && x<r && r<=w && y>=0 && y<t && t<=h)
        assert.ok(!(x%8 || y%8 || (r!==w && r%8) || (t!==h && t%8)))
        last=r
        pixels+=(r-x)*(t-y)
      }
      assert.equal(fraction,pixels/(w*h))
      for (let k=0; k*area.stride<w; k++) {
        const span = rects.find(([x,,r]) => x<=k*area.stride && k*area.stride<r)
        const a=area.bounds[2*k], b=area.bounds[2*k+1]
        if (span) assert.deepEqual([a,b],[span[1],span[3]])
        else assert.ok(a>=b)
      }
      for (const [x,y] of points) assert.ok(rects.some(([a,b,c,d]) => x>=a && x<c && y>=b && y<d))
    }
  }
})

test('discard vacated bands on the next frame and force full rendering for invalid bounds', () => {
  const area = new Regions()
  area.reset(3840,2160)
  area.add(0,0,23,9)
  area.finish()
  assert.deepEqual(rectangles(area),[[0,0,240,32]])
  area.reset(3840,2160)
  area.add(3839,2159,3840,2160)
  area.finish()
  assert.deepEqual(rectangles(area),[[3600,2144,3840,2160]])
  area.reset(3840,2160)
  area.add(0,0,NaN,12)
  assert.equal(area.finish(),1)
  area.reset(48,48)
  assert.equal(area.finish(),0)
})

function fixture() {
  const scene=new T.Scene(), branch=new T.Group(), root=new T.Group()
  const bone=new T.Bone(), skeleton=new T.Skeleton([bone])
  const g=new T.BoxGeometry(.15,.2,.17)
  const n=g.attributes.position.count
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(Array(n).fill([1,0,0,0]).flat(),4))
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(new Uint16Array(4*n),4))
  const mesh=new T.SkinnedMesh(g,new T.MeshBasicMaterial())
  mesh.add(bone)
  mesh.bind(skeleton)
  root.add(mesh)
  scene.add(root,branch)
  const camera=new T.PerspectiveCamera(45,16/9,.01,100)
  camera.position.z=3
  camera.updateMatrixWorld()
  const p={uWingSpread:new T.Vector2(), uWingOut:new T.Vector4(0,0,0,0),
           uWingLift:new T.Vector2(), uGorget:0, uCrest:0, uFluff:0, uLift:new Float32Array(8)}
  const plumage=Object.fromEntries(Object.entries(p).map(([k,value]) => [k,{value}]))
  return {branch,scene,bone,camera,p,plan() {
    const sway={uniforms:{uSway:{value:new T.Vector3()}}}
    const planner=regionPlanner(scene,{root,rig:{skeleton},plumage},branch,sway,new T.Material())
    return () => planner.plan(camera,1920,1080)
  }}
}

test('world-space tracked bone, two transforms of one twig and unsupported deformations', () => {
  const f=fixture(), twig=new T.Mesh(new T.BoxGeometry(.1,.05,.05),new T.MeshBasicMaterial())
  twig.position.x=-1.7
  const other=twig.clone()
  other.position.x=1.7
  f.branch.add(twig,other)
  const tick=f.plan()
  const first=rectangles(tick())
  for (const x of [220,960,1700]) assert.ok(first.some(([a,b,c,d]) => a<=x && x<c && b<=540 && d>540))
  f.branch.visible=false
  f.bone.position.x=-1.2
  assert.ok(rectangles(tick()).every(([,,r]) => r<960))
  f.p.uWingSpread.x=.04
  assert.equal(tick(),null)
  f.p.uWingSpread.x=0
  f.p.uLift[0]=1.5
  assert.equal(tick(),null)
  f.p.uLift[0]=0
  f.bone.position.z=3
  assert.equal(tick(),null)
  f.bone.position.z=0
  f.scene.add(new T.Points(new T.BoxGeometry(),new T.PointsMaterial()))
  assert.equal(tick(),null)
})

test('the lens samples the same aligned bands and restores shared targets after rendering', () => {
  const src=adaptLens(readFileSync('ThirdParty/Feather/src/post.ts','utf8'))
  assert.ok(src.includes(`uniform vec2 uBands[${columns}];`))
  assert.ok(src.includes(`uBands:{value:new Float32Array(${2*columns})}`))
  assert.ok(src.includes('sky ? farZ : texelFetch(tZ,at,0).r'))
  assert.match(src,/finally \{\s*sceneRT.samples = count;\s*sceneRT.perchRects = null;\s*u.plate.value = null;\s*u.bandWidth.value = 0;/)
})

test('readback probe rejects overlapping, partial-tile or colour-only resolves', () => {
  const glp = {COLOR_BUFFER_BIT:0x4000, DEPTH_BUFFER_BIT:0x100, NEAREST:0x2600, blitFramebuffer() {}}
  const probe = new Function('glp','requireState',readFileSync('Tests/region-resolve.js','utf8')+
    '\nreturn {observed, verifyResolve}')(glp,assert.ok)
  const check = () => probe.verifyResolve({renderWidth:64,renderHeight:64,
    hybrid:{mode:'rest'},region:{active:true,rects:2,fraction:.25}})
  const draw = (x,y,r,t,mask=0x4100) => glp.blitFramebuffer(x,y,r,t,x,y,r,t,mask,glp.NEAREST)
  draw(0,0,16,32)
  draw(16,32,32,64)
  check()
  probe.observed.length=1
  assert.throws(() => check(),/area/)
  draw(8,0,24,32)
  assert.throws(() => check(),/overlap/)
  probe.observed.length=1
  draw(17,0,33,32)
  assert.throws(() => check(),/partial/)
  probe.observed.length=1
  draw(16,32,32,64,glp.COLOR_BUFFER_BIT)
  assert.throws(() => check(),/area/)
  assert.throws(() => draw(16,32,32,64,glp.DEPTH_BUFFER_BIT),/joint/)
})
