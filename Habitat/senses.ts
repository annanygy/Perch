import { clamp, type Life } from './cycle.ts'
import { type Experience, type Point } from './memory.ts'

export type Cue = 'pointer' | 'flower' | 'prey' | 'visitor' | 'branch' | 'ambient'
export interface Stimulus {
  kind: Cue
  id: string
  point: Point
  motion: number
  open?: boolean
  atFlower?: string // a landed visitor; never the hidden nectar inventory
  display?: number // visible opening
  near?: number
}
export interface View {
  eye: Point
  forward: Point
  // Conservative proxies for the trunk of the bird and the supporting twig.
  chest?: Point
  branch?: Point
  objects: readonly Stimulus[]
}
function behind(eye: Point, dx: number, dy: number, dz: number, d2: number, p: Point, radius: number) {
  const x = p.x - eye.x, y = p.y - eye.y, z = p.z - eye.z
  const u = (x*dx + y*dy + z*dz) / d2
  return u > 0 && u < 1 && (x-u*dx)**2 + (y-u*dy)**2 + (z-u*dz)**2 < radius**2
}

// Wide lateral coverage. A small rear blind zone and a falloff for
// peripheral detection. These are not calibrated retinal measurements.
export function visibility(view: View, s: Stimulus) {
  const { eye, forward: f, chest, branch } = view
  const x = s.point.x - eye.x, y = s.point.y - eye.y, z = s.point.z - eye.z
  const d2 = x*x + y*y + z*z
  const range = s.kind === 'flower' ? 2.8 : s.kind === 'prey' ? 1.65 : 2.1
  if (d2 < 1e-6 || d2 > range * range) return 0
  const d = Math.sqrt(d2), dot = (x*f.x + y*f.y + z*f.z) / d
  if (dot < -.94 || (chest && behind(eye,x,y,z,d2,chest,.18))) return 0
  if (branch && s.kind !== 'branch' && y < 0) {
    // Project onto a short horizontal cylinder surrounding the perch.
    const u = ((branch.y-eye.y)*y + (branch.z-eye.z)*z) / (y*y + z*z)
    if (u > 0 && u < 1 && Math.abs(eye.x + x*u - branch.x) < .75 &&
      (eye.y + y*u - branch.y)**2 + (eye.z + z*u - branch.z)**2 < .055**2) return 0
  }
  return (.48 + .52 * clamp((dot + .94) / 1.22)) * (1 - .58 * d / range)
}

export interface Percept extends Stimulus { salience: number; duration: number }
export class Senses {
  focus?: Percept
  flower?: Percept
  readonly flowers: Percept[] = []
  occupied?: string
  visitor?: Percept
  prey?: Percept
  private since = 0
  private exposure = new Map<string, { since: number; seen: number }>()
  clearPointer() {
    this.exposure.delete('cursor')
    this.exposure.delete('twig')
    if (this.focus?.kind === 'pointer' || this.focus?.kind === 'branch') this.focus = undefined
  }
  clear() {
    this.flowers.length = 0
    this.occupied = this.visitor = undefined
    this.exposure.clear()
    this.focus = this.flower = this.prey = undefined
  }
  scan(life: Life, memory: Experience, view: View, committed?: string) {
    const t = life.t
    let best: Percept | undefined, score = .33
    this.flower = this.prey = undefined
    this.flowers.length = 0
    this.occupied = this.visitor = undefined
    for (const [id, e] of this.exposure) if (t - e.seen > .33) this.exposure.delete(id)
    for (const s of view.objects) {
      const certainty = visibility(view, s)
      if (!certainty) continue
      const prior = this.exposure.get(s.id)
      if (!prior) {
        if (this.exposure.size < 16) this.exposure.set(s.id, { since: t, seen: t })
        continue
      }
      prior.seen = t
      const duration = t - prior.since
      if (duration < (s.kind === 'flower' ? .28 : .08)) continue
      if (s.kind === 'visitor' && s.atFlower) {
        this.occupied = s.atFlower
        const patch = memory.flowers.get(s.atFlower)
        if (patch) patch.competition = t
      }
      let interest = 0
      const movement = clamp(s.motion)
      switch (s.kind) {
        case 'pointer':
          if (life.alert < .25 && movement < .85) memory.safePass(t)
          interest = (.5 + (s.near ?? 0) + movement * .35) * memory.novelty *
            Math.exp(-duration / (1.6 + movement)) * (1 - .42 * life.fatigue)
          break
        case 'flower':
          memory.see(s.id, s.point, t)
          interest = s.open ? (.2 + life.hunger) * memory.value(s.id, t) * Math.exp(-duration / 2) : 0
          break
        case 'prey':
          interest = .39 + .65 * life.protein + .3 * life.hunger + .29 * movement
          break
        case 'branch':
        case 'visitor':
        case 'ambient':
          interest = (.4 + movement + life.stress * .36) * Math.exp(-duration / 1.15)
      }
      const p = { ...s, duration, salience: interest * certainty }
      // A new arrival can attract peripheral attention without replacing
      // the target being checked. An occluded target must still disappear.
      if (committed !== undefined && s.id !== committed && (s.kind === 'flower' || s.kind === 'prey')) continue
      if (s.kind === 'flower' && s.open) this.flowers.push(p)
      if (s.kind === 'flower' && s.open && (!this.flower || memory.value(s.id, t) > memory.value(this.flower.id, t)))
        this.flower = p
      if (s.kind === 'prey' && (!this.prey || p.salience > this.prey.salience)) this.prey = p
      if (s.kind === 'visitor' && s.atFlower) this.visitor = p
      const hold = this.focus?.id === s.id && t - this.since < .55
      const priority = p.salience + (hold ? .23 : 0)
      if (priority > score) { score = priority; best = p }
    }
    if (best?.id !== this.focus?.id) this.since = t
    this.focus = best
  }
}
