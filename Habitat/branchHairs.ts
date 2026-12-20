import { BufferAttribute, Mesh, MeshStandardMaterial, Vector3, type BufferGeometry, type Object3D } from 'three'

// The flower model and the generated twig use two root vertices followed by
// one tip. Keep each shaft, but rasterise enough space for both soft edges.
// Work in place so Three doesn't consume random numbers for new object UUIDs.
function hairRibbons(g: BufferGeometry) {
  const p = g.getAttribute('position'), uv = g.getAttribute('uv'), normal = g.getAttribute('normal')
  const count = (g.index?.count ?? p.count) / 3
  const positions = new Float32Array(count * 12), normals = new Float32Array(count * 12)
  const tex = new Float32Array(count * 8), corners = new Float32Array(count * 8)
  const axes = new Float32Array(count * 12), edges = new Float32Array(count * 12)
  const index = new Uint32Array(count * 6)
  const a = new Vector3(), b = new Vector3(), axis = new Vector3(), edge = new Vector3()
  const at = (i: number) => g.index ? g.index.getX(i) : i
  let n = 0, k = 0
  for (let i = 0; i < count * 3; i += 3) {
    const l = at(i), r = at(i + 1), t = at(i + 2)
    // Four constant-UV faces in the GLB are not tapered hairs.
    const shaft = Math.abs(uv.getY(t) - uv.getY(l)) > 0.5
    a.fromBufferAttribute(p, l)
    b.fromBufferAttribute(p, r)
    edge.subVectors(b, a).multiplyScalar(0.5)
    a.add(edge)
    axis.fromBufferAttribute(p, t).sub(a)
    index[k++] = n
    index[k++] = n + 1
    index[k++] = n + 2
    if (shaft) {
      index[k++] = n + 2
      index[k++] = n + 1
      index[k++] = n + 3
    }
    for (let j = 0; j < (shaft ? 4 : 3); j++, n++) {
      const src = j === 0 ? l : j === 1 ? r : t
      b.fromBufferAttribute(p, src)
      const point = shaft && j < 2 ? a : b
      point.toArray(positions, n * 3)
      b.fromBufferAttribute(normal, src).toArray(normals, n * 3)
      tex[n * 2] = uv.getX(src)
      tex[n * 2 + 1] = uv.getY(src)
      if (!shaft) continue
      axis.toArray(axes, n * 3)
      edge.toArray(edges, n * 3)
      corners[n * 2] = j % 2 ? 1 : -1
      corners[n * 2 + 1] = j < 2 ? 0 : 1
    }
  }
  const attr = (name: string, data: Float32Array, size: number) =>
    g.setAttribute(name, new BufferAttribute(data.subarray(0, n * size), size))
  attr('position', positions, 3)
  attr('normal', normals, 3)
  attr('uv', tex, 2)
  attr('hairCorner', corners, 2)
  attr('hairAxis', axes, 3)
  attr('hairEdge', edges, 3)
  g.setIndex(new BufferAttribute(index.subarray(0, k), 1))
}

// Project the root's half-width perpendicular to the shaft in internal pixels.
// The vertex centre has already been bent by the original sway shader.
const project = /* glsl */ `
  vHair = vec4(0.);
  if (hairCorner.x != 0.) {
    float z = max(.001, -mvPosition.z);
    float scalePx = .5 * hairHeight * projectionMatrix[1][1] / z;
    vec3 d = mat3(modelViewMatrix) * hairAxis;
    vec3 e = mat3(modelViewMatrix) * hairEdge;
    vec2 axisPx = (d.xy + mvPosition.xy * (d.z / z)) * scalePx;
    vec2 edgePx = (e.xy + mvPosition.xy * (e.z / z)) * scalePx;
    float len = max(.001, length(axisPx));
    vec2 side = vec2(axisPx.y, -axisPx.x) / len;
    float signedWidth = dot(edgePx, side);
    float radius = abs(signedWidth) * (1. - hairCorner.y);
    float lateral = hairCorner.x * (radius + 1.);
    gl_Position.xy += side * sign(signedWidth) * lateral
                    * vec2(projectionMatrix[0][0], projectionMatrix[1][1]) / scalePx;
    vHair = vec4(lateral, radius, hairCorner.y * len, len);
  }
`

// Difference of two smooth steps approximates a pixel footprint integrated
// over a tapered cross-section. A hair narrower than a pixel still contributes.
const filter = /* glsl */ `
  if (vHair.w > 0.) {
    float r = max(0., vHair.y);
    float coverage = smoothstep(-.78, .78, vHair.x + r) - smoothstep(-.78, .78, vHair.x - r);
    float fine = 1. - smoothstep(.25, 1.4, r);
    diffuseColor.a *= coverage * smoothstep(0., .85, vHair.z);
    if (diffuseColor.a < .015) discard;
    diffuseColor.rgb *= mix(vec3(1.), vec3(.82, .91, .65), fine);
  }
`

export function fitBranchHairs(branch: Object3D) {
  const height = { value: 1 }
  const materials = new Set<MeshStandardMaterial>()
  for (const name of ['hairs', 'twig.hairs']) {
    const mesh = branch.getObjectByName(name)
    if (!(mesh instanceof Mesh) || !(mesh.material instanceof MeshStandardMaterial)) continue
    hairRibbons(mesh.geometry)
    materials.add(mesh.material)
  }
  for (const mat of materials) {
    mat.transparent = true
    // Keep visible hairs in the focus pass. Discard nearly empty margins
    // above so the padding cannot bring the background into focus.
    mat.depthWrite = true
    mat.forceSinglePass = true
    const previous = mat.onBeforeCompile, key = mat.customProgramCacheKey()
    mat.customProgramCacheKey = () => key + '|branch-hairs'
    mat.onBeforeCompile = (shader, renderer) => {
      previous.call(mat, shader, renderer)
      shader.uniforms.hairHeight = height
      shader.vertexShader = `uniform float hairHeight;
        attribute vec3 hairAxis, hairEdge;
        attribute vec2 hairCorner;
        varying vec4 vHair;
      ` + shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>' + project)
      shader.fragmentShader = 'varying vec4 vHair;\n' +
        shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>' + filter)
    }
  }
  return height
}
