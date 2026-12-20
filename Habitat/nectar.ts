import * as T from 'three'
import type { BirdHandle, HopLayer } from '../ThirdParty/Feather/src/bird'
import type { Pose } from '../ThirdParty/Feather/src/bird/pose'
import { clamp, smooth } from './cycle.ts'

// The perch remains the reference for the feet. Fly its parent around the
// planted foot, then return exactly to that point on the moving branch.
export function createNectarFlight(bird: BirdHandle, rider: T.Group, flower: T.Vector3, mouth?: T.Vector3) {
  const hop = bird.layer<HopLayer>('hop')
  const { rest } = bird.rig, { bill } = bird.species
  const right = new T.Vector3(1, 0, 0), up = new T.Vector3(0, 1, 0)
  const headToTip = new T.Vector3(0, -bill.droop, bill.length).applyQuaternion(rest.bill.worldQuat)
  const billPitch = Math.atan2(headToTip.y, headToTip.z)
  headToTip.add(rest.bill.worldPos).sub(rest.head.worldPos)
  const hipsToHead = rest.head.worldPos.clone().sub(rest.hips.worldPos)
  const axis = new T.Vector3(),
    base = new T.Vector3(),
    local = new T.Vector3(),
    tip = new T.Vector3()
  let age = -1,
    air = 0,
    reach = 0,
    turn = 0,
    home = 0,
    lean = 0,
    pitch = 0,
    aloft = false,
    recalled = false,
    reversing = false,
    brakeTime = 0,
    sinceAlarm = 0,
    elapsed = 0,
    contactTime = 0,
    drank = false,
    sips = 0,
    error = -1
  const rise = 0.34,
    dock = 1.52,
    withdraw = 2.4,
    land = 3.68,
    end = 4.05
  const ramp = (start: number, stop: number, t = age) => smooth((t - start) / (stop - start))
  const lift = (t: number) => ramp(rise, .78, t) * (1 - ramp(3.16, land, t))
  const swing = (t: number) => ramp(rise, 1.05, t) * (1 - ramp(2.96, 3.64, t))
  const travel = (t: number) => ramp(rise, .94, t) * (1 - ramp(3.05, land, t))
  // A single speed peak per pass, with zero acceleration at each end.
  function glide(t: number, start: number, stop: number) {
    const u = clamp((t - start) / (stop - start))
    return u*u*u * (10 + u*(6*u - 15))
  }
  function clearance(t: number) {
    return .267 * (1 - glide(t, .82, dock) + glide(t, withdraw, 3.04))
  }
  // Sample the same route for steering and placement. Hold the flower
  // fixed over the preview interval. Its actual motion is sensed separately.
  const perch = new T.Vector3(), ahead = new T.Vector3(), middle = new T.Vector3()
  const intent = { acceleration: new T.Vector3(), hover: new T.Vector3(), turnRate: 0, turnAcceleration: 0, anchor: 0 }
  function route(t: number, out: T.Vector3) {
    const f = travel(t), up = lift(t) * (1 - f), gap = f * clearance(t)
    out.copy(perch).lerp(intent.hover, f).addScaledVector(axis, -gap)
    out.y += .27 * up
    out.z += .19 * up
    // Turn above and short of the flowering side. Ease out along the
    // existing insertion curve so the bill and foot anchors stay exact.
    const room = axis.x * gap
    out.x -= .75 * room
    out.y += .68 * room
    return out
  }
  // Stop feeding at once. On an incomplete approach brake continuously
  // before reversing, never carrying into a new takeoff or a full insertion.
  function interrupt() {
    if (age < 0 || recalled) return
    recalled = true
    reversing = age < dock
    sinceAlarm = 0
    brakeTime = reversing ? Math.min(.15, 2*((age < rise ? rise : dock) - age)) : .15
  }
  // Integral of smoothstep. The tangent starts at +1 even if the new
  // target rate is negative. Steering samples the same eased clock.
  function integral(t: number) {
    if (t >= brakeTime) return t - .5*brakeTime
    const u = t / brakeTime
    return t*u*u*(1 - .5*u)
  }
  function project(dt: number) {
    if (!recalled) return age + dt
    const rate = reversing ? -1 - .42*air : 1 + .5*air
    return age + dt + (rate - 1)*(integral(sinceAlarm + dt) - integral(sinceAlarm))
  }
  function start() {
    if (age >= 0 || bird.busy || bird.singing) return false
    age = elapsed = contactTime = 0
    error = -1
    recalled = reversing = drank = false
    hop.hold = true
    bird.mind.excite(0.3)
    return true
  }
  function update(dt: number) {
    if (age < 0) return
    elapsed += dt
    if (recalled && !reversing) age = Math.max(age, withdraw)
    age = project(dt)
    if (recalled) sinceAlarm += dt
    if (!aloft && !reversing && age >= rise && age < land) {
      aloft = true
      bird.mind.emit('perch', { x: hop.x, push: 0.76, on: false, side: 0.2 })
    } else if (aloft && (age >= land || age < rise)) {
      aloft = false
      bird.mind.emit('perch', { x: hop.x, push: 0.69, on: true, side: -0.15 })
      hop.landed()
    }
    if (age >= end || (reversing && age <= 0)) {
      age = -1
      air = turn = reach = 0
      hop.hold = false
      rider.rotation.y = 0
      return
    }
    air = lift(age)
    home = ramp(2.96, 3.64)
    turn = swing(age)
    reach = ramp(1.4, dock) * (1 - ramp(withdraw, 2.52))
    // Aim down the flower's tube. During the final reach, the chest and
    // bill are already aligned in yaw, so the placement is a side profile.
    if (mouth) axis.subVectors(flower, mouth)
    if (!mouth || axis.lengthSq() < 1e-10) axis.set(0.94, -0.33, -0.18)
    axis.normalize()
    const heading = Math.atan2(axis.x, axis.z)
    pitch = Math.asin(axis.y) - billPitch
    lean = 0.405
    rider.rotation.y = turn * heading

    // Work backwards from the bill to the hips and feet. The whole bird
    // approaches the rim, inserts, then backs out along the same axis.
    // Even from the far right of the twig, turn in open space. Returning
    // directly to that foothold would push the bill back through the rim.
    local.copy(headToTip).applyAxisAngle(right, -pitch)
    intent.hover.copy(hipsToHead).applyAxisAngle(right, lean).add(rest.hips.worldPos)
      .add(local).applyAxisAngle(up, heading).negate().add(flower)
    perch.copy(bird.root.position).add(rider.position)
    route(age, base)
    const h = .09, preview = project(.115), from = project(.115-h), to = project(.115+h)
    route(from, intent.acceleration).add(route(to, ahead))
      .addScaledVector(route(preview, middle), -2).multiplyScalar(1 / (h*h))
    intent.turnRate = heading * (swing(to) - swing(from)) / (2*h)
    // Anticipate one stroke of yaw actuator lag, not the longer time it
    // takes to redirect the whole body. Differential thrust must reverse
    // while the bird is still turning in order to brake.
    const stroke = .032
    intent.turnAcceleration = heading * (swing(age) - 2*swing(project(stroke)) + swing(project(2*stroke))) / (stroke*stroke)
    intent.anchor = ramp(.55, .93) * (1 - ramp(3.07, 3.52))
    rider.position.copy(base).sub(local.copy(bird.root.position).applyQuaternion(rider.quaternion))
  }
  function pose(p: Pose) {
    if (age < 0) return
    const weight = ramp(0, 0.32) * (1 - ramp(3.57, end))
    const crouch = Math.sin(Math.PI * ramp(0.03, rise))
    const follow = ramp(0.09, rise) * (1 - ramp(land, end))
    const glance = (1 - turn) * (1 - home)
    p.bodyShift.multiplyScalar(1 - air)
    p.bodyShift.y -= 0.03 * crouch
    p.bodyPitch = T.MathUtils.lerp(p.bodyPitch + 0.12 * crouch, lean, air)
    p.bodyRoll = T.MathUtils.lerp(p.bodyRoll, -0.075 * (1 - turn), air)
    p.bodyYaw = T.MathUtils.lerp(p.bodyYaw, 0.28 * glance, follow)
    p.chestPitch *= 1 - air
    p.tailPitch += air * 0.13
    p.tailFan += air * .51
    p.fluff -= air * 0.073
    p.grip = 1 - ramp(0.28, 0.415) * (1 - ramp(3.593, 3.745))
    // Glance first, then let the shoulders catch up. Release the perched
    // head lock as the trunk pitches so the neck travels with the breast.
    const look = T.MathUtils.clamp(p.headYaw + 0.18, 0.66, 0.84)
    p.headYaw = T.MathUtils.lerp(p.headYaw, look * glance - 0.13 * Math.sin(Math.PI * home), weight)
    p.headPitch = T.MathUtils.lerp(p.headPitch, T.MathUtils.lerp(-0.13 - 0.15 * home, pitch, turn), weight)
    p.headStabil *= 1 - weight
    p.headRoll *= 1 - weight
    p.headShift.multiplyScalar(1 - weight)
    // One shared phase for bill and tongue, not a calibrated species rate.
    const lick = (elapsed - dock) * Math.PI * 22
    const feeding = reach * smooth((age - 1.48) / 0.12)
    p.jaw = feeding * (0.045 + 0.027 * Math.sin(lick + 1.1))
    p.tongueOut = feeding * (0.36 + 0.29 * Math.sin(lick))
    p.carryAt = 1
    if (reach > 0) {
      p.reachTarget.copy(flower)
      bird.root.worldToLocal(p.reachTarget)
      // The route finishes the insertion along this same line. The IK
      // holds the tip and bill axis as the pelvis moves under the head.
      p.reachDir.copy(headToTip).applyAxisAngle(right, -pitch).normalize()
      p.reachPin = 1
      p.reachRoll = 0
      p.reachWeight = reach
    }
  }
  // Only sustained contact transfers nectar. One visit counts once, even
  // if cut short after the first mouthful. The flower owns the reservoir.
  function touch(dt: number, drain: (amount: number) => number) {
    if (recalled || age < dock || age > withdraw) return 0
    error = bird.billTip(tip).distanceTo(flower)
    if (error > 0.012) {
      contactTime = 0
      return 0
    }
    // A step crossing either boundary must not credit the whole interval.
    contactTime += Math.min(dt, age - dock)
    if (contactTime <= 0.16) return 0
    const taken = drain(Math.min(dt, contactTime - 0.16) * 1.4)
    if (taken > 0 && !drank) {
      drank = true
      sips++
    }
    return taken
  }
  return {
    intent,
    start,
    interrupt,
    get retreating() { return recalled && age >= 0 },
    update,
    pose,
    touch,
    get active() {
      return age >= 0
    },
    // Rewinding the approach closes the envelope, never the beat clock.
    get insertion() { return reach },
    get launching() { return !recalled && age >= rise && age < .43 },
    // Blend back to geometric placement before contact or toe closure.
    get freedom() {
      return ramp(rise, .43) * (1 - ramp(3.45, land)) *
        (1 - ramp(1.15, 1.4) * (1 - ramp(2.52, 2.76)))
    },
    get wingLead() { return Math.min(0, age - rise) },
    get wingLanding() { return Math.max(0, age - land) },
    get tuck() {
      return air
    },
    get framing() {
      return age < 0 ? 0 : ramp(0, 0.86) * (1 - ramp(3.05, end))
    },
    get sipping() {
      return !recalled && reach > 0.8
    },
    get sips() {
      return sips
    },
    get error() {
      return error
    },
  }
}
