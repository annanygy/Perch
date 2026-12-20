import { flightPath } from './wing-adapter.mjs'
import { adaptLens } from './lens.mjs'
import fs from 'node:fs/promises'

// Keep upstream files byte-identical. The long-running host owns the flight
// schedule and retires expired food memories, even after days on the desktop.
const adaptations = {
  // Register both joints before the skeleton and its inverse binds are built.
  'hop.ts': [
    '  get busy() {', `  get supportX() {
    return this.phase === 'air' && this.mind.t - this.t0 >= this.dur / 2 ? this.x1 : this.x;
  }

  get busy() {`,
  ],
  'rig.ts': [
    "import * as THREE from 'three';", "import * as THREE from 'three';\nimport { addDigits } from '../../../../Habitat/digits';",
    'for (let i = 0; i < 4; i++) add(`toe.${side}.${i + 1}`, `foot.${side}`, foot);', 'addDigits(add, side, foot, L);',
  ],
  'plumageGeometry.ts': [
    "import type { FeatherLook, Region, Species } from './species';",
    "import type { FeatherLook, Region, Species } from './species';\nimport { underpartLook } from '../../../../Habitat/mountaingem';",
    'specFromLook(look, rng, shade, gold, sh.gold, glit)',
    'specFromLook(underpartLook(species, look, sj, phi), rng, shade, gold, sh.gold, glit)',
    'const look = lookAt(species, g.s, phi);',
    'const look = underpartLook(species, lookAt(species, g.s, phi), g.s, phi);',
    // Let soft tracts share a pigment range and fray their vane tips
    // independently of the upstream 'loose' placement and tilt controls.
    'const j = (0.8 + rng() * 0.4) * shade;',
    `const variation = look.toneVariation ?? .2;
  const j = (1 - variation + rng() * (2 * variation)) * shade;`,
    // Negative channel leaves Feather's ordinary contour hinge intact.
    'channel: look.channel ===', 'channel: look.vaneSoftness != null ? -1 : look.channel ===',
    'loose: look.loose ?? 0,', 'loose: look.vaneSoftness ?? look.loose ?? 0,',
    // Share the neck field on both sides of the loft when the bill is
    // tucked back. Binding the whole dorsal vane at its root leaves holes.
    's < loft.species.throat[0] - 1.1 || Math.cos(a) < -0.5',
    's < loft.species.throat[0] - 1.1 || (Math.cos(a) < -0.5 && (s < 4.1 || s > 7.4))',
    // Allow extra feather depth over the turning nape without thinning
    // the orbital ring or changing the exterior contour.
    'p.copy(sfc.p).addScaledVector(sfc.n, -inset);',
    `const nape = smoothstep(4.5, 5.8, s) * (1 - smoothstep(6.9, 7.7, s)) * smoothstep(.24, .78, -Math.cos(ang));
      p.copy(sfc.p).addScaledVector(sfc.n, -inset - .009 * nape);`,
  ],
  'parts.ts': [
    "import * as THREE from 'three';", "import * as THREE from 'three';\nimport { digits, pad, tipAngle, curlWeights } from '../../../../Habitat/digits';",
    'const rt = 0.0085;', 'const rt = pad;',
    'smoothstep(0.78, 1, t) * 0.012', 'smoothstep(0.76, 1, t) * 0.0072',
    `const fwd = sp.legs.toe / (Rp + rt);
    toe(1, -0.12, fwd * 0.95, 0, -0.03 * sg);
    toe(2, -0.12, fwd * 1.1, 0, 0.002 * sg);
    toe(3, -0.12, fwd * 0.98, 0, 0.034 * sg);
    toe(4, 0.05, -fwd * 0.8, 0, -0.006 * sg);`, 'digits.forEach((d, j) => toe(j + 1, d.start, tipAngle(d, sp.legs), 0, d.x * sg));',
    '        tube(pts, (t) => {', '        curlWeights(tube(pts, (t) => {',
    '}, new THREE.Vector3(1, 0, 0), 7),', '}, new THREE.Vector3(1, 0, 0), 7), pts.length),',
    'const bi = this.rig.index(bone);', `const bi = this.rig.index(bone);
    const curl = gg.getAttribute('curl');
    const end = curl ? this.rig.index('distal.' + bone) : 0;`,
    'this.si.push(pick ? this.rig.index(pick(q)) : bi, 0, 0, 0);',
    'this.si.push(pick ? this.rig.index(pick(q)) : bi, end, 0, 0);',
    'this.sw.push(1, 0, 0, 0);', `const w = curl ? curl.getX(i) : 0;
      this.sw.push(1 - w, w, 0, 0);`,
    't > 0.78 ? lerp(0.75, 0.08, (t - 0.78) / 0.22) : 1 + 0.12 * Math.sin(t * 22)',
    't > 0.72 ? lerp(0.61, 0.05, (t - 0.72) / 0.28) : (1 + 0.12 * Math.sin(t * 28)) * (1 - 0.3 * t)',
    'new THREE.Color(0x77777c)', 'new THREE.Color(0x525257)',
    // Corneal reflections should follow sky irradiance, including at night.
    'smoothstep(0.93, 0.86, vEyeCos)', '(1.0 - smoothstep(0.86, 0.93, vEyeCos))',
    'vec3(0.003, 0.0035, 0.006)', 'vec3(0.012, 0.0065, 0.003)',
    'Rw.xz / (Rw.y + 0.45)', 'Rw.xz / max(Rw.y + 0.45, 0.1)',
    'totalEmissiveRadiance += vec3(0.8, 0.95, 0.85) * gaps * up * 0.55;',
    'reflectedLight.indirectSpecular += (irradiance + iblIrradiance) * RECIPROCAL_PI * gaps * up * 0.24;',
  ],
  // Scalar channels are reset by Pose.reset. Ease the turn down the neck
  // before either FK pass. Share more displacement with the broad base,
  // keeping the sum at one so the bill still meets its chosen target.
  'pose.ts': [
    'reachRoll = 0;', 'reachRoll = 0;\n  groomTurn = 0;',
    'const solveNeck = () => {', 'const solveNeck = (curl: number) => {',
    'qA.copy(I).slerp(qRel, n1);', 'qA.copy(I).slerp(qRel, n1 + .34 * curl);',
    'qB.copy(I).slerp(qRel, n2);', 'qB.copy(I).slerp(qRel, n2 - .08 * curl);',
    'qHead.setFromEuler(e);\n    solveNeck();', 'qHead.setFromEuler(e);\n    solveNeck(p.groomTurn);',
    'qHead.slerp(qAim, w);\n      solveNeck();', 'qHead.slerp(qAim, w);\n      solveNeck(p.groomTurn);',
    'multiplyScalar(0.22).applyQuaternion(qC)', 'multiplyScalar(.22 + .38 * p.groomTurn).applyQuaternion(qC)',
    'multiplyScalar(0.3).applyQuaternion(qC)', 'multiplyScalar(.30 - .12 * p.groomTurn).applyQuaternion(qC)',
    'multiplyScalar(0.48).applyQuaternion(qC)', 'multiplyScalar(.48 - .26 * p.groomTurn).applyQuaternion(qC)',
  ],
  // Keep the original bout clock, spot changes, random stream and wing
  // sequence. Fit the contact and jaw excursion to the mountain-gem bill.
  'preen.ts': [
    "import type { Pose } from '../pose';",
    "import type { Pose } from '../pose';\nimport { flankSpots, groomingAxis, settleCrown } from '../../../../../Habitat/grooming';",
    `const SPOTS: [number, number][] = [
  [0.44, -0.5],
  [0.52, -0.25],
  [0.38, -0.65],
];`, 'const SPOTS = flankSpots;',
    'const d = this.d.copy(this.billDir);\n    d.x *= sg;',
    'const d = this.d.copy(groomingAxis(this.billDir, this.spot, sg));',
    'this.d.copy(this.billDir).setX(this.billDir.x * sg)', 'this.billDir',
    'headRoll = 1.2;', 'headRoll = 1.33;',
    'tipOff = 0.03;', 'tipOff = .024;',
    'nib * 0.014', 'nib * .008',
    // Open about the feather. Move the upper mandible slightly off the
    // flank as the lower rotates inward, instead of driving it through skin.
    'a.z += nib2 * 0.006;', `const gape = (.04 + .07 * (.5 + .5 * Math.sin(ph + .6))) * work * burst;
    a.x += sg * .065 * gape;
    a.z += nib2 * 0.006;`,
    'p.jaw += (0.1 + 0.16 * (0.5 + 0.5 * Math.sin(ph + 0.6))) * work * burst;', 'p.jaw += gape;',
    'turn * 0.8', 'turn * .58',
    'p.nict += 0.45 * work;', 'p.nict += .16 * work;',
    'p.fluff += 0.04 * twist;', 'p.fluff += .02 * twist; settleCrown(p, turn);',
  ],
  // Perch chooses whole behaviours. Keep spontaneous blinks, tongue
  // flicks, wing settling, throat movements and explicit actor commands.
  'startle.ts': [
    // Posture already lifts the head with arousal. A second lift while
    // the trunk crouches overextends the neck after releasing a pinned bill.
    'p.headShift.y += 0.02 * sleek * s;', `const brace = Math.min(1, 2 * sleek * s);
    p.headShift.y -= Math.max(0, p.headShift.y - .009) * brace;
    p.headStabil *= 1 - .7 * brace;`,
  ],
  'mouth.ts': [
    `    if (calm && m.t >= this.nextSing && !this.singing) {
      // only when nothing is going on; otherwise ask again in a while
      if (m.arousal < 0.42 && this.flicks.length === 0) this.sing(m, rand(m.rng, 1.1, 2.4));
      else this.nextSing = m.t + rand(m.rng, 4, 9);
    }`, '',
  ],
  'ruffle.ts': [
    'if (m.arousal < 0.7) this.trigger(m);', "if (m.arousal < 0.7) this.trigger(m, 'throat');",
  ],
  'forage.ts': [
    'let seed = this.seed(m);',
    'for (const [key, expires] of this.ignore) if (expires <= t) this.ignore.delete(key);\n    let seed = this.seed(m);',
  ],
  'flee.ts': [
    'if (!m.quiet && m.t >= this.nextAt && !m.eating && m.freeze <= 0) this.start();', '',
    'this.side = m.rng() < 0.5 ? 1 : -1;',
    'this.side = this.escapeSide || (m.rng() < 0.5 ? 1 : -1);',
  ],
  // Habitat/gnats owns recruitment and wild steering. Retain the upstream
  // integrator, wing animation, carry and swallow code, including tame darts.
  'insects.ts': [
    'around: () => THREE.Vector3) {', 'around: () => THREE.Vector3, random: () => number) {',
    'let nextAt = 10 + Math.random() * 3;', '',
    `if (t > nextAt && gnats.length === 0) {
        spawn();
        nextAt = t + 20 + Math.random() * 20;
      }`, '',
    '    spawn,', '    spawn, swarm: gnats,',
    'const c = around();', 'if (gnats.length >= (tame ? 5 : 3)) return -1;\n    const c = around();',
    'yaw: 0,\n    });', 'yaw: 0,\n    });\n    return nextId - 1;',
    'life: tame ? 16', 'life: tame ? 5',
    'else if (g.age > g.dartAt)', 'else if (g.tame && g.age > g.dartAt)',
    'Math.random() < 0.75', 'random() < g.evasion',
    // The default startle handler retires prey as if swallowed. Let a released
    // gnat escape first. An actual swallow already in progress stays final.
    'swallowed(id: number) {', `scatter(id: number) {
      for (const g of gnats) {
        if (g.swallowAt >= 0 || !(g.state === 'carried' || (g.state === 'fly' && g.id === id))) continue;
        g.state = 'fly';
        g.age = g.life;
        g.obj.scale.setScalar(1);
        for (const w of g.wings) w.visible = true;
      }
    },
    swallowed(id: number) {`,
  ],
  'branch.ts': [
    "group.name = 'fuzz';", "group.name = 'fuzz'; group.userData.feltHeight = FUZZ_H;",
    // fn and fh are bounded by one. The non-moss height is at most
    // (.25 + .9 * (.7 + .5)) * .3 = .399, moss at most 1.05.
    // Leave a margin, and preserve neighbouring alpha for fwidth.
    '             float green = smoothstep(0.004, 0.03, diffuseColor.g - max(diffuseColor.r, diffuseColor.b) * 0.9);',
    '',
    '             // strands wander as they rise, so each one curls',
    `             float green = smoothstep(0.004, 0.03, diffuseColor.g - max(diffuseColor.r, diffuseColor.b) * 0.9);
             if (uH > .401 + .651 * green || vGrip <= 0.) {
               diffuseColor.a = 0.;
             } else {`,
    '           }\n           #include <alphatest_fragment>',
    '             }\n           }\n           #include <alphatest_fragment>',
  ],
  // r187 only hints on Oculus. The scene target opts in: each frame
  // clears both attachments and uses only their resolved textures later.
  // Do not invalidate any other buffers (wire, shadow, screen).
  'three.module.js': [
    'if ( supportsInvalidateFramebuffer === true ) {',
    'if ( supportsInvalidateFramebuffer === true || renderTarget.storeMultisampledDepthBuffer === false ) {',
  ],
  'post.ts': [
    // Orbiting a frozen wing or requesting a thumbnail must not advance
    // focus easing. Follow changes in camera distance at the held offset.
    'let focusDist = 3.3;', 'let focusDist = 3.3, focusTime = NaN, heldOffset = 0;',
    'focusDist += (-tmp.z - focusDist) * 0.15;',
    `if (t !== focusTime) {
        focusDist += (-tmp.z - focusDist) * 0.15;
        heldOffset = focusDist + tmp.z;
        focusTime = t;
      } else {
        focusDist = heldOffset - tmp.z;
      }`,
    'depthTexture: depth,', 'depthTexture: depth, storeMultisampledDepthBuffer: false,',
    // Rebuild the two multisampled framebuffers when changing AA in place.
    'sceneRT.setSize(W, H);',
    `if (sceneRT.samples !== opts.samples) {
        sceneRT.dispose();
        sceneRT.samples = opts.samples;
      }
      sceneRT.setSize(W, H);`,
    // The grade resolves the linear-filtered larger targets to the canvas.
    // Address the half-size depth gather and drawing in internal pixels.
    'vec2 q = gl_FragCoord.xy * 0.5 - 0.75;', 'vec2 q = vUv * uRes * 0.5 - 0.75;',
    'vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y)', 'vec2(vUv.x, 1.0 - vUv.y) * uRes',
  ],
}

