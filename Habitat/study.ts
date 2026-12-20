// The drawing and neck cut are adapted from Feather's W / H views (MIT).
import * as T from 'three'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import type { Post } from '../ThirdParty/Feather/src/post'
import type { Study } from './cycle.ts'

// Reuse the live feather shader, including skinning, wing folding and ruffling.
// aData.y distinguishes the two wing poses from tail vanes. vFData.y identifies tracts.
function featherMap(base: T.MeshStandardMaterial) {
  const study = base.clone()
  study.customProgramCacheKey = () => base.customProgramCacheKey() + '-tracts'
  study.onBeforeCompile = (shader, renderer) => {
    base.onBeforeCompile(shader, renderer)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vWing;')
      .replace('#include <project_vertex>', 'vWing = step(1.5, aData.y);\n#include <project_vertex>')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vWing;')
      .replace('#include <opaque_fragment>', `
        vec3 tract = vec3(.052,.51,.44);
        if (vFData.y > .5) tract = vec3(.97,.24,.16);
        if (vFData.y > 1.5) tract = vec3(1.,.65,.11);
        if (vFData.y > 2.5) tract = vec3(.61,.29,.94);
        if (vWing > .5) tract = vec3(.065,.36,.98);
        float edgeU = abs(vFUv.x);
        float shaft = 1. - smoothstep(.03,.10 + fwidth(edgeU),edgeU);
        float vane = .38 + .38 * vFData.x + .28 * vFUv.y;
        float rim = smoothstep(.76,.99,max(edgeU, vFUv.y));
        outgoingLight = tract * vane * (.85 - .53 * rim) + .13 * shaft + .08 * outgoingLight;
        #include <opaque_fragment>`)
  }
  return study
}

// A second 3D pass keeps the actual joint chain and the IK reticle legible
// through opaque feathers. Allocate once, only when the observer needs it.
function overlay(bird: BirdHandle, flower: T.Vector3) {
  const scene = new T.Scene()
  const bones = bird.rig.skeleton.bones
  const positions = bones.map(() => new T.Vector3())
  const parent = bones.map(b => bones.indexOf(b.parent as T.Bone))
  const tip = new T.Vector3(), goal = new T.Vector3(), head = new T.Vector3()
  const mint = new T.Color(0x62fbe1), gold = new T.Color(0xffbb53), ice = new T.Color(0xe4fffc)
  const colors = bones.map(b => /^(primary|secondary|rectrix)/.test(b.name) ? gold : mint)
  // Terminal bones have no children, so a parent-child skeleton alone would
  // end at the feather roots. Recover each shaft tip from its bound vertices.
  const blades = new Map<number, T.Vector3>()
  const {position, skinIndex, skinWeight} = bird.feathers.flight.geometry.attributes
  const local = new T.Vector3(), end = new T.Vector3()
  for (let i = 0; i < position.count; i++) {
    const index = skinIndex.getX(i)
    if (colors[index] !== gold || skinWeight.getX(i) < 0.99) continue
    local.fromBufferAttribute(position, i).applyMatrix4(bird.rig.skeleton.boneInverses[index])
    if ((blades.get(index)?.z ?? 0) < local.z) blades.set(index, local.clone())
  }
  const shaft = new T.Color(0xd8974d)
  const lineGeo = new T.BufferGeometry()
  const jointGeo = new T.BufferGeometry()
  const capacity = bones.length + blades.size + 4
  function attribute(g: T.BufferGeometry, name: string, n: number, size = 3) {
    const a = new T.BufferAttribute(new Float32Array(n * size), size).setUsage(T.DynamicDrawUsage)
    g.setAttribute(name, a)
    return a
  }
  const ends = attribute(lineGeo, 'position', 2 * capacity)
  const strokes = attribute(lineGeo, 'color', 2 * capacity)
  const nodes = attribute(jointGeo, 'position', capacity)
  const fills = attribute(jointGeo, 'ink', capacity)
  const radii = attribute(jointGeo, 'diameter', capacity, 1)
  const lines = new T.LineSegments(lineGeo, new T.LineBasicMaterial({
    vertexColors: true, transparent: true, opacity: 0.92, depthTest: false, depthWrite: false,
  }))
  const scale = { value: 1 }
  const dots = new T.Points(jointGeo, new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { scale },
    vertexShader: `
      uniform float scale;
      attribute float diameter;
      attribute vec3 ink;
      varying vec3 tint;
      varying float ring;
      void main() {
        tint = ink;
        ring = step(18., diameter);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        gl_PointSize = diameter * scale;
      }`,
    fragmentShader: `
      varying vec3 tint;
      varying float ring;
      void main() {
        vec2 q = gl_PointCoord * 2. - 1.;
        float d = length(q);
        float a = 1. - smoothstep(.88,1.,d);
        float body = 1. - smoothstep(.62,.79,d);
        if (ring > .5) {
          float ticks = 1. - smoothstep(.035,.095,min(abs(q.x),abs(q.y)));
          body = max(1. - smoothstep(.048,.114,abs(d-.68)),ticks * step(.36,d));
          a *= max(smoothstep(.46,.56,d),ticks * step(.36,d));
        }
        gl_FragColor = vec4(mix(vec3(.008,.04,.045),tint,body),a);
        #include <colorspace_fragment>
      }`,
  }))
  lines.frustumCulled = dots.frustumCulled = false
  dots.renderOrder = 1
  scene.add(lines, dots)
  let n = 0, e = 0
  function joint(p: T.Vector3, c: T.Color, diameter: number) {
    nodes.setXYZ(n, p.x, p.y, p.z)
    fills.setXYZ(n, c.r, c.g, c.b)
    radii.setX(n++, diameter)
  }
  function line(a: T.Vector3, b: T.Vector3, c: T.Color) {
    ends.setXYZ(e, a.x, a.y, a.z)
    strokes.setXYZ(e++, c.r, c.g, c.b)
    ends.setXYZ(e, b.x, b.y, b.z)
    strokes.setXYZ(e++, c.r, c.g, c.b)
  }
  return (renderer: T.WebGLRenderer, camera: T.Camera, ik: boolean) => {
    if (bird.away) return
    n = e = 0
    bird.billTip(tip)
    if (ik) {
      bird.headPosition(head)
      const p = bird.pose
      if (p.reachWeight > 0.001) bird.root.localToWorld(goal.copy(p.reachTarget))
      else goal.copy(flower)
      line(head, tip, mint)
      line(tip, goal, gold)
      joint(head, ice, 8)
      joint(tip, mint, 12)
      joint(goal, gold, 31)
    } else {
      for (let i = 0; i < bones.length; i++) {
        const point = positions[i].setFromMatrixPosition(bones[i].matrixWorld)
        joint(point, colors[i], colors[i] === gold ? 5 : 7)
      }
      for (let i = 0; i < bones.length; i++)
        if (parent[i] >= 0) line(positions[parent[i]], positions[i], colors[i])
      for (const [i, point] of blades) {
        end.copy(point).applyMatrix4(bones[i].matrixWorld)
        line(positions[i], end, shaft)
      }
      line(positions[bones.indexOf(bird.rig.bones.bill)], tip, ice)
      joint(tip, ice, 5)
    }
    for (const a of [ends, strokes, nodes, fills, radii]) a.needsUpdate = true
    lineGeo.setDrawRange(0, e)
    jointGeo.setDrawRange(0, n)
    scale.value = Math.max(1, renderer.domElement.height / Math.max(1, innerHeight))
    const auto = renderer.autoClear
    renderer.autoClear = false
    try { renderer.render(scene, camera) } finally { renderer.autoClear = auto }
  }
}

