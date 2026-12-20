import * as T from 'three'
import { Flight } from './flight'
import { Balance, type Intent } from './balance'
import { hoverHz, feedingHz, metresPerUnit } from './flightTable'
import type { Pose } from '../ThirdParty/Feather/src/bird/pose'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import type { FleeLayer } from '../ThirdParty/Feather/src/bird/motion/flee'
import type { WingRig } from '../ThirdParty/Feather/src/bird/rig'
import { clamp, smooth } from './cycle.ts'
import { bindFlight, createExposure } from './wingFeathers'

const X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1)
const halfPi = Math.PI / 2
const lastBeat = .094
// Angles of the ten primary shafts, from wrist to leading edge. A tapered
// trailing edge avoids open slots between the long outer feathers.
const primaryAngles = [69, 55, 44, 35, 28, 22, 16.5, 11.5, 7, 3].map(T.MathUtils.degToRad)

interface Timing {
  readonly freedom: number
  readonly wingLead: number     // seconds before leaving the perch, <= 0
  readonly wingLanding: number  // seconds after touching down, >= 0
}

// Chest coordinates, +Z forward. Rotate each segment in the stroke plane
// before deriving parent-relative rotations. Independently interpolating
// the three local bind quaternions sends the wrist up through the back.
export class WingFrame {
  readonly arm = new T.Quaternion()
  readonly fore = new T.Quaternion()
  readonly hand = new T.Quaternion()
  readonly elbow = new T.Vector3()
  readonly wrist = new T.Vector3()
  private readonly q = new T.Quaternion()
  private readonly wristTurn = new T.Quaternion()
  private readonly aim = new T.Quaternion()
  private readonly restFore: T.Quaternion
  private readonly restHand: T.Quaternion
  private readonly sign: number
  private readonly outward = new T.Vector3()
  private readonly foreOut = new T.Vector3()
  private readonly handOut = new T.Vector3()
  private readonly shaft = new T.Vector3()
  private readonly target = new T.Vector3()
  private clearance = 0
  private twist = 0
  private fan = 0
  private bend = 0
  sweep = 0
  raise = 0

  constructor(readonly wing: WingRig) {
    const [arm, fore, hand] = wing.folded
    this.restFore = arm.clone().multiply(fore)
    this.restHand = this.restFore.clone().multiply(hand)
    this.sign = wing.side === 'L' ? 1 : -1
  }

  sample(phase: number, power: number, spread: number, plane: number, amplitude = 1.02, offset = 0, bank = 0) {
    const s = this.sign, q = this.q
    const c = Math.cos(phase), v = Math.sin(phase)
    // Phase zero is the rear reversal. Flex the wrist against the sweep,
    // pronate/supinate through the reversals, and keep both strokes long.
    this.sweep = -.88 + power * (.84 + offset - amplitude * c)
    this.raise = .24 + power * (-.16 + .09 * c - .105 * Math.sin(2 * phase))
    const pitch = .68 + power * (halfPi - .68 - .99 * Math.tanh(2.35 * Math.sin(phase + .07)))
    // A little more wrist flex and a lower return path on the upstroke.
    const recovery = Math.max(0, -v)
    const lag = power * (.115 + .125 * recovery) * v
    this.aim.setFromAxisAngle(Z, bank * power)
      .multiply(q.setFromAxisAngle(X, plane * power))
      .multiply(q.setFromAxisAngle(Y, -s * this.sweep))
      .multiply(q.setFromAxisAngle(Z, s * this.raise))
    this.arm.copy(this.aim).multiply(q.setFromAxisAngle(X, -.62 - .35 * (pitch - .62)))
      .multiply(q.setFromAxisAngle(Y, s * (halfPi + .41)))
    this.fore.copy(this.aim).multiply(q.setFromAxisAngle(X, -.68 - .68 * (pitch - .68)))
      .multiply(q.setFromAxisAngle(Y, s * (halfPi - .25)))
    this.hand.copy(this.aim).multiply(q.setFromAxisAngle(Y, s * lag))
      .multiply(q.setFromAxisAngle(Z, s * (.055 - .16 * recovery) * v * v * power))
      .multiply(q.setFromAxisAngle(X, -pitch))
      .multiply(q.setFromAxisAngle(Y, s * halfPi))
    // Start with the elbow, then clear the rump with the wrist and open
    // the vane fan last. Power is zero throughout this part of the path.
    if (spread < 1) {
      this.arm.slerp(this.wing.folded[0], 1 - smooth(spread / .8))
      this.fore.slerp(this.restFore, 1 - smooth((spread - .04) / .85))
      this.hand.slerp(this.restHand, 1 - smooth((spread - .09) / .91))
    }
    this.elbow.copy(this.wing.bones[1].position).applyQuaternion(this.arm)
    this.wrist.copy(this.wing.bones[2].position).applyQuaternion(this.fore).add(this.elbow)
    this.wristTurn.copy(this.fore).invert().multiply(this.hand)
    this.fan = smooth((spread - .15) / .85) * (1 - power * .055 * recovery ** 2)
    this.twist = s * power * .13 * Math.sin(phase + .28)
    this.bend = power * .044 * Math.sin(phase - .32)
    this.clearance = smooth(power / .42)
    if (this.clearance) {
      // Use a common wide stroke as a clearance envelope. Express its
      // lateral axis in both bone frames. This keeps the cached arc and
      // the skeleton in step even when each wing has a different sweep.
      const reference = -.88 + power * (.89 - 1.32 * c)
      this.outward.set(s, 0, 0).applyAxisAngle(Y, s * (reference - this.sweep))
        .applyAxisAngle(X, plane * power).applyAxisAngle(Z, bank * power)
      this.foreOut.copy(this.outward).applyQuaternion(q.copy(this.fore).invert())
      this.handOut.copy(this.outward).applyQuaternion(q.copy(this.hand).invert())
    }
  }

