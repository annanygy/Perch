// Long controller replays, without rendering. Production ecology, decisions,
// gnat motion and butterfly. Representative sight lines, flight times and
// contact/strike envelopes replace the bird's mesh, eyes and IK here.
import { createHash } from 'node:crypto'
import { build } from 'esbuild'
import { Scene, Vector3 } from 'three'
import { adaptFeather } from '../Tools/feather.mjs'
import { Life, sky, clamp } from '../Habitat/cycle.ts'
import { Decisions } from '../Habitat/decisions.ts'
import { Ecology } from '../Habitat/ecology.ts'
import { Pollinator } from '../Habitat/pollinator.ts'
import { createGnats } from '../Habitat/gnats.ts'
import { sites } from '../Habitat/memory.ts'

const source = await build({
  stdin: {contents: `export { createInsects } from './ThirdParty/Feather/src/insects'
    export { mulberry32 } from './ThirdParty/Feather/src/bird/util'`, resolveDir: process.cwd()},
  bundle: true, platform: 'node', format: 'esm', write: false, plugins: [{ name: 'feather', setup: adaptFeather }],
})
const { createInsects, mulberry32 } = await import('data:text/javascript;base64,' +
  Buffer.from(source.outputFiles[0].contents).toString('base64'))
const positions = [[1.27,.80,.066],[1.46,1.065,-.15],[1.48,.56,.55]]
const spans = { sip:4.05, hunt:1.6, hop:.52, preen:4.1, clean:2, stretch:2.15, fly:5.2, puff:1.58, inspect:2.5, sing:1.7 }
const round = x => +x.toFixed(5)
export function forest(seed, seconds, mode = 'cycle') {
  const clock = h => sky(mode === 'cycle' ? 'auto' : 'day', h)
  const weather = mode === 'cloud' ? () => .96 : mode === 'clear' ? () => .08 : mulberry32(seed ^ 0x6389)
  const world = new Ecology(weather,clock(0)), { flowers, air } = world
  const butterfly = new Pollinator(world, mulberry32(seed ^ 0x9652))
  const life = new Life(.32, mulberry32(seed ^ 0x16ac)), d = new Decisions(life)
  const motion = mulberry32(seed ^ 0x325)
  const scene = new Scene()
  const bugs = createGnats(createInsects, scene, () => new Vector3(.2,.85,0), mulberry32(seed ^ 0x71ad))
  const eye = new Vector3(), bill = out => out.copy(eye).addScaledVector(forward, .45)
  const forward = new Vector3(0,0,1), view = {eye,forward,objects:[]}
  const visitor = {kind:'visitor',id:'butterfly',motion:.22}
  const stems = flowers.map((f,i) => ({ id:f.id, mouth:new Vector3(...positions[i]), get open(){return f.open} }))
  const flowerCues = stems.map(f => ({kind:'flower',id:f.id,point:f.mouth,motion:0}))
  const gentle = mode === 'gentle', c = {view, x:0, gentle}
  const initial = flowers.map(f=>f.charge)
  const routes = {}, starts = {}, choices = {}, days = [], phases = {}, hash = createHash('sha256')
  const dt = .125
  let active, previous, lastTube = '', repeats = 0, run = 0, longestRun = 0, idle = 0, day = 0, sleep = 0, night = 0
  let n = 0, hit = 0, empty = 0, swallowed = 0, hunger = 0, lost = 0, interventions = 0
  let saturated = 0, idleStretch = 0, longestWait = 0, withdrawn = 0, competition = 0, peak = 0, coverage = 0, noFlowers = 0
  function begin(a) {
    if (active || !life.available || !spans[a.goal]) throw Error('invalid start')
    const patch = flowers.find(f => f.id === a.target)
    if (a.goal === 'sip') {
      if (!patch?.open) return false
      butterfly.giveWay()
      if (lastTube) {
        const link = lastTube + '/' + patch.id
        routes[link] = (routes[link] ?? 0) + 1
      }
      lastTube = patch.id
    }
    if (a.goal === 'hunt' && !bugs.food().some(g=>String(g.id) === a.target)) return false
    active = {...a, patch, start:life.t, amount:0, span:spans[a.goal]}
    starts[a.goal] = (starts[a.goal] ?? 0)+1
    choices[a.why] = (choices[a.why] ?? 0)+1
    n++
    if (previous === a.goal) { repeats++; run++ } else run=1
    longestRun = Math.max(run,longestRun)
    previous = a.goal
    hash.update([life.t,a.goal,a.target,a.x].join('/')+'\n')
    return true
  }
  function release(abort) {
    const a = active
    active = undefined
    let ok = !abort
    if (a.goal === 'sip') {
      const p = stems.find(s=>s.id === a.target)
      d.nectar(a.target,p.mouth,a.amount,abort || !!a.aborted,!!a.probed,a.patch.profile.capacity)
      ok = a.amount > 0
      if (ok) { hit++; days.at(-1).meals++ }
      else if (a.probed) empty++
    }
    if (a.goal === 'hunt') {
      if (abort) bugs.scatter(Number(a.target))
      else if (a.caught) {
        bugs.swallowed(Number(a.target))
        life.eat(false,.045)
        d.swallowed()
        swallowed++
      } else { lost++; ok = false }
    }
    if (abort) { forward.set(0,0,1); withdrawn++; return }
    if (a.goal === 'hop') c.x = clamp(c.x + clamp(a.x-c.x,-.35,.35),-.98,.45)
    if (a.goal === 'fly') c.x = sites[d.memory.preferred()] + (motion()-.5)*.24
    d.finish(a.goal,ok)
  }
  function alarm(reason) {
    d.interrupt(reason,c.x)
    if (active) release(true)
  }
  for (let i=0; i<seconds/dt; i++) {
    if (i % (86400/dt) === 0) days.push({meals:0})
    const s = clock(life.t / 3600 % 24)
    const wasNight = life.night
    life.lighting(s.dark)
    if (life.night && !wasNight) alarm('night')
    if (mode === 'disturbed' && i % 376 === 104 && life.alarm(true)) {
      interventions++
      alarm('alarm')
    }
    const flying = active?.goal === 'sip' || active?.goal === 'fly'
    life.step(dt, s.dark, !!active, flying, gentle)
    world.advance(dt,s)
    // Controlled external removal, apart from the normal butterfly.
    if (mode === 'scarce') for (const f of flowers) competition += f.drain(dt*.0045, 'insect')
    eye.set(.2+c.x,.9+.15*c.x,.05)
    if (d.dueNow) {
      view.objects.length = 0
      for (let j=0; j<flowers.length; j++) {
        const cue = flowerCues[j]
        cue.open = flowers[j].open && air.dark < .3
        cue.display = flowers[j].openness
        view.objects.push(cue)
      }
      if (butterfly.perched) {
        visitor.atFlower = butterfly.targetID
        visitor.point = stems.find(p=>p.id===visitor.atFlower).mouth
        view.objects.push(visitor)
      }
      for (const g of bugs.food()) view.objects.push({id:String(g.id),kind:'prey',point:g.position,motion:g.velocity.length()*3})
      c.wind = air.wind
      c.dusk = s.phase === 'dusk'
      c.twilight = c.dusk || s.phase === 'dawn'
      c.canSee = life.available && !flying && !['preen','clean','hunt'].includes(active?.goal)
      c.busy = !!active
      d.update(c,begin)
    }
    const a = active
    if (a) {
      const elapsed = life.t-a.start
      if (a.goal === 'sip' && !a.drained) {
        if (!a.patch.open) {
          a.aborted = a.drained = true
          a.span = Math.min(a.span, elapsed+1.65)
          withdrawn++
        }
        else {
          const time = Math.max(0,Math.min(elapsed,2.4)-Math.max(elapsed-dt,1.68))
          if (time) {
            a.probed=true
            const paid = a.patch.drain(time*1.4,'bird')
            a.amount += paid
            life.eat(false,paid*.38,'nectar')
            a.drained = a.patch.charge <= .001
            if (a.drained && a.amount < .72) a.span = elapsed + 1.65
          }
        }
      } else if (a.goal === 'hunt') {
        const g = bugs.food().find(g=>String(g.id)===a.target)
        if (elapsed === .75 && g) {
          forward.subVectors(g.position,eye).normalize()
          bugs.strike()
        } else if (elapsed === 1 && g && g.position.distanceTo(eye) < .91) {
          bugs.pick(g.id)
          a.caught = true
        }
      }
      if (active && elapsed >= a.span) { release(false); forward.set(0,0,1) }
    }
    butterfly.step(dt,gentle || mode === 'no-butterfly',active?.goal==='sip' || life.night)
    bugs.update(dt,life.t,bill,air,stems,eye,flying,gentle)
    peak = Math.max(peak,scene.children.length)
    if (life.night) { night++; sleep += +(life.state==='sleep'); idleStretch=0 }
    else {
      day++
      saturated += +(life.hunger>.95)
      hunger += life.hunger
      coverage += air.cloud
      noFlowers += +(!flowers.some(f=>f.open))
      if (!active && !d.preparing) { idle++; longestWait=Math.max(longestWait,++idleStretch) }
      else idleStretch=0
    }
    if (!(life.hunger >= 0 && life.hunger <= 1 && Math.abs(c.x) <= .98 && peak <= 2 &&
        active?.goal === d.active && d.memory.flowers.size <= 3))
      throw Error(JSON.stringify({t:life.t,hunger:life.hunger,x:c.x,peak,exec:active?.goal,goal:d.active,flowers:d.memory.flowers.size}))
    if (i%8 === 0) {
      const ph = phases[s.phase] ??= {seconds:0,open:0,insects:0}
      ph.seconds++
      ph.open += flowers.filter(f=>f.open).length
      ph.insects += scene.children.length
      for (const f of flowers)
        if (!(f.charge>=0 && f.charge<=f.profile.capacity && f.age>=0 && f.age<1 &&
          f.openness>=0 && f.openness<=1)) throw Error('bad reservoir: '+f.id)
    }
  }
  const budgets = flowers.map((f,i)=>{
    const residual = initial[i]+f.generated-f.bird-f.insect-f.lost-f.charge
    if (!(Math.abs(residual)<1e-6)) throw Error('mass balance failed: '+residual)
    return {id:f.id,initial:initial[i],made:round(f.generated),bird:round(f.bird),insect:round(f.insect),
      lost:round(f.lost),end:round(f.charge),renewals:f.renewals,residual}
  })
  const {admitted,escapes,floralDarts} = bugs.explain()
  return {seed,mode,seconds,budgets,days,starts,choices,routes,visits:hit,empty,withdrawn,alarms:interventions,
    butterfly:{visits:butterfly.visits,landings:butterfly.landings,taken:round(butterfly.taken)},
    imposedRemoval:round(competition),bugs:{admitted,escapes,floralDarts,peak,swallowed,lost},
    idle:round(idle/day),highHunger:round(saturated/day),meanHunger:round(hunger/day),meanCloud:round(coverage/day),allClosed:round(noFlowers/day),
    longestWait:longestWait*dt,repeated:round(repeats/n),longestRun,nightSleep:night ? round(sleep/night) : null,
    phases,sha256:hash.digest('hex')}
}
if (import.meta.main) {
  const results = [4,345682,20261215].map(seed=>forest(seed,7*86400))
  for (const mode of ['day','no-butterfly','scarce','clear','cloud','disturbed','gentle'])
    results.push(forest(345682,7200,mode))
  console.log(JSON.stringify({dt:.125,results},null,2))
}