export function studies(renderer: T.WebGLRenderer, scene: T.Scene, camera: T.PerspectiveCamera,
  post: Post, bird: BirdHandle, rider: T.Group, branch: T.Object3D, flower: T.Vector3) {
  let mode: Study = 'scene'
  let marks: ReturnType<typeof overlay> | undefined
  let map: T.MeshStandardMaterial | undefined
  const { contour, flight, fuzz } = bird.feathers
  const original = contour.material as T.MeshStandardMaterial
  // With MSAA off, alpha-to-coverage cannot cut out individual feather barbs.
  const singleSample = { value: false }
  const compile = original.onBeforeCompile.bind(original)
  original.onBeforeCompile = (shader, r) => {
    compile(shader, r)
    shader.uniforms.uSingleSample = singleSample
    shader.fragmentShader = 'uniform bool uSingleSample;\n' + shader.fragmentShader.replace(
      '#include <opaque_fragment>', 'if (uSingleSample && diffuseColor.a < .5) discard;\n#include <opaque_fragment>')
  }
  const paper = new T.MeshBasicMaterial({ wireframe: true })
  const keepBody = new T.Plane(), keepHead = new T.Plane()
  const neck = new T.Vector3(), head = new T.Vector3(), normal = new T.Vector3()
  const lace = new T.MeshBasicMaterial({
    color: 0xe5fff5, wireframe: true, transparent: true, opacity: 0.8, clippingPlanes: [keepHead],
  })
  const parts = ['skin','bare','bill','eyes','nict','tongue'].map(name => {
    const mesh = bird.root.getObjectByName('bird.' + name) as T.Mesh
    return { mesh, material: mesh.material }
  })
  const omit: T.Object3D[] = [contour, flight, fuzz]
  bird.root.traverse(child => { if (child.name.startsWith('bird.wingBlur')) omit.push(child) })
  branch.children.forEach(child => { if (child.name === 'fuzz' || child.name === 'twig.hairs') omit.push(child) })
  const hidden: T.Object3D[] = []
  function drawWire() {
    const hide = (obj: T.Object3D) => {
      if (obj.visible) { obj.visible = false; hidden.push(obj) }
    }
    for (const child of scene.children) if (child !== rider && child !== branch) hide(child)
    omit.forEach(hide)
    scene.overrideMaterial = paper
    try { renderer.render(scene, camera) } finally {
      scene.overrideMaterial = null
      for (const obj of hidden) obj.visible = true
      hidden.length = 0
    }
  }
  return {
    singleSample,
    select(next: Study) {
      if (next === mode) return
      if (mode === 'drawing') post.endDrawing()
      if (mode === 'head' || next === 'head') {
        renderer.localClippingEnabled = next === 'head'
        original.clippingPlanes = next === 'head' ? [keepBody] : null
        original.needsUpdate = true
        for (const {mesh,material} of parts) mesh.material = next === 'head' ? lace : material
      }
      mode = next
      contour.material = flight.material = next === 'feathers' ? (map ??= featherMap(original)) : original
      post.grade.uReveal.value = next === 'drawing' ? 0 : 1
    },
    render(t: number) {
      if (mode === 'head') {
        bird.rig.bones.neck2.getWorldPosition(neck)
        bird.headPosition(head)
        normal.copy(head).sub(neck).normalize()
        keepHead.setFromNormalAndCoplanarPoint(normal, neck.lerp(head, 0.35))
        keepBody.copy(keepHead).negate()
      }
      const down = fuzz.visible
      if (mode === 'feathers') fuzz.visible = false
      try { post.render(scene, camera, t, mode === 'drawing' ? drawWire : null) }
      finally { fuzz.visible = down }
      if (mode === 'skeleton' || mode === 'ik') {
        marks ??= overlay(bird, flower)
        marks(renderer, camera, mode === 'ik')
      }
    },
  }
}
