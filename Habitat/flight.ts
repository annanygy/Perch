import { Euler, MathUtils, Quaternion, Vector3 } from 'three'
import type { Pose } from '../ThirdParty/Feather/src/bird/pose'
import type { Balance } from './balance'
import { clamp } from './cycle.ts'
import { flightTable, hoverHz, harmonics, metresPerUnit } from './flightTable'

const g = 9.80665
const X = new Vector3(1,0,0), Y = new Vector3(0,1,0)
const { lerp } = MathUtils

// Invert the same computed load curve used for the forward step. At the
// limits the body receives only the load the available sweep can deliver.
export class StrokeControl {
  amplitude = 0
  centre = 0
  trim = 0
  load = 0

  solve(request: number, hz: number) {
    const scale = (hz / hoverHz) ** 2
    const normalized = request / scale
    let i = 1
    while (i < flightTable.length - 1 && normalized > flightTable[i][3]) i++
    const a = flightTable[i-1], b = flightTable[i]
    const f = clamp((normalized - a[3]) / (b[3] - a[3]))
    this.amplitude = lerp(a[0], b[0], f)
    this.centre = lerp(a[1], b[1], f)
    this.trim = lerp(a[2], b[2], f)
    this.load = lerp(a[3], b[3], f) * scale
    return this
  }
}

class WingStroke extends StrokeControl {
  plane = 0

  resolve(normal: number, forward: number, plane: number, hz: number) {
    this.solve(Math.hypot(normal, forward), hz)
    this.plane = plane + this.trim + Math.atan2(forward, normal)
  }
}

// The route is a moving target, not the simulated position. Work in
// inertial metres. An exact endpoint is required at the bill and perch.
export class Flight {
  readonly stroke = new StrokeControl().solve(1, hoverHz)
  readonly wings = { L: new WingStroke(), R: new WingStroke() }
  readonly force = new Vector3(0, 1, 0) // cycle mean, in body weights
  readonly correction = new Vector3() // scene units
  private readonly position = new Vector3()
  private readonly velocity = new Vector3()
  private readonly target = new Vector3()
  private readonly previous = new Vector3()
  private readonly demand = new Vector3()
  private readonly pursuit = new Vector3(0, 1, 0)
  private readonly local = new Vector3()
  private readonly torso = new Quaternion()
  private readonly rotation = new Euler()
  private tracking = false
  private arriving = false
  private pitch = 0
  private roll = 0
  private pitchRate = 0
  private rollRate = 0
  plane = 0
  bank = 0
  hz = hoverHz

  // The first two harmonics of the modelled support. Integrating
  // acceleration twice divides each component by -(k*omega)^2. Suppress
  // unresolved harmonics before Nyquist, even with simulation substeps.
  heave(phase: number, frameSeconds: number) {
    let height = 0
    for (let k=1; k<=harmonics.length; k++) {
      const frequency = k * this.hz
      const pass = clamp((.48 - frequency*frameSeconds) / .15)
      if (!pass) break
      const [c,s] = harmonics[k-1]
      height -= pass * (c*Math.cos(k*phase) + s*Math.sin(k*phase)) / (2*Math.PI*frequency)**2
    }
    return height * this.force.y * g / metresPerUnit
  }

  reset() {
    this.tracking = this.arriving = false
    this.pitch = this.roll = this.pitchRate = this.rollRate = 0
    this.correction.set(0, 0, 0)
    this.force.set(0, 1, 0)
    this.pursuit.copy(this.force)
    this.velocity.set(0, 0, 0)
    this.hz = hoverHz
  }

  // The LUT describes a symmetric pair. Each wing contributes half its
  // equivalent pair force. Move load across the pair for roll and send
  // equal, opposite in-plane forces for yaw, leaving the vector sum intact.
  private distribute(roll: number, yaw: number) {
    const scale = (this.hz / hoverHz) ** 2
    const lo = flightTable[0][3] * scale, hi = flightTable[flightTable.length-1][3] * scale
    const { load, trim } = this.stroke
    const room = Math.max(0, Math.min(load - lo, hi - load))
    const delta = MathUtils.clamp(roll, -room, room)
    const limit = Math.sqrt(Math.max(0, hi*hi - (load + Math.abs(delta))**2))
    const twist = MathUtils.clamp(yaw, -limit, limit)
    this.wings.L.resolve(load + delta, -twist, this.plane - trim, this.hz)
    this.wings.R.resolve(load - delta, twist, this.plane - trim, this.hz)
  }

