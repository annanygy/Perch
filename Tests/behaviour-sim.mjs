// Accelerated, headless controller checks. Life, Decisions, Senses and Experience
// are production code. The scene, contact windows and executor below are synthetic.
import { createHash } from 'node:crypto'
import { Life, sky } from '../Habitat/cycle.ts'
import { Decisions } from '../Habitat/decisions.ts'
import { flowerID, sites } from '../Habitat/memory.ts'

function random(seed) {
  return () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
const round = n => +n.toFixed(4)
const point = { x: .86, y: .63, z: .1 }
const duration = { preen: [4, 1], fly: [4.8, 2], inspect: [1.3, 2.6], puff: [1.58, 0], hop: [.52, .14],
  sing: [.9, 1.55], clean: [1.92, .47], stretch: [1.92, .47], sip: [4.05, 0], hunt: [1.45, 1] }

export function simulate({ scenario = 'day', seed = 345682, seconds = 3600, hz = 8, capture = .25 } = {}) {
  const l = new Life(.32, random(seed)), d = new Decisions(l)
  // Keep opportunities independent of changes to the bird's random stream.
  const weather = random(seed ^ 0x34acbc04), motion = random(seed ^ 0x8ba37f51)
  const hash = createHash('sha256'), starts = {}
  const dt = 1 / hz, gentle = scenario === 'gentle', resources = scenario !== 'empty', dry = scenario === 'dry'
  const flower = { kind: 'flower', id: flowerID, point, motion: 0, open: true }
  const visitor = { kind: 'visitor', id: 'visitor', point: { ...point, y: .78 }, motion: .9 }
  const pointer = { kind: 'pointer', id: 'pointer', point: { x: 0, y: .95, z: .8 }, motion: .25, near: .9 }
  const view = { eye: { x: 0, y: .9, z: 0 }, forward: { x: 0, y: 0, z: 1 }, objects: [] }
  const c = { view, x: 0, gentle, twilight: false, busy: false, canSee: true }
  let active, prey, nextBug = 10 + weather()*3, bugs = 0, charge = dry ? 0 : .86, nextThreat = 13
  let meals = 0, misses = 0, visits = 0, harvest = 0, alarms = 0, interrupted = 0
  let day = 0, idle = 0, quiet = 0, longest = 0, asleep = 0, night = 0, nap = 0
  let looks = 0, earlyLooks = 0, lateLooks = 0, peakEvents = 0, hunger = 0, protein = 0, fatigue = 0
  let actions = 0, repeats = 0, previous, run = 0, longestRun = 0
  function begin(a) {
    const goal = a.goal
    if (!l.available || active || !duration[goal]) throw Error('Unexpected start: ' + goal)
    if (goal === 'sip' && (!resources || !flower.open || a.target !== flowerID)) return false
    if (goal === 'hunt' && prey?.id !== a.target) return false
    const [base, extra] = duration[goal]
    const span = base + motion() * extra
    active = { goal, x: a.x, target: a.target, start: l.t, span, amount: 0 }
    starts[goal] = (starts[goal] ?? 0) + 1
    hash.update([l.t.toFixed(5), goal, a.target, a.x].join('/') + '\n')
    actions++
    if (previous === goal) { repeats++; run++ } else run = 1
    longestRun = Math.max(longestRun, run)
    previous = goal
    return true
  }
  function release(aborted) {
    const { goal, x, target, amount, contact } = active
    active = undefined
    let success = !aborted
    if (goal === 'sip') {
      d.nectar(flowerID, point, amount, aborted, !!contact)
      success = amount > 0 && !aborted
    } else if (goal === 'hunt' && !aborted) {
      success = prey?.id === target && motion() < capture
      if (success) {
        l.eat(false, .045)
        d.swallowed()
        meals++
        prey = undefined
      } else misses++
    } else if (goal === 'hop' && success) {
      c.x += Math.max(-.35, Math.min(.35, x - c.x))
    } else if (goal === 'fly' && success) {
      c.x = sites[d.memory.preferred()] + (motion() - .5) * .24
    }
    if (aborted) interrupted++
    else d.finish(goal, success)
  }
  function interrupt(reason) {
    d.interrupt(reason, c.x)
    if (active) release(true)
  }
  for (let i = 0; i < seconds * hz; i++) {
    const { dark, phase } = sky(scenario === 'cycle' ? 'auto' : 'day', (i / hz / 3600) % 24)
    const wasNight = l.night
    l.lighting(dark)
    if (!wasNight && l.night) interrupt('night')
    if (scenario === 'threats' && l.t >= nextThreat) {
      nextThreat += 11
      if (l.alarm(true)) { alarms++; interrupt('alarm') }
    }
    const flying = active?.goal === 'sip' || active?.goal === 'fly'
    l.step(dt, dark, !!active, flying, gentle)
    if (!dry) charge = Math.min(1, charge + dt * (1 - dark) / 98)
    if (resources && !dry && scenario !== 'flower' && l.t >= nextBug) {
      prey = { kind: 'prey', id: 'bug' + ++bugs, point: { x: c.x + .14, y: 1, z: .6 },
        motion: .8, until: l.t + 6 + weather()*8 }
      nextBug = l.t + 20 + weather()*20
    }
    if (prey && l.t >= prey.until) prey = undefined
    if (d.dueNow) {
      view.objects.length = 0
      view.eye.x = c.x
      flower.open = dark < .3
      if (resources) view.objects.push(flower)
      if (resources && l.t % 83 < 4) view.objects.push(visitor)
      if (prey) view.objects.push(prey)
      if (scenario === 'passes' && l.t % 4 < .9) view.objects.push(pointer)
      c.canSee = !flying && active?.goal !== 'preen' && active?.goal !== 'hunt' && active?.goal !== 'clean'
      c.busy = !!active
      c.twilight = phase === 'dawn' || phase === 'dusk'
      d.update(c, begin)
    }
    if (active) {
      const age = l.t - active.start
      if (active.goal === 'sip' && !active.drained) {
        // Integrate only the overlap with the synthetic sustained contact window.
        const overlap = Math.max(0, Math.min(age, 2.4) - Math.max(age - dt, 1.68))
        if (overlap > 0) {
          active.contact = true
          const amount = Math.min(charge, overlap * 1.4)
          if (!active.amount && amount > 0) visits++
          charge -= amount
          active.drained = charge <= .001
          if (active.drained) active.span = Math.min(active.span, age + 1.65)
          active.amount += amount
          harvest += amount
          l.eat(false, amount * .38, 'nectar')
        }
      }
      if (age >= active.span) release(false)
    }
    if (l.night) {
      quiet = 0
      night++
      if (l.state === 'sleep') asleep++
    } else {
      day++
      if (l.state === 'sleep') nap++
      hunger += l.hunger
      protein += l.protein
      fatigue += l.fatigue
      if (!active && !d.preparing) {
        idle++
        longest = Math.max(longest, ++quiet)
      } else quiet = 0
      if (d.looking?.kind === 'pointer') {
        looks++
        if (l.t <= 60) earlyLooks++
        if (l.t > seconds - 60) lateLooks++
      }
    }
    if (!(Math.min(l.hunger, l.protein, l.fatigue, l.upkeep, l.stress, l.alert, l.drowsy, l.trust, l.curiosity) >= 0 &&
          Math.max(l.hunger, l.protein, l.fatigue, l.upkeep, l.stress, l.alert, l.drowsy, l.trust, l.curiosity) <= 1 &&
          Math.abs(c.x) <= .45 && charge >= 0 && charge <= 1 && d.active === active?.goal))
      throw Error('Invalid state at ' + l.t)
    if (i % (hz * 10) === 0 || i + 1 === hz * seconds) {
      const s = d.explain()
      peakEvents = Math.max(peakEvents, s.events.length)
      if (peakEvents > 24 || s.memory.flowers.length > 8 || !s.candidates.every(a => Number.isFinite(a.score)) ||
          !d.memory.summary().every((v, j) => j === 4 ? v >= 50 && v <= 180 : v >= 0 && v <= 1))
        throw Error('Invalid record at ' + l.t)
    }
  }
  const { decisions, scans } = d.explain()
  return {
    scenario, seed, virtualSeconds: seconds, hz, capture, starts, actions, meals, misses, visits, harvest: round(harvest),
    alarms, interrupted, inactiveDayFraction: day ? round(idle / day) : null, longestDayIdleSeconds: round(longest * dt),
    nightSleepFraction: night ? round(asleep / night) : null, daySleepSeconds: round(nap * dt),
    sameAdjacentStartFraction: round(repeats / Math.max(1, actions - 1)), longestRun, decisions, scans, peakEvents,
    dayMeans: day ? { hunger: round(hunger / day), protein: round(protein / day), fatigue: round(fatigue / day) } : null,
    pointerSeconds: [looks, earlyLooks, lateLooks].map(n => round(n * dt)),
    habituation: round(d.memory.habituation), trust: round(l.trust), startSequenceSHA256: hash.digest('hex'),
  }
}

if (import.meta.main) {
  const results = [
    ...[4, 345682, 20261215].map(seed => simulate({ scenario: 'cycle', seed, seconds: 7 * 86400 })),
    ...['day','empty','flower','dry','gentle','passes','threats'].map(scenario => simulate({ scenario })),
    ...[0, 1].map(capture => simulate({ capture })),
    ...[35, 45, 48, 60].map(hz => simulate({ hz })),
    simulate({ seconds: 180, hz: 60 }),
  ]
  console.log(JSON.stringify({ model: 'Accelerated controller with synthetic resources and action timings',
    pointerSeconds: ['total', 'first 60 s', 'last 60 s'], results }, null, 2))
}
