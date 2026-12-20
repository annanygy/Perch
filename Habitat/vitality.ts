import { Quaternion } from 'three'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import type { Layer } from '../ThirdParty/Feather/src/bird/motion/mind'
import { clamp, smooth, type Life } from './cycle.ts'

const tau = Math.PI * 2
const follow = (x: number, target: number, rate: number, dt: number) =>
  x + (target - x) * (1 - Math.exp(-rate * dt))

// An animation envelope, not measured ventilation. One oscillator drives
// the sternum and its followers. Variations use a private deterministic
// stream so breathing cannot change decisions, blinks or the demo.
export class Respiration {
  private phase = 0
  private seed = 73241
  private variation = 0
  private rate = 2.25
  private depth = .4
  private effort = 0
  private landing = 0
  private lag = 0
  chest = 0
  flank = 0
  balance = 0

  land(strength: number) {
    this.landing = clamp(strength)
    this.effort = Math.max(this.effort, this.landing * .74)
  }

  step(dt: number, sleep: number, alert: number, still: boolean, flying: boolean, subtle: boolean) {
    this.effort = follow(this.effort, flying ? 1 : 0, flying ? 3 : .42, dt)
    const drive = clamp(alert * .78 + this.effort)
    const awake = 1 - sleep
    this.rate = follow(this.rate, (1.02 + awake * (1 + 1.83 * drive)) * (1 + this.variation * .12), 4, dt)
    this.phase += dt * this.rate
    if (this.phase >= 1) {
      this.phase %= 1
      this.seed = (Math.imul(this.seed,1664525) + 1013904223) >>> 0
      this.variation = this.seed / 2147483648 - 1
    }
    const visible = (subtle ? .58 : 1) * (still ? .3 : 1) * (flying ? .45 : 1)
    const amplitude = (.19 + awake * (.19 + .23 * drive)) * (1 + this.variation * .18)
    this.depth = follow(this.depth, amplitude * visible, still ? 20 : 6, dt)
    const a = this.phase * tau
    this.chest = this.depth * Math.sin(a + .28 * Math.sin(a))
    this.flank = follow(this.flank, this.chest, 26, dt)
    this.lag = follow(this.lag, this.flank, 21, dt)
    this.landing *= Math.exp(-dt * 8)
    this.balance = .009 * this.lag - this.landing * (subtle ? .007 : .019)
  }
}

export function fitVitality(bird: BirdHandle, life: Life, subtle: () => boolean) {
  const breath = new Respiration()
  let flying = false
  bird.mind.on('perch', e => {
    flying = !e.on
    if (e.on) breath.land(e.push)
  })
  const layer: Layer = {
    name: 'breath',
    update(m, p) {
      breath.step(m.dt, life.drowsy, Math.max(life.alert, m.arousal), m.freeze > 0, flying, subtle())
      p.breath += breath.chest
      p.addLift(.42, .2, breath.flank * .018)
      p.bodyShift.y += breath.flank * .0012
      p.tailPitch += breath.balance
      p.wing.L.lift += breath.flank * .004
      p.wing.R.lift += breath.flank * .004
    },
  }
  const i = bird.layers.findIndex(l => l.name === layer.name)
  if (i === -1) throw Error('Missing breathing layer')
  bird.layers[i] = layer

  // In head coordinates, keep a small fraction of the previous sight line
  // through a slow disturbance. Yield to a deliberate fast head saccade.
  // Only rotate the eyeball. Lids, membrane and bill stay in the skull.
  const prev = new Quaternion(), now = new Quaternion(), correction = new Quaternion()
  const identity = new Quaternion(), eyes = Object.values(bird.rig.eyes)
  let ready = false
  return function stabilize(dt: number) {
    bird.rig.bones.head.getWorldQuaternion(now)
    if (!ready || dt <= 0) prev.copy(now)
    ready = true
    const angle = now.angleTo(prev)
    const gain = .39 * (1 - life.drowsy) * (1 - smooth((angle / Math.max(dt,.001) - 2) / 6))
    correction.copy(now).invert().multiply(prev)
    correction.slerp(identity, 1 - Math.min(gain, .056 / Math.max(angle, .0001)))
    for (const { eye } of eyes) {
      eye.quaternion.copy(correction).multiply(bird.rig.rest[eye.name].quat)
    }
    prev.slerp(now, 1 - Math.exp(-dt * 18))
  }
}
