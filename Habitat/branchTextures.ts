import { Mesh, Texture, type Object3D, type WebGLRenderer } from 'three'

// The GLB belongs to this page and is immutable. Every study and display
// uses the same context; context loss reloads the page and decodes it anew.
export function uploadBranch(renderer: WebGLRenderer, root: Object3D) {
  if (typeof ImageBitmap === 'undefined') return
  const textures = new Set<Texture>()
  const bitmaps = new Set<ImageBitmap>()
  root.traverse(mesh => {
    if (!(mesh instanceof Mesh)) return
    for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      for (const value of Object.values(material)) {
        if (value instanceof Texture && value.image instanceof ImageBitmap) {
          textures.add(value)
          bitmaps.add(value.image)
        }
      }
    }
  })
  // Different material slots may share a bitmap with distinct samplers.
  // Upload all consumers, even if one is initially hidden, before closing.
  for (const texture of textures) renderer.initTexture(texture)
  for (const bitmap of bitmaps) bitmap.close()
}
