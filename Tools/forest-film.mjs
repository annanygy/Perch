// A complete period of the cloud-forest light shafts and the canopy motion
// driving them. Transverse position spans 2π because all three harmonics
// are integers. Sampling along each ray has the same value at all depths.
// Store that 1-D image per frame, then project it along the current sun.
export const width = 2048, strips = 8, frames = 128
export const height = strips * (frames + 1)
export const bytes = width * height * 4

export function renderForestFilm() {
  const data = new Uint8Array(bytes)
  for (let frame = 0; frame <= frames; frame++) {
    const wave = Math.sin((frame % frames) * (2 * Math.PI / frames))
    const displacement = Math.round((wave * .5 + .5) * 65535)
    for (let strip = 0; strip < strips; strip++) {
      let i = ((frames + 1) * strip + frame) * width * 4
      for (let x = 0; x < width; x++) {
        // Duplicate both edges of each strip. Linear filtering is then
        // continuous in both space and time without a cross-strip sample.
        const u = ((strip + x / (width - 1)) / strips) % 1
        const ray = u * (2 * Math.PI) + .002 * wave
        const light = .5 + .27 * Math.sin(ray * 33) + .15 * Math.sin(ray * 49) + .08 * Math.sin(ray * 102)
        const intensity = Math.round(light * 65535)
        data[i++] = intensity >>> 8
        data[i++] = intensity & 255
        data[i++] = displacement >>> 8
        data[i++] = displacement & 255
      }
    }
  }
  return data
}
