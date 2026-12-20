import { clamp } from './cycle.ts'

export type Point = { x: number; y: number; z: number }
export const defaults = [.35, .55, .35, .7, 95, 0]
export const flowerID = 'terminal'
export const sites = [-.23, 0, .23] // relative to GRIP_X
export function site(x: number) { return x < -.115 ? 0 : x > .115 ? 2 : 1 }

type Flower = {
  position: Point
  seen: number
  visited: number | null
  depleted: boolean
  empty: number
  yield: number
  refill: number
  competition: number
  avoidUntil: number
}
function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
}

// Only a bounded summary of this habitat crosses process boundaries.
// Encounters, coordinates, contact times and threats stay on the scene clock.
export class Experience {
  readonly flowers = new Map<string, Flower>()
  readonly affinity: number[]
  private risk = [0, 0, 0]
  private nectar = new Map<string, {reward: number; refill: number}>()
  habituation: number
  private familiar = 0
  private nextSafe = 0
  private lastSafe = -10
  constructor(values = defaults) {
    if (values.length !== 6 || !values.every((v, i) => Number.isFinite(v) &&
      (i === 4 ? v >= 50 && v <= 180 : v >= 0 && v <= 1))) values = defaults
    this.affinity = values.slice(0, 3)
    this.nectar.set(flowerID, { reward: values[3], refill: values[4] })
    this.nectar.set('spire', { reward: .7, refill: 95 })
    this.nectar.set('spray', { reward: .7, refill: 95 })
    this.habituation = values[5]
  }
  summary() {
    const home = this.nectar.get(flowerID)!
    return [...this.affinity, home.reward, home.refill, this.habituation]
  }
  // Two additional, fixed sites. Normalize the refill range for the local store.
  others(values?: number[]) {
    const result: number[] = []
    const valid = values?.length === 4 && values.every(n => Number.isFinite(n) && n >= 0 && n <= 1)
    for (const id of ['spire','spray']) {
      const v = this.nectar.get(id)!
      if (valid) {
        v.reward = values[result.length]
        v.refill = 50 + 130 * values[result.length+1]
      }
      result.push(v.reward,(v.refill-50)/130)
    }
    return result
  }
  explain() {
    return { affinity: [...this.affinity], risk: [...this.risk], habituation: this.habituation,
      familiar: this.familiar, flowers: Array.from(this.flowers, ([id, f]) => ({ id, ...f, position: {...f.position} })) }
  }
  tick(t: number, dt: number, restingAt: number | null) {
    for (const [id, f] of this.flowers) if (t - f.seen > 600) this.flowers.delete(id)
    for (let i = 0; i < sites.length; ++i) {
      this.risk[i] *= Math.exp(-dt / 85)
      this.affinity[i] += (defaults[i] - this.affinity[i]) * (1 - Math.exp(-dt / 1600))
      if (i === restingAt) this.affinity[i] += (1 - this.affinity[i]) * (1 - Math.exp(-dt / 240))
    }
    this.habituation *= Math.exp(-dt / 2400)
    this.familiar *= Math.exp(-dt / 28)
  }
  safety(i: number) { return this.affinity[i] - this.risk[i] }
  preferred() {
    let best = 1
    for (const i of [0, 2]) if (this.safety(i) > this.safety(best)) best = i
    return best
  }
  danger(i: number, t: number) {
    this.risk[i] = 1
    this.affinity[i] *= .67
    this.habituation *= .55
    this.familiar = 0
    this.nextSafe = t + 12
  }
  // Distinct passes, not input events or frames. Sustained motion fades
  // within a bout even before it is counted as another encounter.
  safePass(t: number) {
    const fresh = t - this.lastSafe > 1.4
    this.lastSafe = t
    if (!fresh || t < this.nextSafe) return
    this.nextSafe = t + 2
    this.familiar += .31 * (1 - this.familiar)
    this.habituation += .045 * (1 - this.habituation)
  }
  get novelty() { return (1 - .72 * this.familiar) * (1 - .58 * this.habituation) }
  see(id: string, p: Point, t: number) {
    const known = this.flowers.get(id)
    if (known && distance(known.position, p) < .32) {
      known.seen = t
      return known
    }
    if (!known && this.flowers.size >= 8) {
      let oldest = '', time = Infinity
      for (const [key, f] of this.flowers) if (f.seen < time) { oldest = key; time = f.seen }
      this.flowers.delete(oldest)
    }
    const home = !known ? this.nectar.get(id) : undefined
    const f: Flower = { position: {x:p.x, y:p.y, z:p.z}, seen: t, visited: null, depleted: false, empty: 0,
      yield: home?.reward ?? .7, refill: home?.refill ?? 95, competition: -1000, avoidUntil: 0 }
    this.flowers.set(id, f)
    return f
  }
  value(id: string, t: number) {
    const f = this.flowers.get(id)
    if (!f || t < f.avoidUntil) return 0
    const fill = f.visited === null ? 1 : clamp((t - f.visited) / f.refill)
    const rival = .38 * Math.exp(-Math.max(0, t-f.competition) / 32)
    return fill * (.53 + .47 * f.yield) * (1-rival)
  }
  // Confirmed contact only. A truncated visit is a lower bound on supply.
  visit(id: string, p: Point, t: number, amount: number, interrupted: boolean, capacity = 1) {
    const f = this.see(id, p, t)
    if (interrupted) {
      f.avoidUntil = t + 15 + 50 * clamp(amount)
      if (amount > 0) {
        f.visited = t
        f.depleted = false
      }
      return
    }
    if (f.depleted && f.visited !== null) {
      const interval = t - f.visited
      // A full tube gives an upper bound, never evidence for a slower refill.
      if (interval > 12 && interval < 240) {
        const fraction = clamp(amount / capacity)
        const estimate = clamp(interval / Math.max(.15, fraction), 50, 180)
        if (fraction < .94 || estimate < f.refill) f.refill += .28 * (estimate - f.refill)
      }
    }
    f.visited = t
    f.depleted = true
    f.empty = amount < .03 ? Math.min(4, f.empty + 1) : 0
    f.avoidUntil = t + (f.empty ? 48 * 2 ** (f.empty - 1) : amount < .15 ? 48 : 28)
    f.yield += .38 * (clamp(amount) - f.yield)
    const learned = this.nectar.get(id)
    if (learned) {
      learned.reward = f.yield
      learned.refill = f.refill
    }
  }
}
