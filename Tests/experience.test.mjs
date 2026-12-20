import assert from 'node:assert/strict'
import test from 'node:test'
import { Life, Approach } from '../Habitat/cycle.ts'
import { Experience, flowerID, defaults } from '../Habitat/memory.ts'
import { Senses, visibility } from '../Habitat/senses.ts'
import { Decisions } from '../Habitat/decisions.ts'

const point = { x: .8, y: .75, z: .22 }
const flower = { id: flowerID, kind: 'flower', point, motion: 0, open: true }
const pointer = { id: 'cursor', kind: 'pointer', point: { x: 0, y: .95, z: .7 }, motion: .14, near: 1 }
const view = { eye: { x:0, y:1, z:0 }, forward: { x:0, y:0, z:1 }, objects: [flower] }
test('visibility respects range, wide lateral vision, blind rear and occlusion by body or twig', () => {
  const cue = (x,y,z) => ({ ...pointer, point: {x,y,z} })
  const front = visibility(view, cue(0,1,.6))
  assert.ok(front > visibility(view, cue(0,1,1.6)))
  assert.ok(visibility(view, cue(-.5,1,-.2)) > 0)
  assert.equal(visibility(view, cue(0,1,-.6)), 0)
  assert.equal(visibility(view, cue(0,1,4)), 0)
  const low = cue(0,-.25,.25)
  assert.ok(visibility(view, low) > 0)
  assert.equal(visibility({...view, chest:{x:0,y:.6,z:.08}}, low), 0)
  assert.equal(visibility({...view, branch:{x:.1,y:0,z:.2}}, low), 0)
})

test('brief glimpse is insufficient, focused pointer fades, alarm channel survives familiarity', () => {
  const life = new Life(1), m = new Experience(), s = new Senses()
  function scan(t) {
    life.t = t
    s.scan(life, m, {...view, objects:[pointer,flower]})
  }
  scan(0)
  assert.equal(s.focus, undefined)
  scan(.125)
  assert.equal(s.focus.kind, 'pointer')
  assert.equal(m.value(flowerID, .125), 0)
  for (let i=2;i<60;i++) scan(i*.125)
  assert.ok(m.value(flowerID, life.t) > .5)
  assert.equal(s.focus, undefined)
  const first = m.novelty
  for (let i=0;i<35;i++) {
    m.tick(10+i*3,3,null)
    m.safePass(10+i*3)
  }
  assert.ok(m.novelty < first * .56)
  const a = new Approach()
  a.sample(1, .1,.5,.6,.5,1,life.trust,false)
  assert.equal(a.sample(1.04,.6,.5,.6,.5,0,life.trust,false), 'escape')
  const before = m.novelty
  m.danger(1,120)
  assert.ok(m.novelty > before && m.preferred() !== 1)
  assert.equal(life.trust, 1)
})

test('empty probes, interruptions and partial intake have distinct consequences for refill learning', () => {
  const m = new Experience()
  m.visit('a',point,0,.9,false)
  m.visit('b',point,0,.9,false)
  m.visit('a',point,56,.8,false)
  m.visit('b',point,56,.37,false)
  assert.ok(m.value('a',126) > m.value('b',126))
  m.visit('c',point,0,0,true)
  m.visit('d',point,0,0,false)
  assert.ok(m.value('c',24) > 0 && m.value('d',24) === 0)
  assert.ok(m.flowers.get('c').yield > m.flowers.get('d').yield)
  m.visit('d',point,54,0,false)
  assert.equal(m.value('d',130), 0)
  const rate = m.flowers.get('a').refill
  m.visit('a',point,133,.13,true)
  m.visit('a',point,171,.94,false)
  assert.equal(m.flowers.get('a').refill, rate)
  assert.ok(m.value('a',240) < m.value('a',400))
})

test('memory binds to places, expires, stays bounded and exports only six aggregate values', () => {
  const m = new Experience()
  m.visit(flowerID,point,1,1,false)
  m.see(flowerID,{...point,x:.84},2)
  assert.equal(m.value(flowerID,3),0)
  m.see(flowerID,{...point,x:-1},4)
  assert.ok(m.value(flowerID,4) > .5)
  for (let i=0;i<24;i++) m.see(String(i), point, i+5)
  assert.equal(m.flowers.size,8)
  assert.equal(m.flowers.has('0'),false)
  m.tick(700,671,2)
  assert.equal(m.flowers.size,0)
  assert.equal(m.preferred(),2)
  const values = m.summary()
  assert.equal(values.length,6)
  const restored = new Experience(values)
  assert.equal(restored.preferred(),2)
  assert.equal(restored.flowers.size,0)
  assert.deepEqual(new Experience([1,2]).summary(), defaults)
  assert.deepEqual(new Experience([1,0,1,NaN,51,0]).summary(), defaults)
})

