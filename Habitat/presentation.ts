// Based on the original Feather palette transition, camera turn and demo (MIT).
import * as T from 'three'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import { PALETTES, paletteMatrices } from '../ThirdParty/Feather/src/bird/palettes.ts'
import { clamp, smooth } from './cycle.ts'

export function plumage(bird: BirdHandle) {
  const live = bird.plumage.uPal.value
  const from = live.map(m => m.clone())
  let to = paletteMatrices(PALETTES[0])
  let progress = 1
  return {
    select(index: number, instant: boolean) {
      to = paletteMatrices(PALETTES[index] ?? PALETTES[0])
      live.forEach((m, i) => from[i].copy(m))
      progress = 0
      if (!instant) bird.ruffle('throat', 0.25)
      if (instant) this.update(1)
    },
    update(dt: number) {
      if (progress === 1) return
      progress = Math.min(1, progress + dt / 0.55)
      const k = smooth(progress)
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 9; j++)
          live[i].elements[j] = T.MathUtils.lerp(from[i].elements[j], to[i].elements[j], k)
      }
    },
  }
}

// Front and rear are saved preferences. Free azimuth, tilt and zoom belong
// to the observation window only. The resting front projection stays unchanged.
export class Orbit {
  angle = 0
  tilt = 0
  zoom = 1
  private from = 0
  private to = 0
  private phase = 1
  get turning() { return this.phase < 1 }
  face(rear: boolean, instant: boolean) {
    this.from = this.angle
    const target = rear ? -Math.PI : 0
    this.to = (this.angle === 0 || this.angle === -Math.PI) ? target :
      target + Math.round((this.angle - target) / (2 * Math.PI)) * 2 * Math.PI
    this.phase = instant ? 1 : 0
    this.tilt = 0
    this.zoom = 1
    if (instant) this.angle = target
  }
  drag(x: number, y: number, zoom: number) {
    if (x || y) {
      this.phase = 1
      this.angle -= x * Math.PI * 1.45
      this.tilt = clamp(this.tilt + y * 2.7, -0.93, 1.06)
    }
    this.zoom = clamp(this.zoom * Math.exp(zoom), 0.64, 3.4)
  }
  update(dt: number) {
    if (!this.turning) return
    this.phase = Math.min(1, this.phase + dt / 1.6)
    this.angle = T.MathUtils.lerp(this.from, this.to, T.MathUtils.smootherstep(this.phase, 0, 1))
    if (!this.turning) this.angle %= 2 * Math.PI
  }
}

// One pass, timed in simulation seconds. Busy actions have a four-second grace period.
export function demonstration(bird: BirdHandle, front: T.Vector3, scene: {
  home: number
  gnat: (p: T.Vector3) => void
  flyBy: () => void
  seed: (p: T.Vector3) => void
}) {
  const point = new T.Vector3()
  const cues: [number, () => void | boolean][] = [
    [0.4, () => bird.ruffle('shake')],
    [3, () => {
      if (bird.busy) return false
      bird.headPosition(point).addScaledVector(front, 0.24)
      point.y -= 0.06
      scene.gnat(point)
    }],
    [10.5, () => bird.sing(2.2)],
    [13.5, () => bird.lick(0.65, 3)],
    [15, () => bird.hopBy(bird.root.position.x > scene.home ? -0.26 : 0.26)],
    [17.5, () => bird.sing(1.6)],
    [20, scene.flyBy],
    [22.5, () => Math.abs(bird.root.position.x - scene.home) < 0.01 || bird.hopTo(scene.home)],
    [24.5, () => {
      if (bird.busy) return false
      bird.root.getWorldPosition(point).addScaledVector(front, 0.6)
      point.y += 1.02
      scene.seed(point)
    }],
    [30, () => !bird.busy && (bird.ruffle('puff', 0.6), true)],
    [32, () => bird.sing(1.4)],
  ]
  let elapsed = -1, next = 0
  return {
    get active() { return elapsed >= 0 },
    get seconds() { return Math.floor(elapsed) },
    get step() { return next },
    toggle() {
      elapsed = elapsed < 0 ? 0 : -1
      next = 0
    },
    update(dt: number) {
      if (elapsed < 0) return
      elapsed += dt
      while (next < cues.length && elapsed >= cues[next][0]) {
        const [at, run] = cues[next]
        if (run() === false && elapsed - at < 4) break
        next++
      }
      if (elapsed >= 35) elapsed = -1
    },
  }
}
