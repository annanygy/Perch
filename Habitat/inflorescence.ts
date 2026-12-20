// Side shoots grow out of two actual buds on the pinned GLB. A shoot and
// its leaves form a single mesh. Only the orientation changes each frame.
import * as T from 'three'
import type { Sway } from '../ThirdParty/Feather/src/env/sway'
import type { Ecology } from './ecology.ts'
import { createBlossom } from './blossom.ts'
import { clamp, smooth } from './cycle.ts'

const V = T.Vector3
function shoot(span: T.Vector3, high: boolean) {
  const curve = new T.CubicBezierCurve3(new V(), high ? new V(.17,.09,-.07) : new V(.11,-.025,.10),
    span.clone().add(new V(.08, -.047, -.013)), span)
  const tube = new T.TubeGeometry(curve, 22, .009, 8, false)
  const pos = tube.attributes.position
  const vertices: number[] = [], colors: number[] = [], triangles = Array.from(tube.index!.array)
  const p = new V(), mid = new V(), c = new T.Color()
  const dark = new T.Color(0x55772f), pale = new T.Color(0xa9bf49)
  for (let i = 0; i < pos.count; i++) {
    const u = tube.attributes.uv.getX(i)
    curve.getPointAt(u, mid)
    p.fromBufferAttribute(pos, i).lerp(mid, .38*u - .8*smooth((u-.91)/.09))
    vertices.push(p.x, p.y, p.z)
    c.copy(dark).lerp(pale, .24 + u*.54)
    colors.push(c.r, c.g, c.b)
  }
  // A folded lamina, with a pale ridge and oblique lateral veins. The tip
  // bows under its own weight and the far edge turns away from the lens.
  function leaf(at: number, vector: T.Vector3, width: number, roll: number) {
    const root = curve.getPointAt(at)
    const axis = vector.clone().normalize()
    const across = new V().crossVectors(axis, new V(0,0,1)).normalize().applyAxisAngle(axis, roll)
    const normal = new V().crossVectors(across, axis)
    const green = new T.Color(0x456d32), edge = new T.Color(0x87a640)
    for (let i = 0; i <= 36; i++) {
      const u = i / 36
      const body = Math.sin(Math.PI * u) ** .86 * (1.22 - .45*u)
      for (let j = -8; j <= 8; j++) {
        const v = j / 8
        p.copy(root).addScaledVector(vector, u).addScaledVector(across, width*body*v)
          .addScaledVector(normal, width*body*(.15*Math.abs(v) + .20*v*v + .45*v*u))
        p.y += .62 * width * body - u*u*width*.62
        vertices.push(p.x,p.y,p.z)
        const ribs = Math.max(0, Math.cos(2*Math.PI*(u*8 - .96*Math.abs(v)))) ** 8
        c.copy(green).lerp(edge, j === 0 ? .9 : .3*u + .14*ribs + .22*v*v)
        colors.push(c.r,c.g,c.b)
        if (i && j > -8) {
          const k = vertices.length / 3 - 1
          triangles.push(k-18, k-17, k-1, k-1, k-17, k)
        }
      }
    }
  }
  leaf(.34, high ? new V(.24,.055,-.048) : new V(.215,-.035,.085), high ? .057 : .052, high ? -.73 : .4)
  leaf(.72, high ? new V(.108,.148,.055) : new V(.125,.089,-.04), .034, .64)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setIndex(triangles)
  geometry.computeVertexNormals()
  const mesh = new T.Mesh(geometry, new T.MeshStandardMaterial({
    vertexColors: true, roughness: .72, side: T.DoubleSide,
  }))
  mesh.receiveShadow = true
  return mesh
}

export function inflorescence(scene: T.Scene, branch: T.Group, sway: Sway, world: Ecology) {
  const buds = branch.getObjectByName('buds') as T.Mesh
  const vertices = buds.geometry.getAttribute('position')
  const u = sway.uniforms, stem = u.uShootRoot.value, axis = u.uShootAxis.value
  const p = new V(), move = new V(), bend = new V()
  const flowers = world.flowers.map(patch => {
    const bloom = createBlossom(scene, patch)
    const high = patch.id === 'spire', terminal = patch.id === 'terminal'
    const anchor = high ? new V(1.44,.615,.099) : new V(1.32,.366,.236)
    const root = new V()
    let best = -Infinity
    for (let i = 0; i < vertices.count; i++) {
      p.fromBufferAttribute(vertices, i)
      const score = terminal ? p.y : -p.distanceToSquared(anchor)
      if (score > best) { best = score; root.copy(p) }
    }
    const span = root.clone().sub(stem)
    const weight = clamp(span.dot(axis) / axis.lengthSq()) ** 2
    const end = terminal ? root : high ? new V(1.594,1.033,-.124) : new V(1.605,.505,.502)
    const offset = end.clone().sub(root)
    const sprig = terminal ? null : shoot(offset, high)
    if (sprig) {
      sprig.name = 'shoot.' + patch.id
      scene.add(sprig)
    }
    const base = new V(), direction = offset.clone().normalize()
    let wind = 0, wash = 0
    function update(dt: number, t: number, dark: number, subtle: boolean, visiting: boolean,
      head: T.Vector3, lift: number, targetID: string) {
      // Exact branch shader displacement at this bud. A breeze passes
      // through the outer whorls first. Downwash attenuates away from the bird.
      base.copy(root).add(move).add(p.crossVectors(u.uShootMove.value, span))
        .addScaledVector(u.uShootBend.value, weight).addScaledVector(u.uBudBend.value, weight)
      const proximity = smooth((1.52 - end.distanceTo(head)) / 1.14)
      const strength = subtle ? .38 : 1
      wind += (world.air.wind*strength - wind) * (1 - Math.exp(-dt * (high ? 8 : 5)))
      wash += (lift * proximity * strength - wash) * (1 - Math.exp(-dt * 11))
      if (sprig) {
        sprig.position.copy(base)
        bend.copy(offset)
        bend.x += .037 * wind + .015 * wash
        bend.y -= .029 * wash
        bend.z += .021 * wind + .006 * wash * Math.sin(t * 11)
        sprig.quaternion.setFromUnitVectors(direction, bend.normalize())
        base.add(p.copy(offset).applyQuaternion(sprig.quaternion))
      }
      bloom.update(base, dt, t, dark, visiting && targetID === patch.id, wind, wash)
    }
    return { bloom, update }
  })
  return {
    blossoms: flowers.map(f => f.bloom),
    update(dt: number, t: number, dark: number, subtle: boolean, visiting: boolean,
      head: T.Vector3, lift: number, targetID: string) {
      sway.at(stem.x, move)
      for (const f of flowers) f.update(dt, t, dark, subtle, visiting, head, lift, targetID)
    },
  }
}
