// The 32 x 16 grid is fixed in background space, before the pointer drift.
// Each uint holds up to four one-based indices in the original addition order.
export const spotScale = 12
export function indexSpots(spots: readonly {x: number; y: number; z: number}[]) {
  const cells = new Uint32Array(32 * 16)
  // Pad the bounds against float32 rounding. The shader still tests the exact disc.
  for (let i = spots.length - 1; i >= 0; i--) {
    const s = spots[i]
    const x = s.x * spotScale + 16, y = s.y * spotScale + 8
    const r = (s.z + 0.0001) * spotScale
    if (i >= 255 || x - r < 0 || x + r >= 32 || y - r < 0 || y + r >= 16) return null
    for (let v = Math.floor(y - r); v <= y + r; v++) {
      for (let u = Math.floor(x - r); u <= x + r; u++) {
        const cell = v * 32 + u
        if (cells[cell] >>> 24) return null // retain the full shader for dense patterns
        cells[cell] = (cells[cell] << 8) | (i + 1)
      }
    }
  }
  return cells
}
