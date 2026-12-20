// Angles follow the twig cross-section, positive toward the bill. One
// effective flexion joint per digit, not a claim about phalanx counts.
import { Vector3, BufferGeometry, Float32BufferAttribute } from 'three'
import type { Species } from '../ThirdParty/Feather/src/bird/species'
import type { Side } from '../ThirdParty/Feather/src/bird/rig'

export const pad = .0085
export const digits = [
  { start: -.12, arc: .95, x: -.03 },
  { start: -.12, arc: 1.10, x: .002 },
  { start: -.12, arc: .98, x: .034 },
  { start: .05, arc: -.96, x: -.006 }, // opposing hallux
]
export type Digit = typeof digits[number]
export function tipAngle(d: Digit, legs: Species['legs']) {
  return d.arc * legs.toe / (legs.perchRadius + pad)
}
export function addDigits(
  add: (name: string, parent: string, at: Vector3) => void,
  side: Side, foot: Vector3, legs: Species['legs'],
) {
  const r = legs.perchRadius + pad * .9
  digits.forEach((d, i) => {
    const id = 'toe.' + side + '.' + (i + 1)
    const angle = (d.start + tipAngle(d, legs)) / 2
    const pivot = new Vector3(Math.sign(foot.x) * d.x / 2,
      r * Math.cos(angle) - legs.perchRadius, r * Math.sin(angle))
    add(id, 'foot.' + side, foot)
    add('distal.' + id, id, pivot.add(foot))
  })
}

// Attach a per-ring weight before the tube is expanded to triangle soup.
// Both copies of a shared vertex must have exactly the same blend.
export function curlWeights(g: BufferGeometry, rings: number) {
  const n = g.getAttribute('position').count
  if (n % rings) throw Error('Unexpected toe topology')
  const weights = new Float32Array(n)
  for (let i = 0; i < rings; i++) {
    const t = Math.max(0, Math.min(1, (i / (rings - 1) - .31) / .38))
    weights.fill(t * t * (3 - 2 * t), i * n / rings, (i + 1) * n / rings)
  }
  return g.setAttribute('curl', new Float32BufferAttribute(weights, 1))
}