  // Rotation in the wrist (primary) or forearm (secondary) frame.
  blade(index: number, out: T.Quaternion) {
    const w = this.wing, i = index + 3
    if (index < w.primaries.length) {
      const f = index / (w.primaries.length - 1)
      out.setFromAxisAngle(Y, this.sign * primaryAngles[index])
        .multiply(this.q.setFromAxisAngle(X, this.bend * f))
        .multiply(this.q.setFromAxisAngle(Z, this.twist * f))
    } else {
      // Inner secondaries follow the forearm, the outer ones overlap
      // the first primary even as the hand rolls on the upstroke.
      const f = (index - w.primaries.length) / (w.secondaries.length - 1)
      out.copy(this.wristTurn).multiply(this.q.setFromAxisAngle(Y, this.sign * (1.33 + .35 * f)))
        .slerp(w.spread[i], .48 * f)
    }
    out.slerp(w.folded[i], 1 - this.fan)
    if (this.clearance && index !== w.primaries.length - 1) {
      // The trailing vanes roll inwards at reversal. Rotate each shaft
      // about its own root, keeping its length and transverse direction.
      // Taper the constraint along the primary fan using approximate
      // open shaft lengths. A hard cut in mid-fan opens a notch at
      // reversal. Leave the leading P10 as the stroke reference.
      const primary = index < w.primaries.length
      const normal = primary ? this.handOut : this.foreOut
      const joint = primary ? this.wrist : this.elbow
      const base = joint.dot(this.outward) + w.bones[i].position.dot(normal)
      const lever = primary ? .34 + .065 * index : .23
      const limit = Math.min(.88, (.18 - base) / lever)
      const shaft = this.shaft.copy(Z).applyQuaternion(out)
      const x = shaft.dot(normal)
      // Smooth the knee so entering/leaving the envelope has no kink.
      const d = limit - x, margin = .1
      if (d > -margin) {
        const shift = d > margin ? d : (d + margin) ** 2 / (4 * margin)
        const y = x + this.clearance * shift
        const target = this.target.copy(shaft).addScaledVector(normal, -x)
          .multiplyScalar(Math.sqrt((1 - y*y) / Math.max(1e-9, 1 - x*x))).addScaledVector(normal, y)
        out.premultiply(this.q.setFromUnitVectors(shaft, target))
      }
    }
    return out
  }

  apply() {
    const b = this.wing.bones
    b[0].quaternion.copy(this.arm)
    b[1].quaternion.copy(this.arm).invert().multiply(this.fore)
    b[2].quaternion.copy(this.fore).invert().multiply(this.hand)
    for (let i = 3; i < b.length; i++) this.blade(i - 3, b[i].quaternion)
  }
}