  // freedom fades to zero before IK takes over. On re-entry from outside
  // the view initialise from the inbound tangent, never the off-screen gap.
  follow(target: Vector3, dt: number, freedom: number, push: Vector3 | null, nectar: boolean,
    hz: number, pose: Pose, heading: number, balance?: Balance) {
    if (dt <= 0) return
    this.target.copy(target).multiplyScalar(metresPerUnit)
    // The escape layer emits takeoff at the END of the crouch step.
    // Its tangent is an initial velocity in m/s, with no elapsed airtime yet.
    const atRelease = !this.tracking && !nectar && push !== null
    if (!this.tracking || freedom <= 0) {
      this.reset()
      this.tracking = freedom > 0
      this.arriving = this.tracking && !push
      this.position.copy(this.target)
      // Initial push from the feet, separate from aerodynamic force.
      if (this.tracking && push) this.velocity.copy(push)
    } else {
      const v = this.local.subVectors(this.target, this.previous).multiplyScalar(1/dt)
      if (this.arriving) {
        this.velocity.copy(v)
        this.arriving = false
      }
      // Damped pursuit with one stroke of actuator lag. Evaluate the error
      // at the previous instant so constant-speed segments have no lead.
      const omega = nectar ? 20 : 24
      const a = this.demand.subVectors(this.previous, this.position).multiplyScalar(omega*omega)
        .addScaledVector(v.sub(this.velocity), 1.75*omega)
      a.multiplyScalar(freedom / g)
      a.y = Math.max(.52, 1 + a.y)
      a.x = MathUtils.clamp(a.x, -.68, .68)
      a.z = MathUtils.clamp(a.z, -.68, .68)
      this.pursuit.lerp(a, 1 - Math.exp(-dt * 47))
    }
    this.force.copy(this.pursuit)
    if (balance && !this.arriving) this.force.add(balance.thrust)
    this.previous.copy(this.target)
    const demand = this.force.length()
    // Escape acceleration can exceed what 30 Hz can support at full sweep.
    this.hz = nectar ? hz : hoverHz + 6 * clamp((demand - 1.12) / .64)
    const { load, trim } = this.stroke.solve(demand, this.hz)
    this.force.setLength(load)
    if (this.tracking && !atRelease) {
      const a = this.local.copy(this.force)
      a.y -= 1
      this.position.addScaledVector(this.velocity, dt).addScaledVector(a, .5*g*dt*dt)
      this.velocity.addScaledVector(a, g*dt)
      this.correction.subVectors(this.position, this.target).multiplyScalar(1/metresPerUnit)
      // Keep recovery from a sudden interruption inside the approach corridor.
      this.correction.clampLength(0, nectar ? .085 : .19)
      this.position.copy(this.target).addScaledVector(this.correction, metresPerUnit)
      this.correction.multiplyScalar(freedom)
    }
    // About a COM 7 mm below the thrust line, radius of gyration 14 mm.
    // I = m*k². Stabilisation damps the torque response, not the route.
    const local = this.local.copy(this.force).applyAxisAngle(Y, -heading - pose.bodyYaw)
    const torque = .007 * g / (.014 ** 2)
    this.pitchRate += dt * (torque * local.z - 30*this.pitchRate - 324*this.pitch)
    this.rollRate += dt * (-torque * local.x - 30*this.rollRate - 324*this.roll)
    this.pitch = MathUtils.clamp(this.pitch + this.pitchRate*dt, -.20, .20)
    this.roll = MathUtils.clamp(this.roll + this.rollRate*dt, -.23, .23)
    const lateral = local.x
    pose.bodyPitch += freedom * this.pitch
    pose.bodyRoll += freedom * this.roll
    // Resolve commanded world force in the final chest frame, including
    // roll and pitch. In this basis sweep plane = Rz(bank) Rx(plane).
    this.torso.setFromEuler(this.rotation.set(pose.bodyPitch, 0, pose.bodyRoll, 'YXZ')).invert()
    local.applyQuaternion(this.torso).applyAxisAngle(X, -pose.chestPitch)
    this.bank = Math.atan2(-local.x, local.y)
    this.plane = Math.atan2(local.z, Math.hypot(local.x, local.y)) + trim
    const rollMoment = (balance?.rollMoment ?? 0) - .19 * lateral + .045 * this.rollRate
    this.distribute(MathUtils.clamp(rollMoment, -.135, .135), balance?.yawMoment ?? 0)
  }
}
