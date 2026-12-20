import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Raycaster } from 'three'
import { loadBirdModel } from './model.mjs'
import { metresPerUnit } from '../Habitat/flightTable.ts'

const { createBird, mountainGem, Group, Vector3, WingFrame, createNectarFlight, createWingbeat } = await loadBirdModel()

function fixture(t) {
  const bird = createBird({ species: mountainGem, seed: 432 })
  t.after(() => bird.dispose())
  const group = new Group()
  group.add(bird.root)
  const visit = createNectarFlight(bird, group, new Vector3(1.4, .71, .2))
  const beat = createWingbeat(bird, visit)
  const mesh = bird.feathers.flight
  const { position, uv, aFlight } = mesh.geometry.attributes
  // Scale and rotation use the actual centre row vertices, not the nominal
  // lengths from the species description.
  const axes = new Map()
  for (let i = 0; i < position.count; i++) {
    const id = aFlight.getW(i)
    if (!id || uv.getX(i) !== 0) continue
    if (!axes.has(id)) axes.set(id, [])
    const local = new Vector3().fromBufferAttribute(aFlight, i).applyMatrix4(bird.rig.skeleton.boneInverses[id])
    axes.get(id).push({ i, local })
  }
  assert.equal(axes.size, 32)
  for (const row of axes.values()) {
    assert.equal(row.length, 9)
    row.sort((a,b) => uv.getY(a.i) - uv.getY(b.i))
  }
  return { bird, group, visit, beat, axes, mesh, position }
}

test('all 32 shaft arclengths stay within 2.5% through the folded-to-open transfer', t => {
  const { bird, group, axes, mesh, position } = fixture(t)
  const frames = ['L','R'].map(side => new WingFrame(bird.rig.wings[side]))
  const last = new Vector3(), p = new Vector3(), open = new Vector3()
  let worst = 0
  for (let j = 0; j <= 100; j++) {
    const spread = j / 100
    const u = Math.min(1, spread / .52), transfer = u*u*(3-2*u)
    for (const frame of frames) {
      frame.sample(0, 0, spread, 0)
      frame.apply()
    }
    group.updateMatrixWorld(true)
    for (const [id, row] of axes) {
      const bone = bird.rig.list[id]
      let length = 0, reference = 0
      for (const [k, { i, local }] of row.entries()) {
        open.copy(local).applyMatrix4(bone.matrixWorld)
        mesh.applyBoneTransform(i, p.fromBufferAttribute(position, i))
          .applyMatrix4(mesh.matrixWorld).lerp(open, transfer)
        if (k) {
          length += p.distanceTo(last)
          reference += local.distanceTo(row[k-1].local)
        }
        last.copy(p)
      }
      const error = Math.abs(length / reference - 1)
      worst = Math.max(worst, error)
      assert.ok(error < .025, `${bone.name} at spread ${spread} changed by ${error}`)
    }
  }
  t.diagnostic('maximum relative length change ' + worst)
})

test('clearance at reversal does not split the remex fan', t => {
  const { bird, group, axes } = fixture(t)
  const frame = new WingFrame(bird.rig.wings.L)
  const { primaries, secondaries } = frame.wing
  const fan = [...secondaries].reverse().concat(primaries)
  const tip = new Vector3(), last = new Vector3()
  // The widest neighbouring pair is about 9 mm apart. Cutting off
  // clearance at P4 used to pull it 16 mm away from P5 at reversal.
  for (let j = 0; j < 180; j++) {
    frame.sample(j * Math.PI / 90, 1, 1, 0, 1.26)
    frame.apply()
    group.updateMatrixWorld(true)
    for (const [i, bone] of fan.entries()) {
      const row = axes.get(bird.rig.index(bone.name))
      tip.copy(row.at(-1).local).applyMatrix4(bone.matrixWorld)
      if (i) {
        const mm = tip.distanceTo(last) * metresPerUnit * 1000
        assert.ok(mm < 10, `${fan[i-1].name} to ${bone.name} at step ${j} spans ${mm} mm`)
      }
      last.copy(tip)
    }
  }
})

test('feeding reversals keep the remex tips outside the skinned torso', t => {
  const { bird, group, visit, beat, axes } = fixture(t)
  bird.mind.quiet = true
  bird.root.position.x = .2
  bird.onPose = p => { visit.pose(p); beat.steer(p) }
  const skin = bird.root.getObjectByName('bird.skin')
  const tip = new Vector3()
  const first = new Vector3(1, .01, -.02).normalize()
  const second = new Vector3(.03, -1, .01).normalize()
  const ray = new Raycaster()
  const step = () => {
    group.position.set(0,0,0)
    visit.update(1/60)
    beat.frameDuration = 1/60
    bird.update(1/60)
    beat.update()
    group.updateMatrixWorld(true)
  }
  for (let i = 0; i < 30; i++) step()
  assert.ok(visit.start())
  let tested = 0
  for (let i = 1; i <= 144; i++) {
    step()
    if (i < 93) continue
    assert.equal(bird.pose.wing.L.spread, 1)
    skin.computeBoundingSphere()
    for (const [id, row] of axes) {
      const bone = bird.rig.list[id]
      tip.copy(row.at(-1).local).applyMatrix4(bone.matrixWorld)
      // A second direction rejects grazing/shared-edge hits.
      ray.set(tip, first)
      if (ray.intersectObject(skin, false).length % 2) {
        ray.set(tip, second)
        assert.equal(ray.intersectObject(skin, false).length % 2, 0, `${bone.name} inside on step ${i}`)
      }
      tested++
    }
  }
  assert.equal(tested, 52 * 32)
})
