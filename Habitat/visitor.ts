// A sulphur-like visitor. The same tube, wind and food budget as the bird,
// with a small proboscis that meets the moving corolla only after landing.
import * as T from 'three'
import type { Sway } from '../ThirdParty/Feather/src/env/sway'
import type { Ecology } from './ecology.ts'
import { inflorescence } from './inflorescence.ts'
import { Pollinator } from './pollinator.ts'
import { smooth, clamp } from './cycle.ts'
import { mulberry32 } from '../ThirdParty/Feather/src/bird/util'

function wing() {
  const outline = new T.Shape()
  outline.moveTo(0, 0.026)
  outline.bezierCurveTo(0.036, 0.083, 0.106, 0.105, 0.145, 0.115)
  outline.bezierCurveTo(0.152, 0.051, 0.121, 0.009, 0.079, -0.014)
  outline.bezierCurveTo(0.112, -0.032, 0.083, -0.097, 0.045, -0.092)
  outline.bezierCurveTo(0.026, -0.094, 0.009, -0.031, 0, -0.022)
  outline.closePath()
  const geo = new T.ShapeGeometry(outline, 14)
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 640
  const c = canvas.getContext('2d')!
  const grad = c.createRadialGradient(0, 346, 24, 0, 335, 550)
  grad.addColorStop(0, '#ae5b15')
  grad.addColorStop(0.26, '#ffb029')
  grad.addColorStop(0.67, '#ffe177')
  grad.addColorStop(0.9, '#ffd381')
  grad.addColorStop(1, '#653925')
  c.fillStyle = grad
  c.fillRect(0, 0, 512, 640)
  const rnd = mulberry32(49)
  c.strokeStyle = '#7e4c25aa'
  for (let i = 0; i < 10; i++) {
    const a = i * 0.245 - 1.0,
      ex = Math.cos(a) * 550,
      ey = 325 + Math.sin(a) * 430
    c.lineWidth = i % 3 === 0 ? 3 : 1.7
    c.beginPath()
    c.moveTo(0, 325)
    c.quadraticCurveTo(205, 310 + Math.sin(a) * 98, ex, ey)
    c.stroke()
  }
  c.fillStyle = '#382327'
  c.beginPath()
  c.moveTo(253, 3)
  c.quadraticCurveTo(454, 113, 254, 345)
  c.lineTo(550, 342)
  c.lineTo(550, 0)
  c.fill()
  for (let i = 0; i < 6; i++) {
    c.beginPath()
    c.fillStyle = '#fff6d6'
    c.ellipse(380 + 42 * Math.sin(0.15 + i * 0.58) - i * 8, 54 + i * 43, 9, 13, 0.5, 0, 2 * Math.PI)
    c.fill()
  }
  for (let i = 0; i < 1200; i++) {
    c.fillStyle = i % 2 ? '#e1883944' : '#fff7ab4b'
    c.fillRect(rnd() * 512, rnd() * 630, 3, 3)
  }
  for (const [x, y, r] of [
    [198, 223, 23],
    [174, 424, 14],
    [118, 541, 9],
  ]) {
    c.beginPath()
    c.fillStyle = '#673421'
    c.arc(x, y, r, 0, 2 * Math.PI)
    c.fill()
  }
  const uv = geo.getAttribute('uv'),
    pos = geo.getAttribute('position')
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 0.16, (pos.getY(i) + 0.1) / 0.22)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  return new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ map: tex, side: T.DoubleSide, roughness: 0.86, emissive: 0x492709 }),
  )
}

