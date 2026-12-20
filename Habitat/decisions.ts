import { clamp, type Life } from './cycle.ts'
import { Experience, site, sites, type Point } from './memory.ts'
import { Senses, type View } from './senses.ts'

export type Goal = 'rest' | 'nap' | 'inspect' | 'preen' | 'hop' | 'sip' | 'hunt' | 'sing' | 'fly' | 'puff' | 'stretch' | 'clean'
export interface Choice {
  goal: Goal
  score: number
  why: string
  target?: string
  x?: number
}
export interface Situation {
  view: View
  x: number // relative to the grip
  gentle: boolean
  twilight: boolean
  wind?: number
  dusk?: boolean
  busy: boolean
  canSee: boolean
}
type Event = { t: number; event: string; goal?: Goal; detail: string }
type Plan = { choice: Choice; ready: number; lost: number }

export class Decisions {
  readonly memory: Experience
  readonly senses = new Senses()
  private readonly life: Life
  private readonly random: () => number
  private log: Event[] = []
  private scores: Choice[] = []
  private due = 0
  private sampled = 0
  private reconsider = 5
  private lockedUntil = 0
  private prepare?: Plan
  private executing?: Choice
  private recent: Goal[] = []
  private cooldown: Partial<Record<Goal, number>> = {}
  private perchedSince = 0
  private seenPrey = ''
  private nextHunt = 0
  private missed = 0
  private needsClean = 0
  private revisit?: { goal: Goal; until: number }
  private resting = ''
  private shiftedAt = -10
  private branchSide = 0
  private last = 'settling'
  private decisions = 0
  private scans = 0
  constructor(life: Life, values?: number[]) {
    this.life = life
    this.random = life.random
    this.memory = new Experience(values)
  }
  get dueNow() { return this.life.t + 1e-7 >= this.due }
  get preparing() { return this.prepare?.choice }
  get active() { return this.executing?.goal }
  get looking() {
    const intent = this.preparing ?? this.executing
    if (intent?.goal === 'inspect' && intent.target) {
      if (this.senses.occupied === intent.target) return this.senses.visitor
      return this.senses.flowers.find(f => f.id === intent.target)
    }
    if (this.preparing?.goal === 'sip') return this.senses.flowers.find(f => f.id === intent?.target)
    if (this.preparing?.goal === 'hunt') return this.senses.prey
    if (this.life.t < this.lockedUntil && this.resting === 'quiet') return undefined
    return this.senses.focus
  }
  private record(event: string, detail: string, goal?: Goal) {
    this.last = detail
    if (this.log.length >= 24) this.log.shift()
    this.log.push({t: this.life.t, event, goal, detail})
  }
  explain() {
    const l = this.life, p = this.looking
    return {
      t: l.t, rhythm: l.state, hunger: l.hunger, protein: l.protein, fatigue: l.fatigue,
      upkeep: l.upkeep, curiosity: l.curiosity, trust: l.trust, stress: l.stress, alert: l.alert,
      drowsy: l.drowsy, attention: p && { kind: p.kind, id: p.id, salience: p.salience },
      goal: this.executing?.goal ?? this.preparing?.goal ?? (l.available ? this.resting || 'rest' : l.state),
      stage: this.executing ? 'execute' : this.prepare ? 'prepare' : 'wait',
      reason: this.last, reconsider: this.reconsider, decisions: this.decisions, scans: this.scans,
      candidates: this.scores.map(c => ({...c})), memory: this.memory.explain(),
      events: this.log.map(e => ({...e})),
    }
  }
  nearFoot(side: number) {
    const t = this.life.t
    if (this.life.available && t - this.shiftedAt > 8 && !this.executing && !this.prepare &&
        this.life.fatigue < .6 && this.memory.novelty > .45) {
      this.shiftedAt = t
      this.branchSide = side
      this.reconsider = Math.min(this.reconsider, t + .18)
    }
  }
  clearInput() {
    this.branchSide = 0
    this.senses.clearPointer()
  }
  interrupt(reason: 'night' | 'alarm' | 'request' | 'pause' | 'demo', x: number) {
    const l = this.life
    const interrupted = this.active ?? this.preparing?.goal
    if (reason === 'alarm') {
      this.memory.danger(site(x), l.t)
      if (interrupted === 'preen' || interrupted === 'sip')
        this.revisit = { goal: interrupted, until: l.t + 75 }
    }
    if (reason === 'night') {
      this.revisit = undefined
      this.needsClean = 0
    }
    if (reason === 'night' || reason === 'alarm') this.executing = undefined
    this.prepare = undefined
    this.clearInput()
    this.senses.clear()
    this.lockedUntil = l.t + (reason === 'alarm' ? 4 : 1)
    this.reconsider = l.t + (reason === 'alarm' ? 6 : 3)
    this.resting = reason === 'alarm' ? 'vigilance' : ''
    this.record('interrupt', reason, interrupted)
  }
  nectar(id: string, p: Point, amount: number, interrupted: boolean, contact: boolean, capacity = 1) {
    const t = this.life.t
    if (contact || interrupted) this.memory.visit(id, p, t, amount, interrupted, capacity)
    if (amount > 0) this.needsClean = t + 16
    this.record('flower', interrupted ? 'withdrawn' : !contact ? 'missed' : amount > 0 ? 'harvested' : 'empty', 'sip')
    this.cooldown.sip = t + (interrupted ? 12 : 18)
    this.reconsider = t + 1
  }
  swallowed() {
    this.needsClean = this.life.t + 13
    this.missed = 0
    this.reconsider = this.life.t + 1
    this.record('food', 'swallowed', 'hunt')
  }
  // Called when the executor has actually released the body. An interrupted
  // grooming session must not clear maintenance demand.
  finish(goal: Goal, success: boolean) {
    const l = this.life
    if (this.active === goal) this.executing = undefined
    if (['hop','fly','sip','stretch'].includes(goal)) this.perchedSince = l.t
    if (goal === 'hunt') {
      if (!success) this.missed = Math.min(4, this.missed + 1)
      this.nextHunt = l.t + (success ? 12 : 3 + this.missed * 2)
    }
    if (success) {
      if (goal === 'preen') l.upkeep *= .12
      if (goal === 'puff') l.upkeep *= .83
      if (goal === 'clean') this.needsClean = 0
      if (goal === 'fly' || goal === 'hop' || goal === 'inspect') l.curiosity *= .23
      if (this.revisit?.goal === goal) this.revisit = undefined
    }
    this.lockedUntil = l.t + (success ? 1 : 2)
    this.reconsider = this.lockedUntil + this.random() * (l.t - l.lastMeal < 6 ? 1 : 6)
    this.record(success ? 'complete' : 'failed', success ? 'released' : 'back-off', goal)
  }
  private rank(c: Situation) {
    const l = this.life, t = l.t, m = this.memory
    const safe = clamp(1 - l.alert - l.stress * .9)
    const tired = l.fatigue, hunger = l.hunger, fed = clamp(1 - (t - l.lastMeal) / 14)
    const local = site(c.x), best = m.preferred()
    const restless = clamp((t - this.perchedSince) / 105)
    const scores: Choice[] = []
    const add = (goal: Goal, drive: number, why: string, target?: string, x?: number) => {
      if (t < (this.cooldown[goal] ?? 0)) return
      const count = this.recent.filter(g => g === goal).length
      const repeat = goal === 'rest' ? 0 : count * .14 + (this.recent[0] === goal ? .19 : 0)
      const resume = this.revisit?.goal === goal && this.revisit.until > t ? .22 * safe : 0
      const score = drive - repeat + resume + (this.random() - .5) * .27
      scores.push({goal, score, why: resume ? 'resume-after-alarm' : why, target, x})
    }
    add('rest', .46 + .53*tired + .55*fed + .09*m.safety(local) + (c.gentle ? .13 : 0),
      fed > .2 ? 'digest' : tired > .4 ? 'recover' : 'quiet')
    add('inspect', .22 + .32*l.curiosity + .23*hunger + .55*l.stress + .05*this.missed,
      l.stress > .2 ? 'vigilance' : this.missed ? 'search-after-miss' : 'scan')
    if (l.quietTime > 55 && hunger < .53 && tired > .23 && safe > .83)
      add('nap', .38 + .95*tired + .32*fed, 'rest-after-effort')
    if (this.needsClean > t && safe > .65) add('clean', .73 + .47*fed, 'after-feeding')
    const wind = Math.abs(c.wind ?? 0)
    const rival = this.senses.occupied
    if (!c.gentle && l.quietTime > 4 && safe > .52 && hunger > .24) {
      for (const flower of this.senses.flowers) {
        if (rival === flower.id) continue
        const value = m.value(flower.id, t)
        if (value <= .39) continue
        const p = flower.point, eye = c.view.eye
        // Prefer known yields, but leave room for an occasional inspection
        // of a less familiar tube. An exposed uphill approach costs more.
        const reach = Math.hypot(p.x-eye.x, p.z-eye.z, p.y-eye.y)
        const exposed = clamp(p.y - .36)
        const effort = .042 * Math.max(0, reach - 1) + wind * (.09 + .25*exposed)
        const display = flower.display ?? 1
        const reward = (1.58*hunger + (c.twilight ? .17 : 0)) * value * (.76 + .24*display)
        add('sip', reward - .26*tired - effort,
          rival ? 'alternate-bloom' : 'energy-and-refill', flower.id)
      }
    }
    if (rival && safe > .75 && m.flowers.has(rival))
      add('inspect', .46 + .36*hunger + .15*m.value(rival,t), 'watch-feeding-patch', rival)
    const prey = this.senses.prey
    if (prey && t >= this.nextHunt && safe > .4 && prey.salience > .29 && l.protein + hunger > .32)
      add('hunt', .22 + .47*prey.salience + .47*l.protein + .15*hunger - .23*tired - .38*fed,
        'moving-prey', prey.id)
    if (safe > .74) {
      add('preen', .14 + .83*l.upkeep + .11*m.safety(local) - .12*hunger, 'feather-care')
      add('sing', .35 + .2*safe - .18*tired - .12*hunger, 'perch-call')
      add('puff', .32 + .35*l.upkeep, 'settle-feathers')
      add('stretch', .19 + .47*restless + .12*tired, 'after-stillness')
    }
    if (!c.gentle && !fed && tired < .65) {
      const away = m.safety(best) - m.safety(local)
      const seekCover = c.wind !== undefined && (wind > .52 || c.dusk || l.stress > .28)
      const step = best !== local ? best : local === 1 ? (this.random() < .5 ? 0 : 2) : 1
      if (this.branchSide && t - this.shiftedAt < .8 && Math.abs(c.x + this.branchSide * .17) < .44)
        add('hop', .68 + .23*m.novelty, 'movement-near-feet', undefined, c.x + this.branchSide*.17)
      else if (seekCover && c.x > -.6 && m.safety(0) >= 0)
        add('hop', .5 + .36*wind + (c.dusk ? .19 : 0), 'sheltered-twig', undefined, -.88)
      else if (rival && local !== 2 && m.safety(2) > .15 && wind < .4)
        add('hop', .51 + .26*hunger, 'overlook-flowers', undefined, .37)
      else add('hop', .22 + .35*l.curiosity + .55*away + .1*restless,
        away > .16 ? 'safer-perch' : 'explore-perch', undefined, sites[step])
      if (l.quietTime > 50 && t > 75 && safe > .82 && !seekCover)
        add('fly', .04 + .53*l.curiosity + .13*restless - .25*tired, 'explore')
    }
    this.decisions++
    this.scores = scores.sort((a,b) => b.score - a.score)
    return this.scores[0]
  }
  update(c: Situation, execute: (action: Choice) => boolean) {
    const l = this.life, t = l.t
    if (!this.dueNow) return
    this.due = t + (l.night ? 1 : .12)
    this.memory.tick(t, t - this.sampled, c.busy || !l.available || l.stress > .2 ? null : site(c.x))
    this.sampled = t
    if (l.available && c.canSee) {
      this.senses.scan(l, this.memory, c.view, this.preparing?.goal === 'inspect' ? undefined : this.preparing?.target)
      this.scans++
    } else this.senses.clear()
    if (c.busy || !l.available || this.executing) {
      if (this.prepare) this.record('cancel', 'occupied', this.preparing?.goal)
      this.prepare = undefined
      return
    }
    if (this.prepare) {
      const plan = this.prepare, a = plan.choice
      const lost = (a.goal === 'sip' && (this.senses.flower?.id !== a.target || this.senses.occupied === a.target)) ||
        (a.goal === 'hunt' && this.senses.prey?.id !== a.target)
      if (lost && ++plan.lost <= 2) return
      if (lost || (c.gentle && ['fly','hop','sip'].includes(a.goal))) {
        this.prepare = undefined
        this.cooldown[a.goal] = t + 4
        this.reconsider = t + 1
        this.record('cancel', lost ? 'target-lost' : 'reduced-motion', a.goal)
        return
      }
      plan.lost = 0
      if (t < plan.ready) return
      this.prepare = undefined
      if (!execute(a)) {
        this.cooldown[a.goal] = t + 8
        this.finish(a.goal, false)
        return
      }
      this.executing = a
      this.cooldown[a.goal] = t + ({ sing: 48, puff: 32, preen: 55, stretch: 58, fly: 130, hop: 21,
        clean: 10, inspect: 10, sip: 10, hunt: 3, rest: 0, nap: 0 })[a.goal]
      this.record('start', a.why, a.goal)
      return
    }
    if (t < this.lockedUntil || l.alert > .6) return
    const prey = this.senses.prey
    const opportunity = prey && this.seenPrey !== prey.id && t >= this.nextHunt
    if (t < this.reconsider && !opportunity) return
    if (prey) this.seenPrey = prey.id
    const a = this.rank(c)
    if (a.goal !== 'rest') this.recent = [a.goal, ...this.recent.slice(0, 3)]
    if (a.goal === 'rest' || a.goal === 'nap') {
      const duration = 6 + this.random() ** 2 * (c.gentle ? 36 : 24)
      this.lockedUntil = t + Math.min(5, duration / 2)
      this.reconsider = t + duration
      if (a.goal === 'nap') l.nap(duration)
      this.resting = a.why
      this.record('wait', a.why, a.goal)
    } else {
      this.resting = ''
      const delay = a.goal === 'hunt' ? .13 : a.goal === 'sip' ? .65 : .24
      this.prepare = { choice: a, ready: t + delay * (.8 + this.random() * .8), lost: 0 }
      this.record('prepare', a.why, a.goal)
    }
  }
}
