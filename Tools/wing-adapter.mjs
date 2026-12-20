import { createHash } from 'node:crypto'

// Keep Flee's event times, gaze, feet and tail. Its two
// transitions are the clock input for the shared wing solver. Never run
// the old random blade override (including its calls to Math.random).
export function flightPath(source) {
  if (createHash('sha256').update(source).digest('hex') !==
      '3c773c65dc045994692600d1e82591245fbe945d8eb9eb1b504341ff872d0ac7')
    throw Error('Check the upstream flight layers before adapting flee.ts')
  return source
    .replace(/^import .*from '\.\.\/wingBlur';\n/m, '')
    .replace(/^const BLUR = .*\n/m, '')
    .replace(/  \/\/ made up front.*\n  private blur: WingBlur;/, `  get wingLead() {
    return this.phase === 'ready' ? this.mind.t - this.t0 - this.dur : 0;
  }
  get wingLanding() {
    return this.phase === 'land' ? this.mind.t - this.t0 : 0;
  }
  get coasting() {
    // Wake a full maximum simulation interval before reappearing.
    return this.gone && this.t0 + this.dur - this.mind.t > .24;
  }
  readonly pushOff = new THREE.Vector3();
  private readonly launchSlope = 1.8;
  get lateral() {
    if (this.phase === 'ready') return this.side * smoothstep(-.15, -.035, this.wingLead);
    const u = (this.mind.t - this.t0) / this.dur;
    if (this.phase === 'takeoff') return this.side * (1 - smoothstep(.12, .68, u));
    if (this.phase === 'approach') return -this.side * (1 - smoothstep(.1, .82, u));
    return 0;
  }
  get freedom() {
    if (this.phase === 'brake') return 1 - smoothstep(.79, 1, (this.mind.t - this.t0) / this.dur);
    return this.phase === 'takeoff' || this.phase === 'approach' ? 1 : 0;
  }`)
    // Start approach at u=0 in this very step. Waiting until the next
    // frame would put the default planted feet several body lengths away.
    .replace('const u = clamp(', 'let u = clamp(')
    .replace("case 'away': {", "case 'away': {\n        p.grip = 0;")
    .replace(/          root.position.copy\(this.far\);\n          root.visible = true;\n(          this.go\('approach'.*\n)        }\n        break;/,
      '$1          u = 0;\n        } else break;\n        // Fall through to initialise the full return pose.')
    .replace("if (u >= 1) this.go('brake'", "root.visible = true;\n        if (u >= 1) this.go('brake'")
    // An initial leg impulse and bounded acceleration replace the cubic
    // departure. The flight controller now handles settling, not a sine.
    .replace('0.35 * u + 7.5 * u * u * u', 'this.launchSlope * u + 4.4 * u * u')
    .replace("this.go('takeoff', 0.27);", `this.go('takeoff', 0.27);
          this.pushOff.copy(this.out).multiplyScalar(this.launchSlope / this.dur);`)
    .replace('p.grip = 1 - smoothstep(0, 0.15, u);', 'p.grip = 0;')
    .replace('p.bodyShift.y += 0.03 * smoothstep(0, 0.3, u);', `const push = smoothstep(0, 0.3, u);
        p.bodyShift.y += lerp(-.04, .03, push);
        p.bodyShift.z += .02 * (1 - push);
        p.headShift.y -= .012 * (1 - push);`)
    .replace('p.tailFan += 0.8;', 'p.tailFan += lerp(.35, .8, push);')
    .replace('p.tailPitch -= 0.25;', 'p.tailPitch -= lerp(.12, .25, push);')
    .replace('1 - Math.pow(1 - u, 3)', '1 - Math.pow(1 - u, 2.35)')
    .replace('const down = smoothstep(0.6, 1, u);', 'const down = smoothstep(.45, .98, u);')
    .replace(/^        root.position\.[xy] \+= .*Math.sin.*\n/gm, '')
    .replace(/        spread = 0\.42[^]*?(?=        if \(u >= 1\))/, '        p.grip = 1 - smoothstep(-.035, 0, this.wingLead);\n')
    .replace(/^ +(?:this\.blur|(?:let )?(?:spread|blur|tilt) = |for .*p\.wing\[s\]\.lift).*\n/gm, '')
    .replace(/    \/\/ now and then a frame[^]*?(?=    this.hop.follow)/, '')
}
