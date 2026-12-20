import type { SkinnedMesh, WebGLRenderer } from 'three'

// Contour, fuzz and flight feathers use the same material, pose and
// (for the shadow casters) depth material. Read the live float32 palette
// directly in both vertex programs, keeping Three's stock blend math.
export function featherPalette(renderer: WebGLRenderer, contour: SkinnedMesh) {
  const rig = contour.skeleton
  const count = rig.bones.length
  if (count * 4 + 128 > renderer.capabilities.maxVertexUniforms) return
  // Three may repack boneMatrices for the body meshes on the first draw.
  if (!rig.boneMatrices) return
  let source = rig.boneMatrices
  let view = source.subarray(0, count * 16)
  const palette = {
    get value() {
      if (rig.boneMatrices && source !== rig.boneMatrices) {
        source = rig.boneMatrices
        view = source.subarray(0, count * 16)
      }
      return view
    },
  }
  for (const material of [contour.material, contour.customDepthMaterial]) {
    if (!material || Array.isArray(material)) continue
    const previous = material.onBeforeCompile, key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => key + '-palette-' + count
    material.onBeforeCompile = (shader, r) => {
      previous.call(material, shader, r)
      shader.uniforms.uFeatherPose = palette
      shader.vertexShader = shader.vertexShader.replace('#include <skinning_pars_vertex>', `
#ifdef USE_SKINNING
  uniform mat4 bindMatrix, bindMatrixInverse;
  uniform mat4 uFeatherPose[${count}];
  mat4 getBoneMatrix(float i) { return uFeatherPose[int(i)]; }
#endif`)
    }
  }
}
