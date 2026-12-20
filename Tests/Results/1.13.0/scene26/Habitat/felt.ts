import * as T from 'three'

// Front wallpaper only. The 14 moss shells share an index and are one-sided,
// do not cast shadows and live in world space. All other views keep the full
// mesh. The buffers contain the very same triangles in the same order.
const eye = new T.Vector3(1.52, 0.76, 3.05)
const radius = 0.12
const bend = 0.04
// In the idle front view the lens comes to rest on the reference eye.
// Bake tighter per-shell indices; orbit, parallax and takeoff keep the
// original broad envelope. All fourteen layers still receive live light.
const stillRadius = .002

function feltIndices(g: T.BufferGeometry, layers: number, height: number, grip: number, clipGrip: boolean) {
  const src = g.index!, pos = g.getAttribute('position'), normal = g.getAttribute('normal')
  const kept: number[] = [], local = Array.from({length: layers}, (): number[] => [])
  // Mirror branch.ts begin_vertex and sway.ts (the bend precedes extrusion).
  const offset = new Float64Array(pos.count), phi = new Float64Array(pos.count)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const tuft = 0.22 + 0.78 * T.MathUtils.smoothstep(Math.abs(x - grip), 0.14, 0.24)
    offset[i] = height * tuft * T.MathUtils.smoothstep(x, -3.2, -2.6)
    phi[i] = Math.max(0, (x + 3) * 0.20833) ** 2
  }
  const tmp = new T.Vector3(), p = new T.Vector3(), u = new T.Vector3(), v = new T.Vector3()
  const n = new T.Vector3(), shear = new T.Vector3()
  function point(out: T.Vector3, i: number, h: number) {
    out.fromBufferAttribute(pos, i).addScaledVector(tmp.fromBufferAttribute(normal, i), offset[i] * h)
  }
  function visible(a: number, b: number, c: number) {
    let included = false
    for (let layer = 1; layer <= layers; layer++) {
      const h = layer / layers
      point(p, a, h)
      point(u, b, h)
      point(v, c, h)
      u.sub(p)
      v.sub(p)
      p.sub(eye)
      n.crossVectors(u, v)
      // After a tip displacement s, the new normal is
      // n + s × ((phiB - phiA) v - (phiC - phiA) u). Bound the change
      // in the facing test for every eye and bend in the two balls.
      shear.copy(v).multiplyScalar(phi[b] - phi[a]).addScaledVector(u, phi[a] - phi[c])
      const area = n.length(), delta = bend * shear.length()
      const slack = bend * phi[a] * area + p.length() * delta
      // Include the same rasterizer margin at grazing incidences.
      const distance = p.dot(n) - slack - .0001 * (u.length() + v.length()) - 1e-7
      if (distance <= radius * (area + delta)) included = true
      if (distance <= stillRadius * (area + delta)) local[layer-1].push(a,b,c)
    }
    return included
  }
  for (let i = 0; i < src.count; i += 3) {
    const a = src.getX(i), b = src.getX(i + 1), c = src.getX(i + 2)
    // On the flat part of the grip mask vGrip is a constant .22.
    // Both fibre and undercoat alpha are at most vGrip. Only omit whole
    // primitives here, never a derivative neighbour on a surviving triangle.
    if (clipGrip && Math.abs(pos.getX(a)-grip) < .139 &&
        Math.abs(pos.getX(b)-grip) < .139 && Math.abs(pos.getX(c)-grip) < .139) continue
    if (visible(a, b, c)) kept.push(a, b, c)
  }
  const Index = pos.count > 65535 ? T.Uint32BufferAttribute : T.Uint16BufferAttribute
  const data = new Index(local.flat(), 1)
  return { front: new Index(kept, 1), data, counts: local.map(layer => layer.length) }
}

export function prepareFelt(group: T.Object3D | null, sway: T.Vector2, grip: number) {
  const mesh = group?.children[0]
  const height = group?.userData.feltHeight
  const identity = new T.Matrix4()
  if (!group || !(mesh instanceof T.Mesh) || !mesh.geometry.index || !Number.isFinite(height) ||
      !group.children.every(m => m instanceof T.Mesh && m.geometry === mesh.geometry &&
        m.material.side === T.FrontSide && !m.castShadow && m.matrixWorld.equals(identity))) return
  const g: T.BufferGeometry = mesh.geometry, all = g.index!
  const clipGrip = group.children.every(m => m instanceof T.Mesh &&
    m.material.alphaTest === .5 && m.material.alphaToCoverage)
  const { front, data, counts } = feltIndices(g, group.children.length, height, grip, clipGrip)
  let offset = 0
  for (const [i, shell] of group.children.entries()) {
    const count = counts[i], start = offset
    offset += count
    shell.onBeforeRender = () => {
      if (g.index === data) g.setDrawRange(start, count)
    }
  }
  const position = new T.Vector3()
  return (camera: T.Camera, cached = false) => {
    position.setFromMatrixPosition(camera.matrixWorld)
    const safe = camera instanceof T.PerspectiveCamera && position.distanceToSquared(eye) < radius * radius &&
      sway.lengthSq() < bend * bend
    const tight = cached && position.distanceToSquared(eye) < stillRadius * stillRadius
    const index = safe ? (tight ? data : front) : all
    if (g.index !== index) {
      g.setIndex(index)
      g.setDrawRange(0, Infinity)
    }
  }
}