export function createVisitor(scene: T.Scene, branch: T.Group, sway: Sway, world: Ecology, random: () => number) {
  const insect = new T.Group()
  const left = wing(),
    right = left.clone()
  right.scale.x = -1
  insect.add(left, right)
  const stalk = new T.MeshStandardMaterial({ color: 0x372318 })
  const body = new T.Mesh(new T.SphereGeometry(0.012, 12, 8), stalk)
  body.scale.set(0.72, 4.6, 0.77)
  insect.add(body)
  for (const side of [1, -1]) {
    const arc = new T.QuadraticBezierCurve3(
      new T.Vector3(0, 0.042, 0),
      new T.Vector3(0.009 * side, 0.082, 0),
      new T.Vector3(0.025 * side, 0.088, 0.009),
    )
    insect.add(new T.Mesh(new T.TubeGeometry(arc, 6, 0.0013, 5, false), stalk))
  }
  const proboscis = new T.Vector3(.003,.064,-.051)
  const arc = new T.QuadraticBezierCurve3(new T.Vector3(0,.046,0),
    new T.Vector3(.01,.081,-.018), proboscis)
  insect.add(new T.Mesh(new T.TubeGeometry(arc, 6, .0011, 4, false), stalk))
  insect.visible = false
  scene.add(insect)
  const plant = inflorescence(scene, branch, sway, world)
  const { blossoms } = plant
  const blossom = blossoms[0]
  const visitor = new Pollinator(world, random)
  const departure = new T.Vector3(), contact = new T.Vector3()
  let flutter = 0, sparkAt = 0, departing = false
  const byID = new Map(blossoms.map(b => [b.id, b]))
  // A different number of visible pollen grains must not change the
  // next ecological visit on a seeded replay.
  const scatterRandom = mulberry32(907)
  const count = 48,
    geo = new T.BufferGeometry()
  const coords = new Float32Array(count * 3),
    amount = new Float32Array(count)
  const motes = Array.from({ length: count }, () => ({ p: new T.Vector3(), v: new T.Vector3(), age: 5 }))
  geo.setAttribute('position', new T.BufferAttribute(coords, 3))
  geo.setAttribute('energy', new T.BufferAttribute(amount, 1))
  const pollen = new T.Points(
    geo,
    new T.ShaderMaterial({
      uniforms: { height: { value: 1000 } },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      attribute float energy;
      uniform float height;
      varying float fade;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        fade=energy;
        gl_PointSize=clamp(height*.012/-eye.z,1.,8.);
      }`,
      fragmentShader: `
      varying float fade;
      void main(){float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.3,.98,.29,(1.-smoothstep(.15,.5,d))*fade*.83);}
    `,
    }),
  )
  pollen.frustumCulled = false
  pollen.visible = false
  scene.add(pollen)
  function scatter(n: number, origin: T.Vector3) {
    for (const m of motes) {
      if (m.age < 3) continue
      m.p.copy(origin)
      m.age = 0
      m.v.set(scatterRandom() * .38 - .24, .055 + scatterRandom() * .33, scatterRandom() * .24 - .13)
      if (--n <= 0) break
    }
    pollen.visible = true
  }
  return {
    visit: () => visitor.visit(),
    blossom,
    blossoms,
    drink(id: string) {
      const target = byID.get(id)
      if (!target) return
      scatter(15, target.mouth)
      target.brush()
      sway.push(.98, .09, .21)
    },
    giveWay() { visitor.giveWay() },
    get visits() { return visitor.visits },
    get landings() { return visitor.landings },
    get taken() { return visitor.taken },
    get targetID() { return visitor.targetID },
    get visible() { return insect.visible },
    get perched() { return visitor.perched },
    get position() { return insect.position },
    touch(t: number, id = blossom.id) {
      const target = byID.get(id)
      if (!target) return
      if (t > sparkAt) {
        scatter(9, target.mouth)
        target.brush(.65)
        sparkAt = t + 2.8
      }
      if (visitor.targetID === id) visitor.giveWay()
    },
    update(dt: number, t: number, dark: number, subtle: boolean, height: number, visiting: boolean,
      birdHead: T.Vector3, airLift: number, targetID: string) {
      plant.update(dt, t, dark, subtle, visiting, birdHead, airLift, targetID)
      const { wind, gust } = world.air
      if (pollen.visible) {
        let alive = 0
        for (let i = 0; i < count; i++) {
          const m = motes[i]
          if (m.age >= 3) {
            amount[i] = 0
            continue
          }
          m.age += dt
          alive++
          m.v.y -= dt * 0.127
          m.v.x += dt * (.034 * Math.cos(t * 2 + i) + .14 * wind)
          m.v.y -= dt * .07 * airLift * smooth(1.4 - m.p.distanceTo(birdHead))
          m.p.addScaledVector(m.v, dt)
          m.p.toArray(coords, i * 3)
          amount[i] = smooth(1 - m.age / 3)
        }
        pollen.material.uniforms.height.value = height
        geo.attributes.position.needsUpdate = true
        geo.attributes.energy.needsUpdate = true
        pollen.visible = alive > 0
      }
      const wasPerched = visitor.perched
      const nearby = insect.visible && insect.position.distanceToSquared(birdHead) < .64
      visitor.step(dt, subtle, visiting || nearby || dark > .55)
      const target = byID.get(visitor.targetID)
      // A manual invitation can be cancelled before the very first frame.
      // In that case there is no visible departure point to animate.
      insect.visible = visitor.visible && !!target && (!visitor.departing || insect.visible)
      if (!insect.visible || !target) {
        departing = false
        return
      }
      if (visitor.perched && !wasPerched) {
        scatter(5, target.mouth)
        target.brush(.25)
        sway.push(.93, .032)
      }
      // If spooked partway in, leave from the actual last position.
      if (visitor.departing && !departing) departure.copy(insect.position)
      departing = visitor.departing
      const { course, progress } = visitor
      const leaving = departing ? smooth(progress) : 0
      const incoming = visitor.perched || departing ? 0 : 1 - smooth(progress)
      const flight = clamp(3 * incoming + 4 * leaving)
      flutter += dt * (2.3 + flight*(30 + gust*6 + course*2))
      const fold = .54 + Math.sin(flutter) * (.38 + .29 * flight)
      left.rotation.y = fold
      right.rotation.y = -fold
      // Local +Y points towards the head. The curved proboscis stays
      // planted at the opening throughout the meal.
      insect.rotation.set(.21 + flight * .55, -.26 + .27 * Math.sin(t * .91),
        2.52 - flight * (1.49 + .33 * Math.sin(t * 3 + course)))
      contact.copy(proboscis).applyQuaternion(insect.quaternion)
      const pos = insect.position
      if (departing) {
        pos.copy(departure)
        pos.x += leaving * (1.75 + course + .37 * wind)
        pos.y += leaving * 2.15
        pos.z -= leaving * (.74 + course * .35)
      } else {
        pos.copy(target.mouth).sub(contact)
        pos.x += incoming * (2.2 + .53 * course)
        pos.y += incoming * (1.13 + course * .57)
        pos.z += incoming * (.56 - .44 * course)
      }
      const phase = t * (3.9 + .5 * course)
      pos.x += flight * (.14 * Math.sin(phase) + .17 * wind)
      pos.y += flight * (.14 + .12 * Math.cos(phase * 1.14) + .039 * Math.sin(t*9))
      pos.z += flight * .14 * Math.sin(phase * .73)
    },
  }
}
