import { clamp } from './cycle.ts'
import type { Ecology, FlowerPatch } from './ecology.ts'

// One transient visitor to the patch. Its observation clock and time at
// the flower are in scene seconds, shared with the headless simulation.
export class Pollinator {
  private readonly world: Ecology
  private readonly random: () => number
  private readonly expected: number[]
  private wait = 0
  private exposure = 0
  private due = 0
  private index = -1
  private intake = 0
  private duration = 0
  private phase: 'absent' | 'approach' | 'feed' | 'depart' = 'absent'
  age = 0
  visits = 0
  landings = 0
  taken = 0
  course = 0
  constructor(world: Ecology, random: () => number) {
    this.world = world
    this.random = random
    this.expected = world.flowers.map(() => .65)
    this.rest(true)
  }
  get visible() { return this.phase !== 'absent' }
  get perched() { return this.phase === 'feed' }
  get departing() { return this.phase === 'depart' }
  get progress() { return this.duration > 0 ? clamp(this.age / this.duration) : 0 }
  get targetID(): string { return this.world.flowers[this.index]?.id ?? '' }

  private rest(initial: boolean) {
    this.phase = 'absent'
    this.index = -1
    this.age = this.duration = this.exposure = 0
    this.wait = initial ? 10 : 25 + this.random() * 18
    this.due = -(initial ? 17 : 39) * Math.log(Math.max(1e-6, 1 - this.random()))
  }

  // The butterfly can see corollas and remember the yield of past visits.
  // It cannot see through petals to tell whether the bird just emptied one.
  private attraction(f: FlowerPatch, i: number) {
    return f.open ? f.openness * (.28 + .72 * this.expected[i]) : 0
  }
  visit() {
    if (this.visible || this.world.air.dark > .32) return false
    let score = 0
    for (const [i, f] of this.world.flowers.entries()) {
      const weight = this.attraction(f, i)
      if (!weight) continue
      score += weight
      if (this.random() * score < weight) this.index = i
    }
    if (this.index < 0) return false
    this.visits++
    this.phase = 'approach'
    this.age = this.intake = 0
    this.course = this.random() * 2 - 1
    this.duration = 2.9 + this.random() * 1.45 + Math.abs(this.world.air.wind) * .7
    return true
  }
  giveWay() {
    if (!this.visible || this.departing) return
    this.phase = 'depart'
    this.duration = 1.75 + this.random() * .8
    this.age = 0
  }
  step(dt: number, inhibited = false, danger = false) {
    if (dt <= 0) return
    const { flowers, air } = this.world
    if (!this.visible) {
      if (danger || inhibited || air.dark > .32 || air.activity <= .02) return
      this.wait -= dt
      if (this.wait > 0) return
      let display = 0
      for (let i = 0; i < flowers.length; i++) display += this.attraction(flowers[i], i)
      if (!display) return
      this.exposure += dt * air.activity * (1 - .65 * air.gust) * Math.min(1.3, display)
      if (this.exposure >= this.due) this.visit()
      return
    }
    const flower = flowers[this.index]
    if (danger || !flower.open || air.dark > .5 || air.gust > .94) this.giveWay()
    this.age += dt
    if (this.departing) {
      if (this.age >= this.duration) this.rest(false)
      return
    }
    if (!this.perched) {
      if (this.age < this.duration) return
      this.landings++
      this.phase = 'feed'
      this.age -= this.duration
      this.duration = 2.4 + this.random() * 3.8
    }
    // Credit only time spent settled, including fractional steps at each end.
    const contact = Math.min(this.age, this.duration) - Math.max(0, this.age - dt)
    if (contact <= 0) return
    const requested = .062 * contact
    const amount = flower.drain(requested, 'insect')
    this.taken += amount
    this.intake += amount
    if (amount < requested * .98 || this.age >= this.duration) {
      this.expected[this.index] += .5 * (clamp(this.intake / .23) - this.expected[this.index])
      this.giveWay()
      this.duration += 1
    }
  }
}
