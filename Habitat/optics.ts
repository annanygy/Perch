import { ShaderChunk, type MeshStandardMaterial } from 'three'

// The upstream vertex path already skins the platelet normals and turns
// them with feather lift. Evaluate the half-vector in that same view space.
// Reuse Three's already shadowed direct light rather than sampling a shadow
// map again. Light is accumulated in linear RGB before grading.
const directional = /* glsl */ `
{
  vec3 L = directLight.direction;
  vec3 H = L + geometryViewDir;
  H *= inversesqrt(max(dot(H,H), 1e-6));
  float nl = max(dot(plate, L), 0.);
  float nh = clamp(dot(plate,H) + micro, 0., 1.);
  float hv = clamp(dot(geometryViewDir,H),0.,1.);
  // The peak moves toward shorter wavelengths at oblique incidence.
  vec3 band = mix(vIri2.rgb, vIri.rgb, smoothstep(.57, .98, hv));
  float gain = 1. / (1. + sharpness * (1. - nh));
  reflection += band * directLight.color * (nl * gain * gain);
}
`

// Vane-local coverage, independent of motion and screen coordinates.
// Keep dense roots. Toward the free edge use the existing barb pattern,
// converging to its average once individual strands are subpixel.
const underparts = /* glsl */ `
  if (vFData.y < -.5) {
    float fringe = smoothstep(.39, 1., max(au, v));
    float fibres = mix(strand * (.55 + .45 * h), .39, lod);
    // A flat coat needs overlap. Reveal more separate strands as it lifts.
    float lift = smoothstep(.06, .4, vFData.z);
    diffuseColor.a *= 1. - fringe * mix(.52, 1., lift) * (.60 - .51 * fibres);
  }
`

// Estimate the shadow of the row above in feather coordinates. The upstream
// cover value already moves toward the root as the vane lifts. Keep the
// exposed centre bright and fade the finer relief before it aliases.
const vaneRelief = /* glsl */ `
  if (!flight) {
    float lift = smoothstep(.04, .38, vFData.z);
    float shoulder = au * au;
    // Lift exposes the root, but the side of the vane is still cupped.
    float contact = mix(cover, vIri2.a, .58 * lift) + .025 * (fract(rnd * 13.1) - .5)
                  + .055 * shoulder + .035 * u * (rnd - .5);
    float shade = 1. - smoothstep(contact - .13, contact + .105, v);
    float tucked = smoothstep(.48, .96, au) * (1. - smoothstep(.58, .95, v));
    shade = max(shade * (1. - .42 * lift), .67 * tucked);
    float depth = scallop ? .53 : mix(.24, .085, plush);
    float occlusion = 1. - depth * shade;

    // Sub-strands share the existing curved barb direction but have a
    // different phase and taper on each barb. fw is its screen footprint.
    float frequency = 1.56;
    float resolved = 1. - smoothstep(1.05, 3., fw * frequency);
    float bend = sin(v * 12. + rnd * 36. + u * 3.);
    float vein = cos(arg * frequency + v * (14. + 18. * h) + 1.6 * bend + 5. * h2);
    float fibre = (resolved * vein + 1.12 * (1. - lod) * bend * (h2 - .5)) * strand;
    float textureGain = scale ? .39 : mix(.25, .12, plush);
    float relief = 1. + textureGain * fibre;
    if (scallop) relief += .085 * bare * (1. - shade) * (1. - lift);
    diffuseColor.rgb *= occlusion * relief;
    fIriMask *= occlusion * relief;
  }
`

const inputs = /* glsl */ `
  vec3 plate = normalize(vIriN + vec3(0., 0., .00001));
  vec3 reflection = vec3(0.);
  float micro = (fBarbRand - .5) * fTilt * .22;
  float sharpness = vIri.a * 32. * mix(2.8, 1.4, fSoft);
`

