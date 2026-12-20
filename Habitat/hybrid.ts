import * as T from 'three'

// The full-resolution field stores two view-space signals shared by many
// frames, never a previous colour/depth frame. The sky and lens use the
// same texel coordinates as the main scene, even at odd internal sizes.
export interface ForestLayer {
  material: T.ShaderMaterial
  u: {
    aspect: { value: number }
    drift: { value: T.Vector2 }
    field: { value: T.Texture | null }
    baking: { value: boolean }
    cached: { value: boolean }
  }
}
export interface FieldPass {
  fieldTarget: T.WebGLRenderTarget
  drawField: (material: T.ShaderMaterial) => void
  dof: Record<string, T.IUniform>
}

export type RenderMode = 'full' | 'sleep' | 'rest'
export function layerMode(behaviour: string, interactive: boolean, turning: boolean): RenderMode {
  if (interactive || turning) return 'full'
  return behaviour === 'sleep' || behaviour === 'rest' ? behaviour : 'full'
}

// Reuse the otherwise dormant line-study target. There is only one
// owner at a time. Changing role requires a new format and attachment.
export function forestCache(post: FieldPass, wood: ForestLayer, supported: boolean) {
  const rt = post.fieldTarget, u = wood.u
  let width = 0, height = 0, aspect = NaN, valid = false, paper = true, samples = 0
  const stats = { mode: 'full' as RenderMode, bakes: 0, hits: 0, switches: 0, bytes: 0 }
  function invalidate() {
    valid = false
    stats.bytes = 0
    post.dof.tField.value = u.field.value = null
  }
  // setSize and endDrawing can both dispose this target, even if a line
  // study is opened and closed between visible frames.
  rt.addEventListener('dispose', invalidate)
  function surface(wire: boolean) {
    if (wire === paper && (!wire || rt.samples === samples)) return
    rt.dispose()
    paper = wire
    rt.depthBuffer = wire
    rt.samples = wire ? samples : 0
    rt.texture.type = wire ? T.UnsignedByteType : T.HalfFloatType
    rt.texture.format = wire ? T.RGBAFormat : T.RGFormat
  }
  function resize(w: number, h: number, msaa: number) {
    if (width !== w || height !== h || u.aspect.value !== aspect) {
      invalidate()
      width = w
      height = h
      aspect = u.aspect.value
    }
    samples = msaa
  }
  function select(mode: RenderMode, wire: boolean) {
    if (wire) surface(true)
    if (wire || !supported || width*height > 3840*2160 || u.drift.value.lengthSq() > 1e-16) mode = 'full'
    post.dof.uCached.value = u.cached.value = false
    if (mode !== 'full') {
      if (!valid) {
        surface(false)
        u.baking.value = true
        try {
          post.drawField(wood.material)
        } finally {
          u.baking.value = false
        }
        post.dof.tField.value = u.field.value = rt.texture
        stats.bytes = width*height*4
        stats.bakes++
        valid = true
      } else stats.hits++
      post.dof.uCached.value = u.cached.value = true
    }
    if (mode !== stats.mode) stats.switches++
    stats.mode = mode
  }
  return { resize, select, stats }
}
