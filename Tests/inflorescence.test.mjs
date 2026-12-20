import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { Line3, PerspectiveCamera, Scene, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { sky } from '../Habitat/cycle.ts'
import { Ecology } from '../Habitat/ecology.ts'
import { inflorescence } from '../Habitat/inflorescence.ts'
import { Pollinator } from '../Habitat/pollinator.ts'
import { loadBirdModel } from './model.mjs'

const { createBird, createSway, createNectarFlight, createFeet, createWingbeat, mountainGem,
  Group, perchFrames } = await loadBirdModel()
const day = sky('day', 12)
const buildWorld = () => new Ecology(() => .46, day)

// As in maintenance.test, keep the actual GLB vertices but skip image loading.
const bytes = readFileSync(new URL('../ThirdParty/Feather/public/branch.glb', import.meta.url))
const end = 20 + bytes.readUInt32LE(12)
const gltf = JSON.parse(bytes.toString('utf8', 20, end))
for (const m of gltf.meshes) for (const primitive of m.primitives) delete primitive.material
bytes.fill(32, 20, end)
bytes.write(JSON.stringify(gltf), 20, end - 20)
const { scene: branch } = await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), '')

test('the three mouths stay distinct and track their GLB shoot in a breeze and under local downwash', () => {
  const world = buildWorld(), scene = new Scene()
  const sway = createSway()
  sway.use(branch)
  const plant = inflorescence(scene, branch, sway, world)
  const eye = new Vector3(1.4,.64,.46)
  const camera = new PerspectiveCamera(39.5, 16/9, .02, 96)
  camera.position.set(1.52,.76,3.05)
  camera.setViewOffset(16,9,0,-.72,16,9)
  camera.lookAt(.43,.32,0)
  camera.updateMatrixWorld()
  const { blossoms } = plant
  assert.deepEqual(blossoms.map(f => f.id), ['terminal','spire','spray'])
  const originals = world.snapshot()
  const step = (lift = 0) => plant.update(1/60, 1, 0, false, false, eye, lift, '')
  step()
  const base = blossoms.map(b => b.mouth.clone())
  const projected = base.map(p => p.clone().project(camera))
  for (let i = 0; i < projected.length; i++) {
    const p = projected[i]
    assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y)) < .9)
    for (let j = 0; j < i; j++) assert.ok(p.distanceTo(projected[j]) > .15)
  }
  for (let i=0; i<60; i++) step(1)
  assert.ok(blossoms[2].mouth.y < base[2].y - .01)
  world.air.wind = -.8
  for (let i=0; i<90; i++) step()
  assert.ok(blossoms[1].mouth.x < base[1].x - .01)
  for (let i=0; i<100; i++) {
    if (i === 0) sway.push(.54, .8, .46)
    sway.update(1/60)
    step()
    for (const { id, mouth, nectar } of blossoms) {
      const mesh = scene.getObjectByName('flower.' + id)
      assert.ok(mesh.localToWorld(new Vector3(0,0,.177)).distanceTo(mouth) < 1e-7)
      assert.ok(mesh.localToWorld(new Vector3(0,0,.126)).distanceTo(nectar) < 1e-7)
    }
  }
  assert.deepEqual(world.snapshot().slice(3), originals.slice(3), 'drawing cannot refill a patch')
})

// An advisory clearance envelope around each mouth, not a mesh collision
// test. Sample the centre rows of the deployed remiges at full spread.
function wingNearMouth(bird) {
  const { aFlight, uv } = bird.feathers.flight.geometry.attributes
  const rows = new Map()
  for (let i = 0; i < aFlight.count; i++) {
    const id = aFlight.getW(i)
    if (!id || uv.getX(i) !== 0) continue
    if (!rows.has(id)) rows.set(id, [])
    const p = new Vector3().fromBufferAttribute(aFlight, i).applyMatrix4(bird.rig.skeleton.boneInverses[id])
    rows.get(id).push(p)
  }
  assert.equal(rows.size, 32)
  const axes = Array.from(rows, ([id, row]) => [bird.rig.list[id], row.sort((a,b) => a.z-b.z)])
  const shaft = new Line3(), nearest = new Vector3()
  return flowers => {
    for (const [joint, points] of axes) {
      shaft.start.copy(points[0]).applyMatrix4(joint.matrixWorld)
      for (let j = 2; j <= 8; j += 2) {
        shaft.end.copy(points[j]).applyMatrix4(joint.matrixWorld)
        for (const {mouth} of flowers) {
          shaft.closestPointToPoint(mouth, true, nearest)
          if (nearest.distanceToSquared(mouth) < .1**2) return true
        }
        shaft.start.copy(shaft.end)
      }
    }
    return false
  }
}

