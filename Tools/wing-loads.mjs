// Offline blade-element estimate in SI units, not shipped in the wallpaper.
// References, area convention and sensitivity: Docs/飞行动力学.md.
import { Vector3 as V } from 'three'
import { measurePlanform } from './wing-planform.mjs'

const tau = 2 * Math.PI
export const gravity = 9.80665
export const specimen = {
  mass: .0059, areaPerWing: .000872, wristToTip: .0613,
  density: 1.2, hoverHz: 30.3, feedHz: 35.5,
}

// Kruyt et al. 2014, Fig. 6. Signed incidence in degrees. The lift basis
// reverses along with the sign of CL when the inverted wing sweeps back.
export function polar(a) {
  return a >= 0 ? [
    .0031 + 1.5842 * Math.cos(.0301 * a + 4.7124),
    8.3171 + 8.1909 * Math.cos(.0073 * a + 3.1416),
  ] : [
    .0028 + 1.1251 * Math.cos(.0332 * a + 4.6963),
    1.1993 + 1.0938 * Math.cos(.0281 * a + 3.1277),
  ]
}

export function makeModel(bird, WingFrame, params = specimen) {
  const { mass, areaPerWing, density, wristToTip } = params
  const weight = mass * gravity
  const wing = bird.rig.wings.L, frame = new WingFrame(wing)
  const blade = wing.primaries.at(-1), length = bird.species.wing.primaryLen[1]
  const shaft = new V(0, 0, length)
  function sample(phase, amplitude, offset) {
    frame.sample(phase, 1, 1, 0, amplitude, offset)
    frame.apply()
    const distal = shaft.clone().applyQuaternion(blade.quaternion).add(blade.position).applyQuaternion(frame.hand)
    const radial = distal.clone().add(frame.wrist)
    const normal = new V(0, 1, 0).applyQuaternion(blade.quaternion).applyQuaternion(frame.hand)
    return { radial, normal, distal, proximal: new V(0, 1, 0).applyQuaternion(frame.fore) }
  }
  const ref = sample(Math.PI / 2, 1.02, 0)
  const metres = wristToTip / ref.distal.length()
  const radius = ref.radial.length() * metres
  const span = 2 * (radius + metres * bird.species.wing.shoulder[0])
  const planform = measurePlanform(bird, frame, metres)
  let areas

  function cycle({ amplitude = 1.02, offset = 0, hz = params.hoverHz, bank = 0,
    plane = 0, steps = 360, strips = 32, com = [0, -.007, 0] } = {}) {
    if (areas?.length !== steps || areas[0].length !== strips) areas = planform.strips(steps, strips)
    const path = Array.from({length: steps}, (_, i) => sample(tau * (i + .5) / steps, amplitude, offset))
    const force = new V(), armMoment = new V(), speed = new V(), lift = new V()
    const normal = new V(), one = new V(), delta = new V(), couple = new V()
    const vertical = [[0,0],[0,0]]
    let aFront = 0, aBack = 0, wFront = 0, wBack = 0
    for (const [i, {radial, proximal, normal: outer}] of path.entries()) {
      // Radial strips on a moving span. Remove spanwise flow.
      const along = radial.clone().normalize()
      speed.subVectors(path[(i+1)%steps].radial, path[(i+steps-1)%steps].radial)
        .multiplyScalar(metres * hz * steps / 2)
      speed.addScaledVector(along, -speed.dot(along))
      const v2 = speed.lengthSq()
      if (v2 < 1e-16) continue
      speed.normalize()
      lift.crossVectors(speed, along).normalize()
      one.set(0,0,0)
      for (const {r, fraction} of areas[i]) {
        normal.copy(proximal).lerp(outer, r)
        const alpha = Math.max(-90, Math.min(90, Math.atan2(-normal.dot(speed), normal.dot(lift)) * 360 / tau))
        const [cl,cd] = polar(alpha)
        const q = .5 * density * areaPerWing * fraction * v2 * r*r / steps
        delta.copy(lift).multiplyScalar(q*cl).addScaledVector(speed, -q*cd)
        one.add(delta)
        armMoment.addScaledVector(couple.crossVectors(radial, delta), r * metres)
        if (i < steps/2) { aFront += q*alpha; wFront += q }
        else { aBack += q*alpha; wBack += q }
      }
      force.add(one)
      const support = 2 * (one.y * Math.cos(plane) - one.z * Math.sin(plane)) * Math.cos(bank)
      vertical.forEach((pair,k) => {
        const angle = tau * (i + .5) / steps * (k+1)
        pair[0] += 2 * support * Math.cos(angle)
        pair[1] += 2 * support * Math.sin(angle)
      })
    }
    // Reflect the left wing before rotating the pair. Body moments use
    // the shoulder midpoint as origin, then shift to the assumed COM.
    const x = new V(1,0,0), z = new V(0,0,1)
    const pair = new V(0, 2*force.y, 2*force.z).applyAxisAngle(x,plane).applyAxisAngle(z,bank)
    const torque = new V(2*armMoment.x,0,0).applyAxisAngle(z,bank)
      .sub(couple.crossVectors(new V(...com), pair))
    const pairForceY = pair.y
    return { amplitude, offset, plane, hz, alphaDeg:[aFront/wFront, aBack/wBack],
      forceN:pair.toArray(), momentNm:torque.toArray(), support:pair.y/weight,
      thrust:pair.z/weight, leftShoulderNm:armMoment.toArray(),
      verticalHarmonics:vertical.map(pair => pair.map(x => x/pairForceY)) }
  }
  return { cycle, metres, radius, span, weight, planform }
}

// At fixed amplitude a change of sweep centre rotates the left wing's
// whole trajectory about -Y. Null the pair's pitch moment, then rotate
// the stroke plane until net thrust vanishes. No load scaling here.
export function trim(model, amplitude, options = {}) {
  const base = model.cycle({ ...options, amplitude })
  const [mx,,mz] = base.leftShoulderNm
  const offset = Math.atan(mx / mz)
  const level = model.cycle({ ...options, amplitude, offset })
  const plane = -Math.atan2(level.forceN[2], level.forceN[1])
  return model.cycle({ ...options, amplitude, offset, plane })
}

export function calibrate(model) {
  // One common reference for all frequencies and manoeuvres. This choice
  // of 144° nominal sweep is an animation prior, not a species measurement.
  const points = Array.from({length:13}, (_,i) => trim(model, .78 + .06*i))
  const reference = points[8]
  const gain = 1 / reference.support
  const table = points.map(p => [p.amplitude, p.offset, p.plane, p.support*gain]
    .map(x => Number(x.toFixed(7))))
  return { reference, gain, table }
}
