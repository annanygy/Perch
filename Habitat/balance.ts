import { Euler, Quaternion, Vector3 } from 'three'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import type { Pose } from '../ThirdParty/Feather/src/bird/pose'
import { clamp } from './cycle.ts'
import { metresPerUnit } from './flightTable'

const X = new Vector3(1,0,0), Y = new Vector3(0,1,0)

export interface Intent {
  acceleration: Vector3 // predicted route acceleration, scene units / s²
  hover: Vector3        // current station required by the moving flower
  turnRate: number
  turnAcceleration: number // planned angular acceleration, rad/s²
  anchor: number
}

// Postural control stays live while bill IK owns the endpoint. The moving
// station pulls on a damped mass. Residual displacement and velocity feed
// both the wing command and the slower pelvis and tail responses.
export class Balance {
  readonly thrust = new Vector3()
  rollMoment = 0
  yawMoment = 0
  private readonly station = new Vector3()
  private readonly velocity = new Vector3()
  private readonly error = new Vector3()
  private readonly correction = new Vector3()
  private readonly preview = new Vector3()
  private readonly local = new Vector3()
  private readonly pivot = new Vector3()
  private readonly orientation = new Quaternion()
  private readonly euler = new Euler()
  private readonly spine: Vector3
  private readonly neck: Vector3
  private anchor = 0
  private pitch = 0
  private chest = 0
  private roll = 0
  private tail = 0
  private rudder = 0

  constructor(bird: BirdHandle) {
    const { hips, chest, head } = bird.rig.rest
    this.spine = chest.worldPos.clone().sub(hips.worldPos)
    this.neck = head.worldPos.clone().sub(chest.worldPos)
  }

  reset() {
    this.pitch = this.chest = this.roll = this.tail = this.rudder = this.anchor = 0
    this.rollMoment = this.yawMoment = 0
    this.thrust.set(0,0,0)
    this.velocity.set(0,0,0)
  }

  private headOffset(p: Pose, out: Vector3) {
    this.orientation.setFromEuler(this.euler.set(p.bodyPitch, p.bodyYaw, p.bodyRoll, 'YXZ'))
    return out.copy(this.neck).applyAxisAngle(X, p.chestPitch).add(this.spine)
      .applyQuaternion(this.orientation)
  }

  steer(p: Pose, dt: number, heading: number, aim: Intent | null, escape: number) {
    const yaw = heading + p.bodyYaw
    const input = this.preview
    const e = this.error.set(0,0,0)
    const turn = clamp((aim?.turnRate ?? 0) / 3.5, -1, 1)
    if (aim) {
      if (!this.anchor) {
        this.station.copy(aim.hover)
        this.velocity.set(0,0,0)
      }
      this.anchor = aim.anchor
      if (this.anchor) this.headOffset(p, this.pivot)
      // Exact critically damped step for a stationary target over dt.
      const w = 13, decay = Math.exp(-w*dt)
      e.subVectors(aim.hover, this.station)
      this.correction.copy(this.velocity).addScaledVector(e, -w)
      this.velocity.addScaledVector(this.correction, -w*dt).multiplyScalar(decay)
      e.addScaledVector(this.correction, -dt).multiplyScalar(decay)
      this.station.subVectors(aim.hover, e)
      e.multiplyScalar(this.anchor).clampLength(0, .06)
      input.copy(aim.acceleration).multiplyScalar(metresPerUnit / 9.80665).clampLength(0, .14)
      // Feed some predicted force into pursuit. At contact the reaction
      // changes tilt and sweep without displacing the pinned bill.
      this.correction.copy(e).multiplyScalar(w*w)
        .addScaledVector(this.velocity, -2*w*this.anchor).multiplyScalar(metresPerUnit / 9.80665)
      e.applyAxisAngle(Y, -yaw)
    } else {
      this.anchor = 0
      input.set(.10 * escape, 0, 0)
      this.correction.set(0,0,0)
    }
    const actuator = 1 - Math.exp(-32*dt)
    this.thrust.lerp(this.correction.addScaledVector(input, .42).clampLength(0, .085), actuator)
    const a = this.local.copy(input).applyAxisAngle(Y, -yaw)
    const pitch = .145 * Math.tanh(23*a.z - 5*a.y + 10*e.z - 23*e.y)
    const roll = -.115 * Math.tanh(15*a.x + 23*e.x + .62*turn)
    const response = 1 - Math.exp(-16*dt)
    const pitchError = pitch - this.pitch, rollError = roll - this.roll
    this.pitch += response * pitchError
    this.roll += response * rollError
    p.bodyPitch += this.pitch
    p.bodyRoll += this.roll
    this.chest += actuator * (.36*pitchError - this.chest)
    p.chestPitch += this.chest
    // +X is the bird's left. To bank left, unload the left wing. To
    // yaw left, the right wing supplies the additional forward component.
    this.rollMoment += actuator * (.68*rollError + .37*this.roll - this.rollMoment)
    // Bounded torque cue plus a smaller rate term for rotational drag.
    const drive = aim ? .044*Math.tanh(aim.turnAcceleration / 4.5) + .012*turn - .10*rollError : -.31*rollError
    this.yawMoment += actuator * (drive - this.yawMoment)
    const trail = 1 - Math.exp(-10*dt)
    this.tail += trail * (-1.15*this.pitch - .48*pitchError - this.tail)
    this.rudder += trail * (-.78*this.roll + .09*turn - this.rudder)
    p.tailPitch += this.tail
    p.tailYaw += this.rudder
    p.tailRoll -= .6*this.roll
    p.tailFan += .64*Math.abs(this.tail) + .5*Math.abs(this.rudder)
  }

  stabilize(p: Pose) {
    if (!this.anchor) return
    // Swing the pelvis around the head rather than straining the neck.
    // Leave Feather's neck rotation and exact tip constraint to the IK.
    this.pivot.sub(this.headOffset(p, this.local))
    p.bodyShift.addScaledVector(this.pivot, this.anchor)
  }
}
