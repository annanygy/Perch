// Wild insects cross a small patch of habitat. Its occupancy is bounded
// independently of how many visitors the desktop has had since launch.
import { Vector3, type Scene } from 'three'
import type { Food } from '../ThirdParty/Feather/src/bird/types'
import type { createInsects } from '../ThirdParty/Feather/src/insects'
import type { Air } from './ecology.ts'
import { clamp } from './cycle.ts'

type Random = () => number
type Flower = { mouth: Vector3; open: boolean }

// Arrivals accumulate in favourable *visible* time. No catch-up burst when
// the window returns, the wind drops, or a crowded patch empties.
export class Emergence {
  private remaining: number
  private readonly random: Random
  constructor(random: Random) {
    this.random = random
    this.remaining = 8 + 5 * random()
  }
  step(dt: number, air: Air, count: number, gentle = false) {
    if (air.dark >= .55 || count >= (gentle ? 1 : 2)) return false
    const rate = air.activity * (1 - .44 * air.gust) * (gentle ? .45 : 1)
    this.remaining -= dt * rate
    if (this.remaining > 0) return false
    this.remaining += 5 + 44 * this.random() ** 1.45
    return true
  }
}

// Fields exposed by the checked insects.ts adapter. Steering operates on the
// same objects that reach IK sees, including temporarily uncatchable gnats.
type Gnat = Food & {
  goal: Vector3; home: Vector3; state: 'fly' | 'leave' | 'carried' | 'gone'
  age: number; life: number; tame: boolean; dartAt: number; dodgedUntil: number
  evasion: number; patch?: Flower; lastDodge?: number
}
type Actors = ReturnType<typeof createInsects>
type Flock = Omit<Actors, 'spawn'> & {
  spawn(at?: Vector3, tame?: boolean): number
  scatter(id: number): void
  swarm: Gnat[]
}

export function createGnats(factory: (scene: Scene, center: () => Vector3, random: Random) => Actors,
    scene: Scene, center: () => Vector3, random: Random) {
  const { swarm, ...actors } = factory(scene, center, random) as Flock
  const arrivals = new Emergence(random)
  const away = new Vector3()
  let admitted = 0, floralDarts = 0, escapes = 0, peak = 0

  // The open pocket in front of the twig competes with the margins of
  // nearby flowers. A closed corolla loses its pull at the next step.
  function dart(g: Gnat, flowers: readonly Flower[], air: Air) {
    let weight = .72
    g.patch = undefined
    for (const f of flowers) {
      if (!f.open) continue
      const pull = (.15 + .18 * air.humidity) / (.65 + g.position.distanceToSquared(f.mouth))
      weight += pull
      if (random() * weight < pull) g.patch = f
    }
    if (g.patch) {
      floralDarts++
      g.goal.copy(g.patch.mouth)
      g.goal.x += .15 * air.wind + (random() - .5) * .32
      g.goal.y += .09 + random() * .18
      g.goal.z += .09 + random() * .17
    } else {
      g.goal.copy(g.home)
      g.goal.x += (random() - .5) * .36
      g.goal.y += (random() - .5) * .2 + .14 * (air.sun - .65)
      g.goal.z += (random() - .5) * .28
    }
    g.dartAt = g.age + .75 + random() * 1.9
  }

  function update(dt: number, t: number, billTip: (out: Vector3) => Vector3,
      air: Air, flowers: readonly Flower[], head: Vector3, flying: boolean, gentle: boolean) {
    if (!flying && arrivals.step(dt, air, swarm.length, gentle) && actors.spawn() >= 0) admitted++
    peak = Math.max(peak, swarm.length)
    for (const g of swarm) {
      if (g.tame || g.state !== 'fly') continue
      if (air.dark >= .55) g.life = g.age
      if (g.age >= g.life) continue
      g.evasion = clamp(.52 + .23 * air.sun - .2 * air.gust)
      const d2 = head.distanceToSquared(g.position)
      if (g.age > g.dodgedUntil && d2 < (flying ? .76 ** 2 : .27 ** 2)) {
        // The wake is local. A perched bird has a smaller exclusion zone
        // around its head, deliberately clear of the bill's reachable arc.
        away.subVectors(g.position, head).normalize()
        g.velocity.addScaledVector(away, 1.7)
        g.goal.copy(g.position).addScaledVector(away, .47)
        g.dartAt = g.age + .64
        g.dodgedUntil = g.age + 1.25
      }
      if (g.age > g.dodgedUntil && (g.age >= g.dartAt || (g.patch && !g.patch.open)))
        dart(g, flowers, air)
      g.velocity.x += dt * air.wind * (.82 + 1.9 * air.gust)
      for (const other of swarm) {
        if (other === g || other.state !== 'fly') continue
        const d = away.subVectors(g.position, other.position).length()
        if (d < .16) g.velocity.addScaledVector(away.normalize(), dt * 6 * (1 - d / .16))
      }
    }
    actors.update(dt, t, billTip)
    for (const g of swarm) if (g.dodgedUntil > (g.lastDodge ?? 0)) {
      g.lastDodge = g.dodgedUntil
      escapes++
    }
  }

  return {
    ...actors, update,
    explain: () => ({ admitted, floralDarts, escapes, peak,
      current: swarm.map(g => ({ id: g.id, tame: g.tame, state: g.state,
        evading: g.dodgedUntil > g.age, position: g.position.toArray() })) }),
  }
}
