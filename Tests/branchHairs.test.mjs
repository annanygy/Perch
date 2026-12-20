import assert from 'node:assert/strict'
import test from 'node:test'
import { BufferGeometry, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, ShaderLib } from 'three'
import { fitBranchHairs } from '../Habitat/branchHairs.ts'

function strand(name, material, indexed) {
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute([-1,0,0, 1,0,0, 1,4,0, 0,0,0, 0,1,0, 0,0,1], 3))
  g.setAttribute('uv', new Float32BufferAttribute([0,0, 1,0, .5,1, 0,0, 0,0, 0,0], 2))
  if (indexed) g.setIndex([3,4,5, 0,1,2])
  g.computeVertexNormals()
  const mesh = new Mesh(g, material)
  mesh.name = name
  return mesh
}

test('branch hairs preserve root, tip, width, taper and non-hair faces on both meshes', () => {
  const root = new Group(), mat = new MeshStandardMaterial()
  const flower = strand('hairs', mat, true), twig = strand('twig.hairs', mat, false)
  const bark = strand('perch', new MeshStandardMaterial(), false)
  root.add(flower, twig, bark)
  fitBranchHairs(root)
  assert.equal(bark.geometry.index, null)
  assert.equal(bark.material.transparent, false)
  for (const [mesh, start] of [[flower, 3], [twig, 0]]) {
    const g = mesh.geometry
    const read = (name, from = start, count = 4) => {
      const a = g.getAttribute(name)
      assert.equal(a.count, 7)
      return Array.from(a.array.slice(from*a.itemSize, (from+count)*a.itemSize))
    }
    assert.deepEqual(read('position'), [0,0,0, 0,0,0, 1,4,0, 1,4,0])
    assert.deepEqual(read('hairAxis', start, 1), [1,4,0])
    assert.deepEqual(read('hairEdge', start, 1), [1,0,0])
    assert.deepEqual(read('hairCorner'), [-1,0, 1,0, -1,1, 1,1])
    assert.deepEqual(read('uv'), [0,0, 1,0, .5,1, .5,1])
    assert.deepEqual(read('position', start ? 0 : 4, 3), [0,0,0, 0,1,0, 0,0,1])
    assert.deepEqual(read('hairCorner', start ? 0 : 4, 3), [0,0,0,0,0,0])
    assert.equal(g.index.count, 9)
    assert.ok(g.index.array.every(i => i < 7))
  }
})

test('shared hair material applies coverage once and keeps the live internal height and depth', () => {
  const root = new Group(), mat = new MeshStandardMaterial()
  root.add(strand('hairs', mat, true), strand('twig.hairs', mat, false))
  const height = fitBranchHairs(root)
  const shader = { ...ShaderLib.standard, uniforms: {} }
  mat.onBeforeCompile(shader)
  height.value = 2160
  assert.equal(shader.uniforms.hairHeight.value, 2160)
  assert.equal(shader.vertexShader.split('uniform float hairHeight;').length, 2)
  assert.match(shader.fragmentShader, /diffuseColor.a \*= coverage/)
  assert.match(shader.fragmentShader, /discard;/)
  assert.ok(mat.depthWrite && mat.transparent && mat.forceSinglePass)
})
