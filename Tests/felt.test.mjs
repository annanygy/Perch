import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as T from 'three'
import { prepareFelt } from '../Habitat/felt.ts'

// Read the production twig without loading images or instantiating a WebGL context.
function twig() {
  const data = readFileSync(new URL('../ThirdParty/Feather/public/branch.glb', import.meta.url))
  const end = 20 + data.readUInt32LE(12)
  const gltf = JSON.parse(data.toString('utf8', 20, end))
  const mesh = gltf.meshes[gltf.nodes.find(n => n.name === 'perch').mesh].primitives[0]
  function attribute(index, itemSize) {
    const a = gltf.accessors[index], view = gltf.bufferViews[a.bufferView]
    const offset = data.byteOffset + end + 8 + (view.byteOffset ?? 0) + (a.byteOffset ?? 0)
    const Type = {5123:Uint16Array, 5125:Uint32Array, 5126:Float32Array}[a.componentType]
    return new T.BufferAttribute(new Type(data.buffer, offset, itemSize * a.count), itemSize)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', attribute(mesh.attributes.POSITION, 3))
  geo.setAttribute('normal', attribute(mesh.attributes.NORMAL, 3))
  const index = attribute(mesh.indices, 1), pos = geo.getAttribute('position'), kept = []
  for (let i = 0; i < index.count; i += 3) {
    const tri = index.array.subarray(i, i + 3)
    if (tri.some(j => pos.getX(j) > -3.25)) kept.push(...tri)
  }
  geo.setIndex(kept)
  return geo
}

test('only back faces are omitted in the wallpaper, all return on orbit or large bend', () => {
  const geo = twig(), group = new T.Group(), all = geo.index.array, sway = new T.Vector2()
  group.userData.feltHeight = 0.03
  for (let i = 0; i < 14; i++) group.add(new T.Mesh(geo))
  const select = prepareFelt(group, sway, .2)
  const camera = new T.PerspectiveCamera()
  function view(z, bend) {
    camera.position.set(1.52, .76, z)
    camera.updateMatrixWorld()
    sway.set(bend, 0)
    select(camera)
    return geo.index.array
  }
  const front = view(3.05, .01)
  assert.ok(front.length > 0 && front.length < all.length * .75)
  assert.equal(view(-3.05, 0), all)
  assert.equal(view(3.05, .05), all)
  assert.equal(view(3.05, 0), front)
  const pos = geo.getAttribute('position'), normal = geo.getAttribute('normal')
  const n = new T.Vector3(), a = new T.Vector3(), b = a.clone(), c = a.clone()
  function displaced(v, i, layer, dy, dz) {
    v.fromBufferAttribute(pos, i)
    const w = .22 + .78 * T.MathUtils.smoothstep(Math.abs(v.x - .2), .14, .24)
    const d = 1 - T.MathUtils.smoothstep(-v.x, 2.6, 3.2)
    const t = Math.max(0, (v.x + 3) * .20833) ** 2
    v.y += dy * t
    v.z += dz * t
    v.addScaledVector(n.fromBufferAttribute(normal, i), .03 * w * d * layer / 14)
  }
  const offsets = [[0,0],[.04,0],[-.04,0],[0,.04],[0,-.04],[.028,-.028]]
  let j = 0
  for (let i = 0; i < all.length; i += 3) {
    if (all[i] === front[j] && all[i+1] === front[j+1] && all[i+2] === front[j+2]) {
      j += 3
      continue
    }
    for (let layer = 1; layer <= 14; layer++) {
      for (const [y,z] of offsets) {
        displaced(a, all[i], layer, y, z)
        displaced(b, all[i+1], layer, y, z)
        displaced(c, all[i+2], layer, y, z)
        n.crossVectors(b.sub(a), c.sub(a)).normalize()
        assert.ok(n.dot(a.sub(camera.position)) > .12)
      }
    }
  }
  assert.equal(j, front.length)

  // Different shells share one geometry. Check every individual range
  // in the tight view against the original GLB, including grazing edges.
  select(camera, true)
  let offset = 0
  for (const [k, shell] of group.children.entries()) {
    shell.onBeforeRender()
    const {start,count} = geo.drawRange
    assert.equal(start,offset)
    assert.ok(count > 0 && count <= front.length)
    const kept = geo.index.array.subarray(start,start+count)
    offset += count
    j = 0
    for (let i = 0; i < all.length; i += 3) {
      if (all[i] === kept[j] && all[i+1] === kept[j+1] && all[i+2] === kept[j+2]) {
        j += 3
        continue
      }
      for (const [y,z] of offsets) {
        displaced(a, all[i], k+1, y, z)
        displaced(b, all[i+1], k+1, y, z)
        displaced(c, all[i+2], k+1, y, z)
        n.crossVectors(b.sub(a), c.sub(a)).normalize()
        assert.ok(n.dot(a.sub(camera.position)) > .002)
      }
    }
    assert.equal(j,count)
  }
  assert.equal(offset,geo.index.count)
  assert.ok(offset < front.length * group.children.length)
  camera.position.x += .003
  camera.updateMatrixWorld()
  select(camera, true)
  assert.equal(geo.index.array,front)
  assert.deepEqual(geo.drawRange,{start:0,count:Infinity})
  sway.set(.041,0)
  select(camera, true)
  assert.equal(geo.index.array,all)
})

test('build 26 archive: only the constant low-alpha grip plateau can skip whole front triangles', async () => {
  const { prepareFelt } = await import('./Results/1.13.0/scene26/Habitat/felt.ts')
  const group = new T.Group(), geo = twig(), camera = new T.PerspectiveCamera()
  group.userData.feltHeight = .03
  const all = geo.index
  const pos = geo.getAttribute('position')
  for (let i=0; i<14; ++i) group.add(new T.Mesh(geo,
    new T.MeshStandardMaterial({ alphaTest:.5, alphaToCoverage:true })))
  const sway = new T.Vector2()
  camera.position.set(1.52,.76,3.05)
  camera.updateMatrixWorld()
  function collect(cutoff) {
    geo.setIndex(all)
    geo.setDrawRange(0, Infinity)
    group.children[0].material.alphaTest = cutoff
    const select = prepareFelt(group, sway, .2)
    select(camera, false)
    const wide = geo.index.array
    select(camera, true)
    const layers = group.children.map(shell => {
      shell.onBeforeRender()
      const {start,count} = geo.drawRange
      return geo.index.array.subarray(start,start+count)
    })
    sway.set(.042,0)
    select(camera, true)
    assert.equal(geo.index,all)
    sway.set(0,0)
    return [wide, ...layers]
  }
  const reference=collect(.1), clipped=collect(.5)
  for (const [k,indices] of reference.entries()) {
    let j=0
    for(let i=0;i<indices.length;i+=3) {
      const tri=indices.subarray(i,i+3)
      if (tri.every(a=>Math.abs(pos.getX(a)-.2)<.139)) continue
      for (const a of tri) assert.equal(clipped[k][j++],a)
    }
    assert.ok(j < indices.length && j>0)
    assert.equal(j,clipped[k].length)
  }
})

test('build 26 archive: the per-cell height bound never rejects a strand reaching its layer', () => {
  const adapter=readFileSync(new URL('./Results/1.13.0/scene26/Tools/feather.mjs',import.meta.url),'utf8')
  assert.ok(adapter.includes('uH <= mix(.400 * seed, cap, green) + .0001'))
  const blend=(a,b,f)=>Math.fround(a*(1-f)+b*f)
  for (const seed of [0, .001, .178, .6, .99999, 1])
    for (const cap of [.35, .4, .75, 1.05])
      for (const cushion of [0,.36,.999,1])
        for (let i=0; i<=128; ++i) {
          const green=i/128
          const limit=blend(.400*seed,cap,green)+.0001
          const tall=blend(seed*(.25+.9*(.7+.5))*.3,cap*cushion,green)
          assert.ok(tall <= limit)
          for(let k=1; k<=14; k++) if (k/14>limit) assert.ok(k/14>tall)
        }
})
