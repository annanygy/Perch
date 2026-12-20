// Adult male Lampornis calolaemus. The coordinates below are rig units,
// not specimen measurements. Keep the pinned upstream species immutable.
import { MOUNTAIN_GEM, type Species, type FeatherLook } from '../ThirdParty/Feather/src/bird/species.ts'
import { Color, MathUtils } from 'three'

const base = MOUNTAIN_GEM
// These two material controls are consumed by the plumageGeometry adapter.
// Keep placement, hinge angles and the sequence of random draws unchanged.
type CoatLook = Partial<FeatherLook> & { vaneSoftness?: number; toneVariation?: number }
const look = (name: string, changes: CoatLook) => ({ ...base.looks[name], ...changes })

// Sample the same pigment field at contour roots and fuzz vertices. Section
// runs from tail to crown, phi from the belly midline (0) to the back (1).
export function underpartLook(species: Species, source: FeatherLook, section: number, phi: number) {
  const { belly, flank, collar } = species.looks
  if (source !== belly && source !== flank && source !== collar) return source
  const bronze = Math.max(MathUtils.smoothstep(phi, .12, .45), MathUtils.smoothstep(section, 3, 4.2))
  const mix = source === collar ? .75 * (1 - MathUtils.smoothstep(section, 3.7, 4.55))
    : source === belly ? bronze : 1 - bronze
  if (mix === 0) return source
  const target = source === flank ? belly : flank
  const pigment = (a: number, b: number) => new Color(a).lerp(new Color(b), mix).getHex()
  return { ...source, base: pigment(source.base, target.base), tip: pigment(source.tip, target.tip),
    iri: pigment(source.iri, target.iri), iriGraze: pigment(source.iriGraze, target.iriGraze),
    iriStrength: MathUtils.lerp(source.iriStrength, target.iriStrength, mix) }
}

export const mountainGem: Species = {
  ...base,
  // The exposed culmen starts near section 10. Both mandibles, tongue,
  // contact target, feeding and preening use this same rest length.
  bill: { ...base.bill, length: .405, radius: .0188, droop: .015 },
  eye: { ...base.eye, inset: .78 },
  sections: base.sections.map((s, i) => {
    if (i === 2) return { ...s, w: .217, rv: .188 }
    if (i === 3) return { ...s, w: .254, rv: .234 }
    if (i === 4) return { ...s, rv: .249 }
    return s
  }),
  legs: { ...base.legs, color: 0x393033 },
  tail: { ...base.tail, color: 0x182333, length: [.596, .66] },
  // Shingle the open remiges across the wrist. Folded vanes have their
  // own measurements on the loft, retained by the paired binding.
  wing: { ...base.wing, color: 0x392e2c, sheen: 0x645651,
    primaryWidth: .102, secondaryWidth: .078, secondaryLen: [.31, .217] },
  shading: { ...base.shading, under: .76, flank: .74, goldAmount: .16 },
  looks: {
    ...base.looks,
    body: look('body', { base: 0x172421, tip: 0x46534a, iri: 0x54934d, iriStrength: .19 }),
    // Cool roots and muted tips balance the green canopy bounce on the belly.
    // Keep the warmer bronze sheen on the sides, below the emerald breast.
    belly: look('belly', { base: 0x484656, tip: 0x90869a, iri: 0x727775, iriGraze: 0x837c68, iriStrength: .016,
      vaneSoftness: .94, toneVariation: .085 }),
    flank: look('flank', { base: 0x333b3b, tip: 0x636655, iri: 0x647942, iriGraze: 0x886432, iriStrength: .08,
      vaneSoftness: .97, toneVariation: .08 }),
    down: look('down', { base: 0x252425, tip: 0x4c4a47 }),
    back: look('back', { base: 0x152922, tip: 0x426240, iri: 0x40ae75, iriGraze: 0x8a893c,
      iriStrength: .46, iriPower: 8, jitter: .4 }),
    scapular: look('scapular', { base: 0x172521, tip: 0x40563a, iri: 0x49b47b, iriGraze: 0x888046,
      iriStrength: .38, jitter: .42 }),
    covert: look('covert', { base: 0x16201c, tip: 0x354e3d, iriStrength: .32 }),
    wingCovert: look('wingCovert', { base: 0x212322, tip: 0x43483e, iri: 0x509461, iriStrength: .21 }),
    collar: look('collar', { base: 0x101e1e, tip: 0x304936, iri: 0x389956, iriGraze: 0x586c3c,
      iriStrength: .245, iriPower: 9, jitter: .55, sparkle: .42 }),
    head: look('head', { base: 0x0e1715, tip: 0x293c36, iriStrength: .32 }),
    gorget: look('gorget', { base: 0x110f13, tip: 0x362732, iri: 0x8734ff, iriGraze: 0xb02972,
      iriAlign: .76, iriAim: [0, -.14, 1], jitter: .34, iriStrength: 1.7, iriPower: 8.4 }),
    crown: look('crown', { base: 0x091618, tip: 0x133a3d, iri: 0x26cabb, iriGraze: 0x2472be,
      iriAlign: .7, iriAim: [0, .25, 1], jitter: .38, iriStrength: 1.38, iriPower: 8, sparkle: .35 }),
  },
  // Soften the breast boundary. Leave postocular whites, mask and chin distinct.
  tracts: base.tracts.map(t => {
    if (t.name === 'belly') return { ...t, region: { kind: 'band', s: [0, 3.92], phi: [0, .43], soft: .8 } }
    if (t.name === 'collar') return { ...t, region: { kind: 'blob', at: [4.64, 0], r: [.77, .44], soft: .85 } }
    if (t.name === 'gorget') return { ...t, region: { kind: 'blob', at: [6.38, 0], r: [1.34, .26], pow: 2.55, soft: .17 } }
    return t
  }),
}