// Steer during onPose, then apply the wings after the body solve. Neither
// the dynamics nor the beat clock advances on a redraw.
export function createWingbeat(bird: BirdHandle, nectar: Timing & {
  readonly active: boolean; readonly insertion: number; readonly launching: boolean; readonly intent: Intent
}, key?: T.DirectionalLight) {
  const flee = bird.layer<FleeLayer>('flee') as FleeLayer & Timing & {
    readonly lateral: number; readonly pushOff: T.Vector3; readonly coasting: boolean
  }
  const frames = [new WingFrame(bird.rig.wings.L), new WingFrame(bird.rig.wings.R)]
  const exposure = bindFlight(bird)
  const arc = createExposure(bird, new WingFrame(bird.rig.wings.L), key)
  const flight = new Flight()
  const balance = new Balance(bird)
  const target = new T.Vector3()
  const verticalPush = new T.Vector3(0,.078,0), escapePush = new T.Vector3()
  let lastTime = bird.mind.t, previousHz = hoverHz, phase = 0, power = 0, sharp = false
  let frameSeconds = 0, coverage = 0
  function expose() {
    exposure.value = sharp ? 0 : coverage
    arc.show(phase, power, exposure.value, flight, frameSeconds)
  }
  return {
    flight,
    get coasting() { return flee.coasting },
    set frameDuration(value: number) { frameSeconds = value },
    // Call once from onPose, after routing the hips and before skeletal IK.
    steer(pose: Pose) {
      if (!nectar.active && !flee.active) return
      const rider = bird.root.parent!
      target.copy(bird.root.position).applyQuaternion(rider.quaternion).add(rider.position)
      const hz = hoverHz + (feedingHz - hoverHz) * (nectar.active ? nectar.insertion : 0)
      const dt = bird.mind.t - lastTime
      if (dt <= 0) return
      const freedom = nectar.active ? nectar.freedom : flee.freedom
      const heading = rider.rotation.y + bird.root.rotation.y
      balance.steer(pose, dt, heading, nectar.active ? nectar.intent : null, flee.lateral)
      const push = flee.phase === 'takeoff'
        ? escapePush.copy(flee.pushOff).applyQuaternion(rider.quaternion).multiplyScalar(metresPerUnit)
        : nectar.launching ? verticalPush : null
      flight.follow(target, dt, freedom, push, nectar.active, hz, pose, heading, balance)
      balance.stabilize(pose)
      rider.position.add(flight.correction)
      const response = nectar.active ? Math.max(freedom, nectar.insertion) : freedom
      if (response > 0) {
        const next = phase + Math.PI * (previousHz + flight.hz) * dt
        pose.bodyShift.y += response * flight.heave(next, frameSeconds || dt)
      }
    },
    get phase() { return phase },
    get exposure() { return exposure.value },
    get sharp() { return sharp },
    set sharp(value: boolean) {
      if (sharp === value) return
      sharp = value
      expose()
    },
    update(present = true) {
      const dt = bird.mind.t - lastTime
      lastTime = bird.mind.t
      if (!nectar.active && !flee.active) {
        balance.reset()
        previousHz = hoverHz
        if (power || exposure.value) { power = coverage = 0; expose() }
        return
      }
      const { wingLead: lead, wingLanding: down } = nectar.active ? nectar : flee
      // Return the shafts to the loft within the .37 s nectar / .50 s
      // escape landing windows. WingFrame already eases each joint.
      const fold = nectar.active ? .26 : .30
      const spread = clamp((lead + .28) / .165) * (1 - clamp((down - lastBeat) / fold))
      power = smooth((lead + .115) / .09) * (1 - smooth(down / lastBeat))
      // A second smoothstep on declining power hid the vanes until the
      // final two frames. Fade by landing time instead, ending the arc
      // before the skeleton starts folding. Preserve the launch curve.
      coverage = down > 0 ? smooth((lastBeat - down) / .046) : smooth(power / .34)
      const p = bird.pose
      // Integrate the actual beat rate, even while reversing a visit.
      phase = (phase + Math.PI * (previousHz + flight.hz) * dt) % (2 * Math.PI)
      previousHz = flight.hz
      if (spread > 0) {
        // Hidden flight advances the clock, with no skin or arc uploads.
        p.wing.L.spread = p.wing.R.spread = spread
        if (!bird.away) for (const frame of frames) {
          const stroke = flight.wings[frame.wing.side]
          frame.sample(phase, power, spread, stroke.plane, stroke.amplitude, stroke.centre, flight.bank)
          frame.apply()
          const w = p.wing[frame.wing.side]
          w.sweep = frame.sweep
          w.raise = frame.raise
        }
        bird.plumage.uWingSpread.value.set(spread, spread)
      }
      if (present && !bird.away) expose()
    },
  }
}
