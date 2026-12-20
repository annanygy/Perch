// A fluted tubular flower. Render and IK always share a world-space mouth
// and nectar target, even while the flower sways or recedes into a bud.
import * as T from 'three'
import { smooth } from './cycle.ts'
import { FlowerPatch } from './ecology.ts'

function corolla() {
  const geo = new T.BufferGeometry()
  const pos: number[] = [],
    rgb: number[] = [],
    indices: number[] = []
  const sides = 65,
    steps = 30
  const moss = new T.Color(0x90aa2f),
    scarlet = new T.Color(0xd83835)
  const peach = new T.Color(0xff7047),
    gold = new T.Color(0xffcf66)
  for (let i = 0; i <= steps; i++) {
    const u = i / steps,
      lip = smooth((u - 0.53) / 0.47)
    for (let j = 0; j <= sides; j++) {
      const a = (j * 2 * Math.PI) / sides
      const lobe = (0.5 + 0.5 * Math.cos(a * 5)) ** 0.65
      const tuck = (1 - lobe) ** 3
      const radius =
        (0.009 + 0.018 * smooth(u * 5) + 0.007 * u + 0.06 * lip) * (1 + 0.075 * lobe - 0.32 * tuck * lip)
      const z = 0.2 * u + 0.029 * lobe * lip - 0.062 * lip ** 3 - 0.019 * tuck * lip
      pos.push(radius * Math.cos(a), radius * Math.sin(a), z)
      const c = moss
        .clone()
        .lerp(scarlet, smooth(u * 3.8))
        .lerp(peach, smooth((u - 0.28) * 1.65))
      c.lerp(gold, lip * (0.2 + 0.55 * lobe + 0.25 * u)).multiplyScalar(
        0.84 + 0.22 * lobe + 0.11 * Math.sin(25 * a) ** 4,
      )
      rgb.push(c.r, c.g, c.b)
      if (i && j) {
        const b = i * (sides + 1) + j
        indices.push(b - sides - 2, b - sides - 1, b - 1, b - 1, b - sides - 1, b)
      }
    }
  }
  // Five filament/anther pairs share the corolla's material and draw call.
  for (let i = 0; i < 5; i++) {
    const a = ((i + .5) * 2 * Math.PI) / 5
    const offset = i % 2 ? .004 : 0
    for (const [z, radius] of [[.116,.0018], [.174,.0012], [.18,.0052], [.186,.0004]]) {
      for (let j = 0; j <= 8; j++) {
        const b = j * Math.PI / 4
        pos.push(.033 * Math.cos(a) + radius * Math.cos(b), .033 * Math.sin(a) + radius * Math.sin(b), z + offset)
        rgb.push(gold.r, gold.g, gold.b)
        if (z > .116 && j) {
          const k = pos.length / 3 - 1
          indices.push(k-10, k-9, k-1, k-1, k-9, k)
        }
      }
    }
  }
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const material = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.8,
    side: T.DoubleSide,
    emissive: 0x290702,
  })
  return new T.Mesh(geo, material)
}

const forms = {
  terminal: { x: -.94, y: .33, z: .18, size: 1, phase: 0, color: 0xffffff },
  spire: { x: -.94, y: .26, z: -.19, size: .9, phase: 1.7, color: 0xffdace },
  spray: { x: -.86, y: .38, z: .33, size: .89, phase: 4.1, color: 0xffecc8 },
}

export function createBlossom(scene: T.Scene, patch?: FlowerPatch) {
  const resource = patch ?? new FlowerPatch(0)
  const { id } = resource
  const form = forms[id as keyof typeof forms]
  const flower = corolla()
  flower.name = 'flower.' + id
  flower.receiveShadow = true
  scene.add(flower)
  const up = new T.Vector3(0, 0, 1), direction = new T.Vector3()
  const mouth = new T.Vector3(), nectar = new T.Vector3()
  const young = new T.Color(0xbcb767), mature = new T.Color(form.color), faded = new T.Color(0xb38b62)
  let openness = resource.openness, bounce = 0, impulse = 0
  return {
    id, mouth, nectar,
    get charge() { return resource.charge },
    get open() { return resource.open },
    drain(amount: number) { return resource.drain(amount, 'bird') },
    brush(strength = 1) {
      bounce = 1
      impulse = strength
    },
    update(base: T.Vector3, dt: number, t: number, dark: number, visiting: boolean, wind = 0, wash = 0) {
      // Geometry-only previews can still run a detached tube. In the habitat
      // only the ecology clock advances the patch (including while hidden).
      if (!patch) resource.advance(dt, { dark, sun: 1-dark, cloud: 0, activity: 0,
        wind, gust: 0, humidity: .72, mist: 0 }, 0)
      bounce = Math.max(0, bounce - dt * 1.35)
      openness += (resource.openness - openness) * (1 - Math.exp(-dt * 8))
      const age = resource.age
      const fading = smooth((age - .82) / .15)
      const renewal = smooth((age - .975) / .025)
      const phase = t + form.phase
      // An impulse starts at zero displacement. The feeding bird's body
      // shelters the target tube from part of the crosswind.
      const bend = .031 * Math.sin(1.16 * phase) + .055 * bounce * impulse * Math.sin((1 - bounce) * 2 * Math.PI)
      const breeze = wind * (visiting ? 1 - .55 * wash : 1)
      direction.set(form.x, form.y + bend - .07 * wash - .15 * fading * (1 - renewal) - .046 * breeze,
        form.z + .06 * Math.cos(.62 * phase) + .036 * breeze).normalize()
      flower.position.copy(base).addScaledVector(direction, -.014)
      flower.quaternion.setFromUnitVectors(up, direction)
      flower.rotateZ(.32 + form.phase + Math.sin(phase * .72) * .065 + .07 * wind)
      const width = form.size * (.15 + .85 * openness)
      const length = form.size * (.24 + .76 * openness)
      flower.scale.set(width, width, length)
      flower.material.color.copy(young).lerp(mature, smooth(age / .19)).lerp(faded, fading).lerp(young, renewal)
      flower.material.emissiveIntensity = .12 + .53 * openness * (1 - dark)
      mouth.copy(flower.position).addScaledVector(direction, .177 * length)
      nectar.copy(flower.position).addScaledVector(direction, .126 * length)
    },
  }
}
