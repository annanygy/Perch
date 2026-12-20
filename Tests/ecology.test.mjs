import assert from 'node:assert/strict'
import test from 'node:test'
import { Life, sky } from '../Habitat/cycle.ts'
import { Decisions } from '../Habitat/decisions.ts'
import { Experience } from '../Habitat/memory.ts'
import { Ecology } from '../Habitat/ecology.ts'
import { forest } from './forest-sim.mjs'

const day = sky('day',12)
const point = {x:1.3,y:.8,z:.1}
const fixed = () => .5

test('eight ecology ticks per visible second, no lost fractional time, no replenishment on pause or restart', () => {
  const start = hz => {
    const world = new Ecology(fixed,day)
    world.flowers[1].drain(.38,'insect')
    for (let i=0;i<hz*20;i++) world.advance(1/hz, day)
    assert.equal(world.ticks,160)
    return world.snapshot()
  }
  const state = start(5)
  for (const rate of [15,24,30,60]) assert.deepEqual(start(rate),state)
  const world = new Ecology(fixed,day,state)
  world.advance(0,sky('night',1))
  assert.deepEqual(world.snapshot(),state)
  assert.deepEqual(new Ecology(fixed,day,[0,NaN,...state.slice(2)]).snapshot(),new Ecology(fixed,day).snapshot())
  const f = world.flowers[1]
  const before = f.charge
  assert.equal(f.drain(-.1,'bird') + f.drain(NaN,'bird'),0)
  assert.equal(f.drain(3,'insect'),before)
  assert.equal(f.drain(.1,'bird'),0)
  assert.ok(f.open && f.charge === 0)
  world.advance(20,day)
  assert.ok(f.charge > 0 && f.charge < before)
})

test('three independent lifecycles, changing illumination and complete accounting over repeated renewals', () => {
  const world = new Ecology(fixed,day)
  const start = world.flowers.map(f=>f.charge)
  const edges = world.flowers.map(()=>[])
  for (let i=0;i<9000;i++) {
    world.advance(1,day)
    for (let j=0;j<3;j++) {
      const f = world.flowers[j]
      if (!f.open) edges[j].push(i)
      if (i%101===0) f.drain(.3,'bird')
      if (i%39===0) f.drain(.09,'insect')
      assert.ok(f.charge>=0 && f.charge<=f.profile.capacity)
    }
  }
  assert.equal(new Set(edges.map(e=>e[0])).size,3)
  for (const [i,f] of world.flowers.entries()) {
    assert.ok(f.renewals>=2 && f.bird > 0 && f.insect > 0 && f.lost > 0)
    assert.ok(Math.abs(start[i]+f.generated-f.bird-f.insect-f.lost-f.charge)<1e-8)
  }
  world.advance(9,sky('night',1))
  assert.ok(world.flowers.every(f=>!f.open && !f.drain(1,'bird')))
  assert.equal(world.air.activity,0)
  const dawn = new Ecology(fixed,sky('dawn',6)), dusk = new Ecology(fixed,sky('dusk',18))
  assert.ok(dawn.flowers[1].light>dawn.flowers[2].light && dusk.flowers[1].light<dusk.flowers[2].light)
})

test('a full small tube never teaches a slow refill; each site retains its own reward', () => {
  const m = new Experience()
  for (const [id,cap] of [['terminal',1],['spire',.83],['spray',.69]]) {
    for (const time of [0,200]) m.visit(id,point,time,cap,false,cap)
    assert.equal(m.flowers.get(id).refill,95)
  }
  const reloaded = new Experience(m.summary())
  reloaded.others(m.others())
  for (const id of m.flowers.keys()) assert.equal(reloaded.see(id,point,0).yield,m.flowers.get(id).yield)
  assert.ok(reloaded.value('terminal',1)>reloaded.value('spire',1))
  assert.ok(reloaded.value('spire',1)>reloaded.value('spray',1))
})

function choose({wind=0, rival=false, hunger=.94, all=true, dusk=false}={}) {
  const life = new Life(.3,fixed), d = new Decisions(life)
  life.hunger=hunger
  const flowers = ['terminal','spire','spray'].map((id,i)=>({kind:'flower',id,open:true,
    point:{x:1.1,y:[.8,1.1,.54][i],z:.15},display:[.9,1,.96][i],motion:0}))
  const objects = all ? flowers : flowers.slice(1,2)
  if (rival) objects.push({kind:'visitor',id:'butterfly',atFlower:'spire',motion:.22,point:flowers[1].point})
  const view = {eye:{x:.2,y:.9,z:0},forward:{x:0,y:0,z:1},objects}
  let choice
  for (let i=0;i<60 && !choice;i++) {
    life.step(.125,0,false,false)
    d.update({view,x:0,wind,dusk,gentle:false,twilight:false,busy:false,canSee:true}, a => {choice=a;return true})
    if (d.preparing?.goal==='sip') assert.equal(d.looking?.id,d.preparing.target)
  }
  return {choice,d}
}

test('first glance and launch agree, a visible competitor or a crosswind changes the chosen flower', () => {
  assert.equal(choose().choice.target,'spire')
  const {choice,d} = choose({rival:true})
  assert.equal(choice.goal,'sip')
  assert.equal(choice.target,'spray')
  assert.ok(d.memory.value('spire',6)<d.memory.value('spray',6))
  assert.equal(choose({wind:.5}).choice.target,'spray')
  const watch = choose({rival:true,hunger:.36,all:false})
  assert.equal(watch.choice.why,'watch-feeding-patch')
  assert.equal(watch.d.looking?.id,'butterfly')
  assert.equal(choose({dusk:true,hunger:.18}).choice.why,'sheltered-twig')
})

test('deterministic ecology replays, finite competitors and no phantom nectar under imposed scarcity', () => {
  const a = forest(4,1800,'day')
  assert.deepEqual(forest(4,1800,'day'),a)
  assert.notEqual(forest(5,1800,'day').sha256,a.sha256)
  const poor = forest(4,1800,'scarce')
  assert.ok(a.butterfly.taken > 0 && a.budgets.every(f=>f.bird>0))
  assert.ok(a.bugs.peak<=2 && a.bugs.admitted>3 && a.bugs.escapes>0)
  assert.ok(poor.imposedRemoval>0 && poor.meanHunger>a.meanHunger)
  assert.ok(poor.budgets.reduce((n,f)=>n+f.bird,0)<a.budgets.reduce((n,f)=>n+f.bird,0))
})