function run(previous, abort = false, refuse = false) {
  const life = new Life(.32, () => .5), d = new Decisions(life)
  life.hunger = .88
  if (previous) d.memory.visit(flowerID,point,0,.87,false)
  const c = { view, x:0, gentle:false, twilight:false, busy:false, canSee:true }
  const executed = []
  for (let i=0;i<56;i++) {
    life.step(.125,0,false,false)
    if (d.preparing && abort) c.view = {...view, objects:[]}
    d.update(c, a => { executed.push(a.goal); return !refuse })
  }
  return { executed, d, life }
}
test('same hunger and seed, different experience: recent harvest rules out a second trip', () => {
  const fresh = run(false), depleted = run(true)
  assert.equal(fresh.life.hunger, depleted.life.hunger)
  assert.deepEqual(fresh.executed,['sip'])
  assert.ok(!depleted.executed.includes('sip'))
  assert.equal(fresh.d.explain().candidates[0].why,'energy-and-refill')
  assert.equal(fresh.d.active,'sip')
})
test('target loss and a rejected launch each abandon a plan without awarding a meal or retry loop', () => {
  const lost = run(false,true), refused = run(false,false,true)
  assert.deepEqual(lost.executed, [])
  assert.deepEqual(refused.executed, ['sip'])
  assert.equal(lost.life.hunger, refused.life.hunger)
  assert.ok(lost.d.explain().events.some(e => e.detail === 'target-lost'))
  assert.ok(refused.d.explain().events.some(e => e.event === 'failed'))
})
test('alarm keeps unmet grooming demand, later completion relieves it and risk slowly decays', () => {
  const l = new Life(0, () => .5), d = new Decisions(l)
  l.upkeep = 1
  for(let i=0;i<49;i++){
    l.step(.125,0,false,false)
    d.update({ view:{...view, objects:[]}, x:0, busy:false, canSee:true, gentle:false, twilight:false }, () => true)
  }
  assert.equal(d.active,'preen')
  l.alarm(true)
  d.interrupt('alarm',0)
  assert.equal(d.active,undefined)
  assert.equal(l.upkeep,1)
  assert.notEqual(d.memory.preferred(),1)
  const initial = d.memory.safety(1)
  for(let i=0;i<60;i++) l.step(.125,0,false,false)
  assert.ok(l.available && l.stress > l.alert)
  d.memory.tick(150,143,null)
  assert.ok(d.memory.safety(1) > initial)
  d.finish('preen',true)
  assert.ok(l.upkeep < .2)
})

test('orbit and pointer exit cannot starve flower recognition or increase the scan rate', () => {
  const l = new Life(.2, () => .5), d = new Decisions(l)
  l.hunger = .96
  const actions = []
  for (let i = 0; i < 600; i++) {
    d.clearInput()
    l.step(1/60,0,false,false)
    d.update({ view, x:0, gentle:false, twilight:false, busy:false, canSee:true },
      a => { actions.push(a.goal); return true })
  }
  assert.deepEqual(actions, ['sip'])
  assert.equal(d.memory.flowers.size, 1)
  assert.ok(d.explain().scans <= 84)
})

test('the same prey stays selected when a second visible insect becomes more conspicuous', () => {
  const life = new Life(.25, () => .5), d = new Decisions(life)
  life.hunger = .85
  life.protein = .9
  const bugs = [.8,.7].map((motion,i) => ({id:String(i+1), kind:'prey', motion,
    point:{x:i ? .1 : -.1,y:1,z:.6}}))
  const chosen = []
  for (let i=0;i<7;i++) {
    life.step(.125,0,false,false)
    if (i === 2) bugs[1].motion = .9
    d.update({view:{...view,objects:bugs}, x:0, gentle:false, twilight:false, busy:false, canSee:true},
      a => { chosen.push(a.target); return true })
    if (d.preparing) assert.equal(d.looking.id,'1')
  }
  assert.deepEqual(chosen,['1'])
})
