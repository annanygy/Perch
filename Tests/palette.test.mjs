import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Bone, MeshStandardMaterial, MeshDepthMaterial, Skeleton, SkinnedMesh, ShaderLib } from 'three'
import { featherPalette } from '../Habitat/palette.ts'

function setup(maxVertexUniforms) {
  const bird = new SkinnedMesh(undefined, new MeshStandardMaterial())
  bird.customDepthMaterial = new MeshDepthMaterial()
  bird.bind(new Skeleton([new Bone(), new Bone(), new Bone()]))
  const renderer = { capabilities: { maxVertexUniforms } }
  featherPalette(renderer, bird)
  function compile(material, program) {
    const shader = { vertexShader: program.vertexShader, uniforms: {} }
    material.onBeforeCompile(shader, renderer)
    return shader
  }
  return { rig: bird.skeleton, feathers: compile(bird.material, ShaderLib.standard),
    shadow: compile(bird.customDepthMaterial, ShaderLib.depth) }
}

test('feathers and shadow follow the same pose across bone texture repacking', () => {
  const { rig, feathers, shadow } = setup(1024)
  const pose = feathers.uniforms.uFeatherPose
  assert.equal(pose, shadow.uniforms.uFeatherPose)
  for (const shader of [feathers, shadow]) {
    assert.match(shader.vertexShader, /uniform mat4 uFeatherPose\[3\]/)
    assert.ok(!shader.vertexShader.includes('#include <skinning_pars_vertex>'))
  }
  const first = pose.value
  rig.computeBoneTexture()
  assert.notEqual(pose.value, first)
  assert.equal(pose.value.length, 48)
  assert.equal(pose.value.buffer, rig.boneMatrices.buffer)
  const current = pose.value
  rig.bones[1].position.x = .25
  rig.bones[1].updateMatrixWorld()
  rig.update()
  assert.equal(shadow.uniforms.uFeatherPose.value, current)
  assert.equal(current[16+12], .25)
  rig.dispose()
})

test('small vertex uniform limits preserve stock colour and depth skinning', () => {
  const { feathers, shadow } = setup(128)
  assert.equal(feathers.vertexShader, ShaderLib.standard.vertexShader)
  assert.equal(shadow.vertexShader, ShaderLib.depth.vertexShader)
  assert.equal(feathers.uniforms.uFeatherPose, undefined)
  assert.equal(shadow.uniforms.uFeatherPose, undefined)
})
