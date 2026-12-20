import test from 'node:test'
import assert from 'node:assert/strict'
import { loadBirdModel } from './model.mjs'
import { underpartLook } from '../Habitat/mountaingem.ts'

const { createBird, mountainGem, fitOptics, ShaderLib } = await loadBirdModel()

test('belly and sides share a pigment gradient without moving feathers or tinting the gorget', () => {
  const { belly, flank, gorget, collar } = mountainGem.looks
  const sample = (look, section, phi) => underpartLook(mountainGem, look, section, phi)
  assert.equal(sample(belly, 2.6, 0), belly)
  assert.equal(sample(flank, 2.6, .5), flank)
  assert.equal(sample(gorget, 6, 0), gorget)
  assert.equal(sample(collar, 4.7, .1), collar)
  assert.notEqual(sample(collar, 3.9, .1).tip, collar.tip)
  const a = sample(belly, 3.1, .31), b = sample(flank, 3.1, .31)
  for (const key of ['base', 'tip', 'iri', 'iriGraze']) {
    assert.equal(a[key], b[key])
    assert.notEqual(a[key], belly[key])
    assert.notEqual(a[key], flank[key])
  }
  for (const key of Object.keys(belly)) {
    if (['base','tip','iri','iriGraze','iriStrength'].includes(key)) continue
    assert.equal(a[key], belly[key])
    assert.equal(b[key], flank[key])
  }
})

test('soft underparts preserve placement, hinges and the rest of the coat', t => {
  const looks = { ...mountainGem.looks }
  for (const tract of ['belly', 'flank']) {
    const { toneVariation, vaneSoftness, ...original } = looks[tract]
    assert.ok(toneVariation > 0 && toneVariation < .2 && vaneSoftness > original.loose)
    looks[tract] = original
  }
  const bird = createBird({ species: mountainGem, seed: 432 })
  const reference = createBird({ species: { ...mountainGem, looks }, seed: 432 })
  t.after(() => { bird.dispose(); reference.dispose() })
  const { material, geometry } = bird.feathers.contour
  const a = geometry.attributes, b = reference.feathers.contour.geometry.attributes
  for (const key of ['position','normal','aRoot','aHinge','skinIndex','skinWeight','aIriN'])
    assert.ok(Buffer.from(a[key].array.buffer).equals(Buffer.from(b[key].array.buffer)), key)
  let changed = 0
  for (let i = 0; i < a.aData.count; i++) {
    if (a.aData.getW(i) < 0) {
      assert.equal(b.aData.getW(i), 0)
      assert.ok(a.aTip.getW(i) > b.aTip.getW(i))
      changed++
    } else {
      assert.equal(a.aData.getW(i), b.aData.getW(i))
      for (const key of ['aBase','aTip'])
        for (let c=0; c<4; c++) assert.equal(a[key].getComponent(i,c), b[key].getComponent(i,c))
    }
  }
  assert.ok(changed > 0 && changed < a.aData.count / 2)
  fitOptics(material)
  const shader = { ...ShaderLib.standard, uniforms: {} }
  material.onBeforeCompile(shader, {})
  assert.match(shader.fragmentShader, /if \(vFData.y < -\.5\)[^}]*diffuseColor.a \*=/)
})

test('vane relief modulates pigment and structural light together without cutting new gaps', t => {
  const bird = createBird({ species: mountainGem, seed: 432 })
  t.after(() => bird.dispose())
  const { material } = bird.feathers.contour
  fitOptics(material)
  const shader = { ...ShaderLib.standard, uniforms: {} }
  material.onBeforeCompile(shader, {})
  const f = shader.fragmentShader
  const start = f.indexOf('if (!flight)', f.indexOf('fIriMask = flight'))
  const end = f.indexOf('fSoft = (flight || scale)', start)
  assert.ok(start > 0 && end > start)
  const relief = f.slice(start, end)
  assert.match(relief, /mix\(cover, vIri2\.a, .*lift\)/)
  assert.match(relief, /smoothstep\([^;]*fw \* frequency\)/)
  assert.match(relief, /diffuseColor\.rgb \*= occlusion \* relief;/)
  assert.match(relief, /fIriMask \*= occlusion \* relief;/)
  assert.doesNotMatch(relief, /diffuseColor\.a|discard|gl_FragCoord|uTime/)
})
