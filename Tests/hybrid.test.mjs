import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { forestCache, layerMode } from '../Habitat/hybrid.ts'

function setup(supported = true) {
  const target = new T.WebGLRenderTarget(3840,2160)
  const u = {aspect:{value:16/9}, drift:{value:new T.Vector2()}, field:{value:null},
    baking:{value:false}, cached:{value:false}}
  const dof = {tField:{value:null},uCached:{value:false}}
  const material = new T.ShaderMaterial()
  const post = {fieldTarget:target, dof, drawField(m) {
    assert.equal(m,material)
    assert.ok(u.baking.value && !u.cached.value)
    assert.equal(u.field.value,null)
    assert.equal(dof.tField.value,null)
    assert.equal(target.samples,0)
    assert.equal(target.depthBuffer,false)
    assert.equal(target.texture.format,T.RGFormat)
    assert.equal(target.texture.type,T.HalfFloatType)
  }}
  const cache = forestCache(post,{material,u},supported)
  cache.resize(3840,2160,4)
  return {target,u,dof,post,...cache}
}

test('only quiet front views opt in, a new input never waits for the cache', () => {
  for (const name of ['rest','sleep','hover','retreat','alert','sip','preen','unknown']) {
    assert.equal(layerMode(name,false,false),['rest','sleep'].includes(name) ? name : 'full')
    assert.equal(layerMode(name,true,false),'full')
    assert.equal(layerMode(name,false,true),'full')
  }
  const {target,u,dof,stats,select} = setup()
  select('rest',false)
  assert.equal(stats.bytes,3840*2160*4)
  assert.ok(u.cached.value && dof.uCached.value && !u.baking.value)
  assert.equal(u.field.value,target.texture)
  assert.equal(dof.tField.value,target.texture)
  select('full',false)
  assert.ok(!u.cached.value && !dof.uCached.value)
  select('sleep',false)
  assert.deepEqual(stats,{mode:'sleep',bakes:1,hits:1,switches:3,bytes:3840*2160*4})
  u.drift.value.set(0,1e-6)
  select('rest',false)
  assert.equal(stats.mode,'full')
  u.drift.value.set(0,0)
  select('rest',false)
  assert.equal(stats.hits,2)
})

test('rapid line-study disposal, aspect and size invalidate both consumers', () => {
  const {target,u,dof,stats,select,resize} = setup()
  select('rest',false)
  target.dispose()
  assert.equal(stats.bytes,0)
  assert.equal(dof.tField.value,null)
  assert.equal(u.field.value,null)
  select('rest',false)
  assert.equal(stats.bakes,2)
  select('rest',true)
  assert.equal(stats.mode,'full')
  assert.equal(target.samples,4)
  assert.equal(target.depthBuffer,true)
  assert.equal(target.texture.format,T.RGBAFormat)
  assert.equal(target.texture.type,T.UnsignedByteType)
  resize(3840,2160,0)
  select('full',true)
  assert.equal(target.samples,0)
  select('sleep',false)
  assert.equal(stats.bakes,3)
  u.aspect.value = 1.7
  resize(3840,2160,4)
  select('sleep',false)
  assert.equal(stats.bakes,4)
  target.setSize(1931,1081)
  resize(1931,1081,4)
  select('rest',false)
  assert.equal(stats.bytes,1931*1081*4)
  assert.equal(stats.bakes,5)
})

test('unsupported, oversized and interrupted bakes never publish invalid data', () => {
  const off = setup(false)
  off.select('sleep',false)
  assert.equal(off.stats.mode,'full')
  const {post,u,stats,select,resize} = setup()
  resize(5120,2880,4)
  select('rest',false)
  assert.equal(stats.mode,'full')
  resize(3840,2160,4)
  const bake = post.drawField
  post.drawField = () => { throw Error('interrupted') }
  assert.throws(() => select('rest',false),/interrupted/)
  assert.ok(!u.baking.value && !u.cached.value && !u.field.value)
  assert.equal(stats.bakes,0)
  post.drawField = bake
  select('rest',false)
  assert.equal(stats.bakes,1)
})
