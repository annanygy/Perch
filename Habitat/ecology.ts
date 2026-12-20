// Resource units are comparable to one sustained visit, not millilitres.
// A patch represents successive flowers on a shoot. No elapsed wall time or
// display-frame count is used to refill a reservoir.
import { clamp, smooth, type sky } from './cycle.ts'
import { flowerID } from './memory.ts'

export interface Air {
  sun: number
  dark: number
  cloud: number
  humidity: number
  mist: number
  wind: number
  gust: number
  activity: number
}
type Sky = ReturnType<typeof sky>

const profiles = [
  // capacity, full-sun secretion time, thermal lifetime, aspect, starting age, initial stock
  { id: flowerID, capacity: 1, seconds: 81, lifetime: 2480, aspect: 0, age: .32, stock: .86 },
  { id: 'spire', capacity: .83, seconds: 72, lifetime: 1960, aspect: 1, age: .74, stock: .61 },
  { id: 'spray', capacity: .69, seconds: 105, lifetime: 2770, aspect: -1, age: .14, stock: .33 },
]
export class FlowerPatch {
  readonly profile: typeof profiles[number]
  readonly id: string
  age: number
  charge: number
  openness = 0
  light = 0
  bird = 0
  insect = 0
  generated = 0
  lost = 0
  renewals = 0
  constructor(index: number, age?: number, stock?: number) {
    const p = this.profile = profiles[index]
    this.id = p.id
    this.age = age ?? p.age
    this.charge = Math.min(p.capacity, stock ?? p.stock)
  }
  get open() { return this.openness > .43 }
  drain(amount: number, by: 'bird' | 'insect') {
    if (!this.open || !Number.isFinite(amount) || amount <= 0) return 0
    const taken = Math.min(amount, this.charge)
    this.charge -= taken
    this[by] += taken
    return taken
  }
  advance(dt: number, air: Air, east: number) {
    const p = this.profile
    this.light = air.sun * clamp(1 - .47*air.cloud - .14*air.mist + .22*p.aspect*east)
    this.age += dt * (.16 + .84*this.light) / p.lifetime
    if (this.age >= 1) {
      this.age -= 1
      this.renewals++
      this.lost += this.charge
      this.charge = 0
    }
    const maturity = smooth((this.age - .035) / .14) * smooth((.985 - this.age) / .16)
    const bloom = maturity * (1-air.dark) * (.67 + .33*smooth(this.light*1.6))
    if (!dt) this.openness = bloom
    else this.openness += (bloom - this.openness) * (1 - Math.exp(-dt * (2.75 + .65*p.aspect)))
    // Withering flowers resorb residual nectar. Nothing is credited to a
    // consumer here. Keeping separate budgets makes long replays auditable.
    const loss = this.age > .825 ? Math.max(0, this.charge - p.capacity*maturity) : 0
    this.charge -= loss
    this.lost += loss
    const supply = dt * p.capacity / p.seconds * maturity * (1-air.dark) *
      (.31 + .69*this.light) * (.82 + .25*air.humidity) * (1 - .19*air.gust)
    const made = Math.min(Math.max(0, p.capacity*maturity - this.charge), supply)
    this.generated += made
    this.charge += made
  }
}

const step = .125
// A long front, a shorter wind field and intermittent gusts have independent
// response times. They are sampled on one clock for all scene consumers.
export class Ecology {
  readonly flowers: FlowerPatch[]
  readonly air: Air
  private readonly random: () => number
  private remainder = 0
  private front = 0
  private drift = 0
  private gustTime = 0
  private nextFront = 0
  private nextWind = 0
  private nextGust = 0
  private bearing = 0
  ticks = 0
  constructor(random: () => number, light: Sky, saved?: number[]) {
    this.random = random
    // Values on disk are normalized, including signed wind. Reject the
    // entire record on corruption, so no partial tube is ever reassigned.
    if (saved?.length !== 9 || !saved.every(n => Number.isFinite(n) && n >= 0 && n <= 1)) saved = undefined
    this.air = { cloud: saved?.[0] ?? .22, humidity: saved?.[1] ?? .73,
      wind: saved ? 2*saved[2]-1 : 0, sun: light.sun, dark: light.dark,
      gust: 0, mist: 0, activity: 0 }
    this.flowers = profiles.map((_,i) => new FlowerPatch(i, saved?.[3+2*i], saved?.[4+2*i]))
    this.nextGust = 6 + random()*17
    this.climate(0, light)
    for (const f of this.flowers) f.advance(0, this.air, Math.sin((12 - light.t)*Math.PI/12))
  }
  private climate(dt: number, s: Sky) {
    const a = this.air, r = this.random
    if ((this.nextFront -= dt) <= 0) {
      this.front = r()
      this.nextFront = 59 + 168*r()
    }
    if ((this.nextWind -= dt) <= 0) {
      this.drift = (r()*2 - 1) * (.28 + .31*this.front)
      this.nextWind = 8 + r()*32
    }
    if ((this.nextGust -= dt) <= 0) {
      this.bearing = (this.drift < 0 ? -1 : 1) * (.45 + r()*.55)
      this.gustTime = 0
      this.nextGust = 11 + 48*r()**2
    }
    this.gustTime += dt
    a.gust = Math.abs(this.bearing) * smooth(this.gustTime/1.25) * smooth((5-this.gustTime)/3.75)
    a.wind += (clamp(this.drift + Math.sign(this.bearing)*a.gust, -1, 1) - a.wind) * (1-Math.exp(-dt*2.4))
    a.cloud += (this.front-a.cloud) * (1-Math.exp(-dt/27))
    const moisture = .48 + .28*a.cloud + .17*(1-s.sun) + .12*s.mist + .06*s.amber
    a.humidity += (clamp(moisture)-a.humidity) * (1-Math.exp(-dt/48))
    a.mist = clamp(.5*s.mist + .24*s.amber + .46*smooth((a.humidity-.63)/.33) - .12*Math.abs(a.wind))
    const response = 1-Math.exp(-dt*1.5)
    a.sun += (s.sun-a.sun)*response
    a.dark += (s.dark-a.dark)*response
    // End the transition exactly. A tiny positive residual would otherwise
    // keep nominally nocturnal secretion and activity alive indefinitely.
    if (Math.abs(a.sun-s.sun) < .00001) a.sun = s.sun
    if (Math.abs(a.dark-s.dark) < .00001) a.dark = s.dark
    a.activity = (1-a.dark)*smooth(a.sun/.76)*(1-.54*a.cloud)*(1-.72*Math.abs(a.wind))*(1-.23*a.mist)
  }
  advance(dt: number, light: Sky) {
    if (!Number.isFinite(dt) || dt <= 0) return
    this.remainder += dt
    while (this.remainder + 1e-9 >= step) {
      this.remainder -= step
      this.ticks++
      this.climate(step, light)
      const east = Math.sin((12 - light.t)*Math.PI/12)
      for (const f of this.flowers) f.advance(step, this.air, east)
    }
  }
  snapshot() {
    const a = this.air
    return [a.cloud, a.humidity, (a.wind+1)/2, ...this.flowers.flatMap(f => [f.age, f.charge])]
  }
  explain() {
    return { ticks: this.ticks, air: {...this.air}, flowers: this.flowers.map(f => ({
      id: f.id, stock: f.charge, capacity: f.profile.capacity, openness: f.openness,
      age: f.age, light: f.light, bird: f.bird, insect: f.insect, made: f.generated,
      lost: f.lost, renewals: f.renewals,
    })) }
  }
}