test('real bill visits only the selected tube from both extremes and the home perch', t => {
  const bird = createBird({ species: mountainGem, seed: 432 })
  t.after(() => bird.dispose())
  const group = new Group(), range = [-.78,.65], at = perchFrames(branch, range)
  const sway = createSway()
  sway.use(branch)
  group.add(bird.root)
  const feet = createFeet(bird, at, sway)
  bird.setPerch(at, range)
  bird.mind.quiet = true
  bird.mind.on('perch', e => {
    sway.push(e.x, e.push, e.side)
    sway.load(e.on ? e.x : null)
  })
  const head = new Vector3(), tip = new Vector3(), closest = new Vector3(), bill = new Line3(head, tip)
  const goal = new Vector3(), rim = new Vector3()
  const flight = createNectarFlight(bird, group, goal, rim)
  const beat = createWingbeat(bird, flight)
  const nearMouth = wingNearMouth(bird)
  let turns = 0, closeSweeps = 0, peakAcceleration = 0
  bird.onPose = p => { flight.pose(p); beat.steer(p) }
  let worst = 0, nearest = Infinity
  const dt = 1/60
  for (const x of [-.78,.2,.65]) {
    bird.root.position.x = x
    bird.layer('hop').reseat()
    sway.load(x)
    sway.settle()
    for (let i=0; i<3; i++) {
      const world = buildWorld()
      const plant = inflorescence(new Scene(), branch, sway, world)
      const target = plant.blossoms[i]
      const visits = flight.sips
      let amount = 0
      for (let k=-30; k<=260; k++) {
        if (k === 0) assert.ok(flight.start())
        const time = (k+30)*dt
        world.advance(dt, day)
        sway.update(dt)
        plant.update(dt, time, 0, false, flight.active, head, flight.tuck, target.id)
        goal.copy(target.nectar)
        rim.copy(target.mouth)
        sway.at(bird.root.position.x, group.position)
        flight.update(dt)
        bird.update(dt)
        beat.update()
        feet(flight.tuck)
        group.updateMatrixWorld(true)
        bird.headPosition(head)
        bird.billTip(tip)
        if (flight.active) peakAcceleration = Math.max(peakAcceleration, flight.intent.acceleration.length())
        const age = (k+1)*dt
        if (bird.pose.wing.L.spread === 1 && ((age >= .34 && age <= 1.05) || (age >= 2.96 && age <= 3.68))) {
          turns++
          if (nearMouth(plant.blossoms)) closeSweeps++
        }
        for (const f of plant.blossoms) {
          if (f === target) continue
          bill.closestPointToPoint(f.mouth, true, closest)
          nearest = Math.min(nearest, closest.distanceTo(f.mouth))
        }
        if (flight.insertion === 1) worst = Math.max(worst, tip.distanceTo(goal))
        const delta = flight.touch(dt, target.drain)
        if (delta > 0 && !amount) target.brush()
        amount += delta
      }
      assert.ok(!flight.active)
      assert.equal(bird.pose.grip, 1)
      assert.equal(flight.sips, visits+1)
      assert.ok(amount > .2, target.id)
      for (const f of world.flowers) assert.equal(f.bird, f.id === target.id ? amount : 0)
    }
  }
  t.diagnostic(JSON.stringify({ maxInsertionError: worst, minOtherMouthToBill: nearest,
    closeSweeps, turns, peakAcceleration }))
  // Before the offset, 67/774 sampled turns crossed this envelope at 60 Hz.
  assert.equal(turns, 774)
  assert.ok(closeSweeps < 50)
  assert.ok(peakAcceleration < 22.4)
  assert.ok(worst < .001)
  assert.ok(nearest > .14)
})

test('a butterfly feeds only after settling, loses access on approach of a bird, and can find an empty tube', () => {
  const world = buildWorld()
  const visitor = new Pollinator(world, () => .2)
  assert.equal(visitor.visit(), true)
  const target = world.flowers.find(f => f.id === visitor.targetID)
  const initial = target.charge
  for (let i = 0; i < 100; i++) visitor.step(.025)
  assert.equal(target.charge, initial)
  for (let i = 0; i < 80; i++) visitor.step(.025)
  assert.ok(visitor.perched && visitor.taken > 0)
  const remaining = target.charge
  assert.ok(Math.abs(initial - remaining - visitor.taken) < 1e-10)
  for (const f of world.flowers) assert.equal(f.insect, f === target ? visitor.taken : 0)
  for (let i = 0; i < 200; i++) visitor.step(.025, false, true)
  assert.ok(!visitor.visible)
  assert.equal(target.charge, remaining)
  for (const f of world.flowers) f.drain(1,'bird')
  const taken = visitor.taken
  assert.equal(visitor.visit(), true)
  for (let i = 0; i < 50; i++) visitor.step(.1)
  assert.ok(visitor.departing)
  assert.equal(visitor.taken, taken)
  for (let i = 0; i < 600; i++) visitor.step(.1, true)
  assert.equal(visitor.visits, 2)
  world.air.dark = 1
  assert.equal(visitor.visit(), false)
})