const reflected = /* glsl */ `
  float nv = clamp(dot(plate,geometryViewDir) + micro,0.,1.);
  float broad = 1. / (1. + sharpness * .32 * (1. - nv));
  // Only the throat scales (channel 1) turn from wine red to violet.
  bool gorget = vFData.y > .5 && vFData.y < 1.5;
  float bandMix = gorget ? smoothstep(.67, .987, nv) : smoothstep(.42, .94, nv);
  vec3 skyBand = mix(vIri2.rgb, vIri.rgb, bandMix);
  float warm = clamp(.45 - fBarbHue, 0., .4) * fSoft;
  skyBand = mix(skyBand, skyBand.g * vec3(1.05, 1., .32), warm);
  // The diffuse sky subtends a larger solid angle than the sun. Body
  // tracts have a wider response than the dark-backed display scales.
  float skyGain = gorget ? 1.75 : mix(.31, 1.25, fSoft);
  vec3 skyReturn = skyBand * ambient * broad * broad * skyGain * uFlash;
  vec3 sunReturn = reflection * mix(.53, .40, fSoft) * uGlint;
  float gain = 4. * vBase.a * smoothstep(0., .35, nv);
  // uFlash tracks the smoothed sun (.065 at night, 1 at noon). Attenuate
  // both structural returns before peak compression, leaving pigment intact.
  if (gorget) gain *= mix(.62, 1., smoothstep(.08, .55, uFlash));
  vec3 peak = (sunReturn + skyReturn) * gain;
  float weight = gain * fIriMask / (1. + max(max(peak.r,peak.g),peak.b) / .78);
  reflectedLight.indirectSpecular += skyReturn * weight;
  reflectedLight.directSpecular += sunReturn * weight;
  reflectedLight.indirectDiffuse += vec3(.55,.6,.75) * fEdge * ambient * .22;
`

// Checked against the pinned r187 shader. Fail loudly on an upstream change.
function between(src: string, start: string, end: string, body: string) {
  const i = src.indexOf(start), j = src.indexOf(end, i + start.length)
  if (i < 0 || j < 0) throw Error('Unexpected feather shader layout')
  return src.slice(0, i) + body + src.slice(j)
}

export function plumageShader(src: string) {
  const lights = ShaderChunk.lights_fragment_begin
  const pos = lights.indexOf('RE_Direct(', lights.indexOf('getDirectionalLightInfo('))
  const tail = 'reflectedLight.indirectSpecular *= blade'
  if (pos < 0 || !src.includes(tail) || !src.includes('#include <lights_fragment_begin>'))
    throw Error('Directional lighting hook missing')
  const coverage = 'diffuseColor.a = mix(fine, far, lod);'
  if (src.split(coverage).length !== 2) throw Error('Missing contour feather coverage')
  src = src.replace(coverage, coverage + underparts)
  const maskEnd = 'fSoft = (flight || scale)'
  if (src.split(maskEnd).length !== 2) throw Error('Missing contour feather reflection mask')
  src = src.replace(maskEnd, vaneRelief + maskEnd)
  const lit = lights.slice(0,pos) + directional + lights.slice(pos)
  // Reduce the ordinary white specular term first. Do not damp the new
  // coloured return with the old neutral-specular gain.
  const clean = between(src, '  vec3 nI = normalize(vIriN', '  // downy edge light:',
    '  vec3 V = geometryViewDir; vec3 ambient = (irradiance + iblIrradiance) * RECIPROCAL_PI;\n')
  const end = clean.indexOf(';',clean.indexOf(tail)) + 1
  return (clean.slice(0,end) + '\n{' + reflected + '}\n' + clean.slice(end))
    // Coverage and roughness derivatives are already evaluated. No MSAA
    // sample (or single-sample fragment) survives zero coverage.
    .replace('#include <lights_fragment_begin>', 'if (diffuseColor.a <= 0.) discard;\n' + inputs + lit)
}

export function fitOptics(material: MeshStandardMaterial) {
  const previous = material.onBeforeCompile, key = material.customProgramCacheKey()
  material.customProgramCacheKey = () => key + '-plume17'
  material.onBeforeCompile = (shader, renderer) => {
    previous.call(material, shader, renderer)
    shader.fragmentShader = plumageShader(shader.fragmentShader)
  }
}