// Node geometry tests and the real app share the same bind poses and
// weights. Only the release build needs the entire environment.
export function adaptFeather(build, applied = new Set(), stageProbe = '') {
  build.onLoad({ filter: /\/(?:three\.module\.js|(?:branch|pose|preen|startle|mouth|ruffle|forage|flee|insects|post|rig|parts|plumageGeometry|hop)\.ts)$/ }, async ({ path }) => {
    const name = path.split('/').pop(),
      edits = adaptations[name]
    let input = await fs.readFile(path, 'utf8')
    if (name === 'flee.ts') input = flightPath(input)
    if (name === 'post.ts') input = adaptLens(input)
    for (let i = 0; i < edits.length; i += 2) {
      if (input.split(edits[i]).length !== 2) throw Error('Upstream changed: ' + name + ' at ' + edits[i].slice(0, 80))
      input = input.replace(edits[i], edits[i + 1])
    }
    if (name === 'insects.ts') {
      if (input.split('Math.random()').length !== 11) throw Error('Upstream changed: insect randomness')
      input = input.replaceAll('Math.random()', 'random()')
    }
    if (name === 'post.ts' && stageProbe) {
      const anchor = 'gradeMat.uniforms.uTime.value = t;'
      if (input.split(anchor).length !== 2) throw Error('Missing stage probe anchor')
      input = input.replace(anchor, () => anchor + '\n' + stageProbe)
    }
    applied.add(name)
    return { contents: input, loader: path.endsWith('.js') ? 'js' : 'ts' }
  })
}

export function verifyAdapters(applied) {
  if (applied.size !== Object.keys(adaptations).length) throw Error('Some adaptations are missing')
}
