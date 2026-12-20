import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Mesh, MeshStandardMaterial, Texture } from 'three'
import { uploadBranch } from '../Habitat/branchTextures.ts'

test('static branch uploads every sampler before closing a shared bitmap once', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'ImageBitmap')
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'ImageBitmap', previous)
    else delete globalThis.ImageBitmap
  })
  const events = []
  globalThis.ImageBitmap = class {
    close() { events.push('close') }
  }
  const image = new ImageBitmap()
  const first = new Texture(image), second = new Texture(image)
  const html = new Texture({ close() { assert.fail('non-bitmap image') } })
  const a = new MeshStandardMaterial({ map:first, normalMap:html })
  const b = new MeshStandardMaterial({ map:second, roughnessMap:first })
  const root = new Group()
  const hidden = new Mesh(undefined, [a,b])
  hidden.visible = false
  root.add(new Mesh(undefined, a), hidden)
  uploadBranch({ initTexture(texture) { events.push(texture) } }, root)
  assert.deepEqual(events, [first, second, 'close'])
  events.length = 0
  assert.throws(() => uploadBranch({ initTexture() { throw Error('upload failed') } }, root), /upload failed/)
  assert.deepEqual(events, [])
  delete globalThis.ImageBitmap
  uploadBranch({ initTexture() { assert.fail('no bitmap support') } }, root)
})
