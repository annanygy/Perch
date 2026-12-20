// Scene integration adapted from Theo Tillberg's Codevember 12 (MIT).
import * as T from 'three'
import { createBird, type GazeLayer, type HopLayer, type ForageLayer } from '../ThirdParty/Feather/src/bird'
import { createBackdrop } from '../ThirdParty/Feather/src/env/backdrop'
import { GRIP_X, loadBranch, PERCH_RANGE, perchFrames } from '../ThirdParty/Feather/src/env/branch'
import { createSway } from '../ThirdParty/Feather/src/env/sway'
import { createPost } from '../ThirdParty/Feather/src/post'
import { createSeeds } from '../ThirdParty/Feather/src/seeds'
import { createInsects } from '../ThirdParty/Feather/src/insects'
import { createAmbient } from '../ThirdParty/Feather/src/ambient'
import { damp, mulberry32 } from '../ThirdParty/Feather/src/bird/util'
import branchBytes from '../ThirdParty/Feather/public/branch.glb'
import { forestCache, layerMode, type FieldPass } from './hybrid'
import { prepareFelt } from './felt'
import { fitBranchHairs } from './branchHairs'
import { uploadBranch } from './branchTextures'
import { grove, type BakeLeaves } from './grove'
import { createGnats } from './gnats'
import { Ecology } from './ecology'
import { createVisitor } from './visitor'
import { mountainGem } from './mountaingem'
import { createFeet } from './feet'
import { fitVitality } from './vitality'
import { fitOptics } from './optics'
import { featherPalette } from './palette'
import { createWingbeat } from './wingbeat'
import { createNectarFlight } from './nectar'
import { demonstration, Orbit, plumage } from './presentation'
import { studies } from './study'
import { releasePose } from './recovery'
import { Decisions, type Choice } from './decisions'
import { flowerID, sites } from './memory'
import type { Stimulus } from './senses'
import { maintenance } from './maintenance'
import { Approach, defaults, Life, sky, hourNow, renderPlan, fps, clamp, smooth } from './cycle.ts'

const send = (type: string, payload: Record<string, unknown> = {}) => {
  window.webkit?.messageHandlers.perch.postMessage({ type, ...payload })
}
function report(error: unknown) {
  const message = String(error instanceof Error ? error.message + ' ' + error.stack : error).slice(0, 1400)
  console.error(message)
  send('error', { message })
}
window.addEventListener('unhandledrejection', (e) => report(e.reason))
window.addEventListener('error', (e) => report(e.message))
const canvas = document.querySelector<HTMLCanvasElement>('#forest')!
const state = { ...defaults, ...window.initial }

async function start() {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    // Only the full-screen grade and depth-independent study marks reach
    // the canvas. The scene, drawing and shadow targets own their depth.
    depth: false,
    alpha: false,
    powerPreference: 'low-power',
  })
  const gl = renderer.getContext() as WebGL2RenderingContext
  renderer.debug.onShaderError = (ctx, program, vert, frag) => {
    throw new Error(
      [ctx.getProgramInfoLog(program), ctx.getShaderInfoLog(vert), ctx.getShaderInfoLog(frag)].join(' '),
    )
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    report('WebGL context lost')
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.outputColorSpace = T.SRGBColorSpace
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(39, 1, 0.02, 96)
  const maxSide = Math.min(renderer.capabilities.maxTextureSize, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))
  const sampleCounts = (format: number) => Array.from(
    gl.getInternalformatParameter(gl.RENDERBUFFER, format, gl.SAMPLES) as Int32Array)
  const depthSamples = sampleCounts(gl.DEPTH_COMPONENT24)
  const supported = sampleCounts(gl.RGBA16F).filter(n => depthSamples.includes(n))
  const targets = { samples: 0 }
  const post = createPost(renderer, targets) as ReturnType<typeof createPost> & FieldPass & { bakeLeaves: BakeLeaves }
  post.setToneMapping(T.NeutralToneMapping)
  post.endDrawing()
  const tint = post.grade
  tint.uGrain.value = 0.012
  tint.uContrast.value = 0.93
  tint.uSat.value = 1.0
  tint.uVignette.value = 0.21
  tint.uGamma.value.set(1.025, 1.045, 1.04)
  const wood = grove(scene, post.bakeLeaves)
  const cache = forestCache(post, wood, renderer.extensions.has('EXT_color_buffer_float'))
  const env = new T.Scene(),
    back = createBackdrop()
  back.material.uniforms.uEnv.value = 1
  env.add(back.mesh)
  const pm = new T.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(env, 0.02).texture
  pm.dispose()
  back.material.dispose()
  back.mesh.geometry.dispose()
  const skyLight = new T.HemisphereLight(0xfff7ef, 0x544544, 1)
  const key = new T.DirectionalLight(0xffead3, 2.4),
    rim = new T.DirectionalLight(0xfff7eb, 1.6)
  key.position.set(-1.3, 3.6, 1.65)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.target.position.set(0.21, 0.5, 0)
  key.shadow.bias = -0.00015
  key.shadow.normalBias = 0.025
  key.shadow.radius = 3
  Object.assign(key.shadow.camera, { left: -1.17, right: 1.3, top: 1.18, bottom: -1.24, near: 0.5, far: 8 })
  rim.position.set(-1.9, 1.8, -2.4)
  scene.add(skyLight, key, key.target, rim)
  const branchURL = URL.createObjectURL(new Blob([branchBytes], { type: 'model/gltf-binary' }))
  const branch = await loadBranch(branchURL).finally(() => URL.revokeObjectURL(branchURL))
  uploadBranch(renderer, branch.group)
  const sway = createSway()
  scene.add(branch.group)
  const hairHeight = fitBranchHairs(branch.group)
  sway.use(branch.group)
  const felt = prepareFelt(branch.fuzz, sway.uniforms.uSway.value, GRIP_X)
  if (felt) scene.onBeforeRender = (_renderer, _scene, eye) => felt(eye, cache.stats.mode !== 'full')
  const seed = Math.floor(Math.random() * 2147483647)
  const light = sky(state.light, hourNow())
  let climate = {...light}
  const stored = state.ecosystem?.length === 13 && state.ecosystem.every(v => Number.isFinite(v) && v >= 0 && v <= 1)
    ? state.ecosystem : undefined
  const world = new Ecology(mulberry32(seed ^ 0x6389), light, stored?.slice(0,9))
  const air = world.air
  const visitor = createVisitor(scene, branch.group, sway, world, mulberry32(seed ^ 0x9652))
  const bird = createBird({ species: mountainGem, seed }),
    rider = new T.Group()
  const hop = bird.layer<HopLayer>('hop'),
    gaze = bird.layer<GazeLayer>('gaze')
  const forage = bird.layer<ForageLayer>('forage')
  const blooms = visitor.blossoms
  let bloom = visitor.blossom
  // Stable vector references for the flight solver and the IK overlay.
  // Select one physical tube at launch and follow its deformation to landing.
  const aim = new T.Vector3(), rimPoint = new T.Vector3()
  fitOptics(bird.feathers.contour.material as T.MeshStandardMaterial)
  featherPalette(renderer, bird.feathers.contour)
  const nectar = createNectarFlight(bird, rider, aim, rimPoint)
  const wingbeat = createWingbeat(bird, nectar, key)
  const study = studies(renderer, scene, camera, post, bird, rider, branch.group, aim)
  const view = new Orbit()
  const colors = plumage(bird)
  view.face(state.rear, true)
  colors.select(state.palette, true)
  rider.add(bird.root)
  scene.add(rider)
  hop.homeAfter = [0, 0]
  hop.home = GRIP_X
  bird.root.position.x = GRIP_X
  // The lower, thicker part of the same GLB twig is sheltered. The original
  // upper limit keeps the head clear of the flower stalk.
  const range: [number, number] = [-.78, PERCH_RANGE[1]]
  const perchAt = perchFrames(branch.group, range)
  bird.setPerch(perchAt, range)
  const solveFeet = createFeet(bird, perchAt, sway)
  sway.load(GRIP_X)
  sway.settle()
  bird.mind.on('perch', (e) => {
    sway.push(e.x, e.push, e.side)
    sway.load(e.on ? e.x : null)
  })
  const V = T.Vector3
  const centre = new V(GRIP_X, 0.55, 0),
    head = new V(),
    foot = new V(),
    lookAt = new V(),
    focus = new V()
  const billTip = bird.billTip.bind(bird)
  const seeds = createSeeds(scene)
  const insects = createGnats(createInsects, scene,
    () => new V(GRIP_X, .85, 0), mulberry32(seed ^ 0x71ad))
  const ambient = createAmbient({
    scene,
    camera,
    renderer,
    center: centre,
    dof: () => post.dof,
    passSeed: (p, w) => {
      if (light.dark < 0.6) seeds.spawn(p, w)
    },
  })
  const life = new Life(state.familiar, mulberry32(seed ^ 0x16ac))
  const decisions = new Decisions(life, state.experience)
  decisions.memory.others(stored?.slice(9))
  const care = maintenance(bird, perchAt, sway)
  let saved = decisions.memory.summary(), saveAt = 45
  function saveExperience(force = false) {
    if (!force && life.t < saveAt) return
    saveAt = life.t + 45
    send('ecosystem', {values: [...world.snapshot(), ...decisions.memory.others()]})
    const values = decisions.memory.summary()
    if (!values.some((v, i) => Math.abs(v - saved[i]) > (i === 4 ? .5 : .012))) return
    send('experience', { values })
    saved = values
  }
  const recovery = releasePose()
  const approach = new Approach()
  const escape = Object.assign(bird.layer('flee'), { escapeSide: 0 })
  life.lighting(light.dark)
  let fed = 0,
    ate = 0,
    startles = 0,
    offers = 0,
    autonomous = 0,
    flights = 0,
    frames = 0
  let offered = -1,
    lastFeed = -99,
    lastAction = -99,
    lastPuff = -99,
    pointerMotion = 0,
    branchAt = -10,
    lastWild = -20
  let proximity = 0,
    tracking = false,
    windClock = 0,
    lowMotion = false
  bird.onPick = insects.pick
  bird.onSwallow = insects.swallowed
  bird.mind.on('strike', () => insects.strike())
  bird.mind.on('ate', (e) => {
    if (!insects.owns(e.id) || !life.available) return
    const hand = e.id === offered
    life.eat(hand, .045)
    decisions.swallowed()
    ate++
    if (hand) {
      offered = -1
      fed++
      send('fed', { trust: life.trust })
    }
  })
  bird.mind.on('ruffle', (e) => {
    if (e.kind === 'throat' || bird.away) return
    lastPuff = life.t
    const a =
      Math.atan2(camera.position.x - bird.root.position.x, camera.position.z) +
      (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random() * 0.4)
    const side = new V(Math.sin(a), 0, Math.cos(a))
    const pos = bird.root.getWorldPosition(new V()).addScaledVector(side, 0.16)
    pos.y += 0.25 + Math.random() * 0.21
    ambient.shed(pos, side, Math.random() < 0.54)
  })
  const stabilize = fitVitality(bird, life, () => lowMotion)
  bird.onPose = (pose) => {
    if (nectar.active) {
      nectar.pose(pose)
      wingbeat.steer(pose)
      return
    }
    const activity = decisions.active
    if (activity === 'clean' || activity === 'stretch')
      care.pose(activity, clamp((life.t - automaticAt) / duration), side)
    recovery.apply(pose, life.t)
    if (bird.fleeing) wingbeat.steer(pose)
    if (bird.perched && !bird.busy && !activity && !bird.singing) {
      const balance = wind * (lowMotion ? .24 : 1) * (1-.65*life.drowsy)
      pose.bodyRoll -= .035*balance
      pose.tailFan += .047*Math.abs(balance)
      pose.tailPitch += .022*balance
      pose.fluff += .034*Math.abs(balance)
    }
    const k = life.drowsy
    if (k <= 0.001) return
    pose.lidUpper = T.MathUtils.lerp(pose.lidUpper, 0.91, k)
    pose.lidLower = T.MathUtils.lerp(pose.lidLower, 1, k)
    pose.nict *= 1 - k
    pose.bodyShift.y -= 0.047 * k
    pose.fluff += 0.135 * k
    pose.headPitch = T.MathUtils.lerp(pose.headPitch, -0.24 + 0.014 * pose.breath, k)
    pose.headYaw = T.MathUtils.lerp(pose.headYaw, -0.38, k)
    pose.headRoll = T.MathUtils.lerp(pose.headRoll, 0.15, k)
    pose.jaw *= 1 - k
  }
  const threat = new V(), target = new V(),
    right = new V(),
    front = new V(),
    ndc = new T.Vector2()
  const demo = demonstration(bird, front, {
    home: GRIP_X,
    gnat: p => insects.spawn(p, true),
    flyBy: () => ambient.flyBy(true),
    seed: p => seeds.spawn(p),
  })
  const spherical = new T.Spherical()
  const mouse = new T.Vector2(),
    projected = new V(),
    lens = new T.Vector2()
  const cast = new T.Raycaster(),
    plane = new T.Plane(),
    planePoint = new V(),
    at = new V(),
    lastHit = new V(),
    vel = new V()
  let threatUntil = -1, pointerAt = -20,
    flowerAt = -20
  let paused = false,
    ready = false,
    frameID = 0,
    timer = 0,
    nextAt = 0,
    lastAt = 0,
    lastSignal = 0
  let outW = 1,
    outH = 1,
    phase = 'day',
    askedFPS = 0,
    measured = 0,
    reportFrames = 0
  let desiredHour = hourNow()
  let plan: ReturnType<typeof renderPlan>
  function resize() {
    const w = Math.max(1, innerWidth),
      h = Math.max(1, innerHeight)
    plan = renderPlan(w, h, devicePixelRatio, state.quality, state.graphics, maxSide, supported)
    const { width: W, height: H, innerWidth: rw, innerHeight: rh } = plan
    outW = W
    outH = H
    if (canvas.width !== W || canvas.height !== H) renderer.setSize(W, H, false)
    hairHeight.value = rh
    targets.samples = plan.samples
    post.setSize(rw, rh, 1)
    study.singleSample.value = !plan.samples
    // Shift the scene down by 8% without changing scale. Picking uses this same projection.
    camera.setViewOffset(w, h, 0, -0.08 * h, w, h)
    wood.u.aspect.value = camera.aspect
    cache.resize(rw, rh, plan.samples)
    bird.feathers.fuzz.visible = plan.full
    bird.feathers.contour.castShadow = plan.full
    if (branch.fuzz) branch.fuzz.visible = plan.full
    post.dof.uAperture.value = plan.aperture
    lowMotion = state.subtle
  }
  let reframe = 0
  function cameraFrame(dt: number) {
    colors.update(dt)
    view.update(dt)
    const strength = lowMotion || !state.follow || life.t - pointerAt > 2 ? 0 : 1
    lens.lerp(lookVec.copy(mouse).multiplyScalar(strength), 1 - Math.exp(-dt * 2.3))
    wood.u.drift.value.copy(lens)
    const distance = 1.52 + lens.x * 0.059
    camera.position.set(distance, 0.76 + lens.y * 0.034, 3.05)
    const lift = nectar.framing
    reframe = damp(reframe, clamp((-.14 - hop.x)/.54), 1.9, dt)
    // A near, low flower needs space for the tail below the branch.
    const low = bloom.id === 'spray' ? lift : 0
    const high = bloom.id === 'spire' ? lift : 0
    lookAt.set(GRIP_X + .23 + .1*lift - .43*reframe*(1-lift),
      .32 + .296*lift - .39*low + .15*high - .075*reframe*(1-lift), 0)
    if (view.angle || view.tilt || view.zoom !== 1) {
      spherical.setFromVector3(camera.position.sub(lookAt))
      spherical.theta += view.angle
      spherical.phi -= view.tilt
      // From behind, the tail is much closer to the lens. Keep its tips in frame.
      const rear = (1 - Math.cos(view.angle)) * 0.5
      spherical.radius *= 1 + rear * (0.19 + 0.24 * clamp(state.framing * 2 - 1))
      lookAt.y -= 0.132 * rear * (1 - lift)
      const close = clamp((view.zoom - 1) / 1.6)
      lookAt.x -= 0.23 * close * (1 - lift)
      lookAt.y += 0.34 * close
      camera.position.setFromSpherical(spherical).add(lookAt)
    }
    camera.zoom = view.zoom
    camera.lookAt(lookAt)
    const vertical = (49 - 19*state.framing + lift*Math.max(0, 19*state.framing - 5) + low*6)
      / Math.min(1, camera.aspect * 1.08)
    const span = .395 + .135*reframe*(1-lift)
    const horizontal = T.MathUtils.radToDeg(2*Math.atan(span/camera.aspect))
    camera.fov = Math.min(84, Math.max(vertical, horizontal))
    camera.updateMatrixWorld(true)
    camera.updateProjectionMatrix()
    camera.getWorldDirection(front).negate()
    right.crossVectors(camera.up, front).normalize()
  }
  const lookVec = new T.Vector2()
  function sun(dt: number) {
    const lightGoal = climate
    phase = lightGoal.phase
    for (const key of ['sun', 'mist', 'amber', 'dark'] as const) {
      light[key] = damp(light[key], lightGoal[key], 1.45, dt)
      wood.u[key].value = light[key]
    }
    const { sun: s, amber: a, mist: m, dark: n } = light
    const shade = air.cloud * s
    wood.u.wind.value = wind
    wood.u.cloud.value = shade
    wood.u.haze.value = air.mist
    const arc = Math.sin((lightGoal.t - 12) * Math.PI/12) * s
    const easing = 1 - Math.exp(-dt*1.2)
    key.position.x += (-1.3 + 1.38*arc - key.position.x)*easing
    key.position.y += (2.55 + 1.05*s - key.position.y)*easing
    wood.u.azimuth.value = (key.position.x + 1.3)*.16
    // Under the canopy a broad, diffuse night sky has little directional
    // contrast. The neutral feather base still receives the scene lights.
    bird.plumage.uFlash.value = .065 + .935 * s
    bird.plumage.uGlint.value = .09 + .91 * s
    key.intensity = 0.88 + 1.83 * s + 0.62 * (m + a)
    rim.intensity = 1.12 + 1.0 * s + 1.6 * (m + a) + 0.67 * n
    key.intensity *= 1 - .38*shade
    rim.intensity *= 1 - .22*shade
    skyLight.intensity = .37 + s*.4 + .18*shade
    scene.environmentIntensity = .63 + 1.03*s - .12*shade
    key.color.setRGB(
      0.54 + 0.46 * s + 0.24 * (a + m),
      0.72 + 0.25 * s - 0.18 * a,
      1 - 0.15 * s - 0.55 * a - 0.24 * m,
    )
    key.color.r *= 1-.075*shade
    rim.color.setRGB(0.31 + 0.68 * s + 0.61 * (a + m), 0.77 + 0.23 * s - 0.26 * a, 1 - 0.8 * a - 0.43 * m)
    skyLight.color.setRGB(0.58 + 0.42 * s, 0.85 + 0.15 * s, 1 - 0.09 * s)
    tint.uExposure.value = 0.98 + 0.22 * s + 0.1 * (m + a)
    tint.uWhite.value.set(1 - 0.21 * n + 0.08 * m, 1 - 0.05 * a, 1 + 0.26 * n - 0.13 * a)
    tint.uLift.value.set(0.006 + 0.012 * a, 0.011 + 0.009 * m, 0.018 + 0.018 * n)
    // Fireflies can approach a slow pointer even while the bird sleeps.
    const nearby = state.follow && !lowMotion && life.t - pointerAt < 1.2
    wood.update(life.t, outH, nearby ? target : null, dt)
  }

  // One owner for deliberate actions, including delayed clicks. A flight
  // must return control of the feet before another action can start.
  let intent = '', expires = 0, offerX = 0, intake = 0
  let queuedFlower: string | undefined
  let requestedDark = light.dark
  let dose = 0, probed = false, withdrew = false
  function withdraw() {
    if (nectar.active) {
      withdrew = true
      nectar.interrupt()
    }
  }
  function releaseActivity(reason: 'alarm' | 'night') {
    if (decisions.active === 'stretch' || decisions.active === 'clean') recovery.begin(bird.pose, life.t, true)
    decisions.interrupt(reason, hop.x - GRIP_X)
    hunted = -1
    pointerAt = branchAt = -20
    tracking = false
    saveExperience(true)
  }
  function cancelRequests() {
    insects.scatter(offered)
    intent = ''
    offered = -1
    if (demo.active) demo.toggle()
  }
  function syncLight() {
    climate = sky(state.light, desiredHour)
    requestedDark = climate.dark
    const wasNight = life.night
    life.lighting(requestedDark)
    if (!life.night || wasNight) return
    cancelRequests()
    releaseActivity('night')
    approach.reset()
    withdraw()
    visitor.giveWay()
    // Drop prey without scoring a swallow. Finish a hop or a landing safely.
    if (!nectar.active && !bird.fleeing && (forage.state !== 'idle' || bird.singing || bird.preening)) {
      recovery.begin(bird.pose, life.t)
      bird.mind.emit('startle', { strength: 0 })
    }
  }
  function takeOff(side = 0) {
    const best = decisions.memory.preferred()
    const refuge = (side || Math.abs(air.wind) > .54 || phase === 'dusk') && decisions.memory.safety(0) > 0
    hop.home = refuge ? -.65 : GRIP_X + sites[best]
    escape.escapeSide = side
    const ok = bird.flee()
    escape.escapeSide = 0
    if (ok) flights++
    return ok
  }
  function interrupt(automatic: boolean, side = 0) {
    if (bird.fleeing || (nectar.retreating && withdrew)) return false
    const alarm = life.alarm(automatic)
    if (!alarm) {
      // Cool down repeated launches and trust penalties, never commit
      // a new swallow just because a recent threat was already counted.
      if (!side || life.night || life.recovering || !(nectar.active || offered >= 0 ||
          forage.state !== 'idle' || bird.preening || decisions.active === 'clean' || decisions.preparing)) return false
      life.withdraw()
    }
    if (automatic && alarm && !life.night) send('familiarity', { trust: life.trust })
    cancelRequests()
    releaseActivity('alarm')
    if (alarm) startles++
    lastAction = life.t
    if (nectar.active) {
      withdraw()
      bird.mind.excite(0.85)
      return true
    }
    if (bird.preening || forage.state !== 'idle') recovery.begin(bird.pose, life.t)
    if (alarm && side && !life.night && !hop.busy && takeOff(side)) return true
    // During sleep a credible threat opens the eyes briefly, without
    // randomly hopping off the perch. Cooldown also covers repeated passes.
    const hold = hop.hold
    if (life.night || !alarm) hop.hold = true
    if (automatic && !life.night) {
      threat.copy(target)
      threatUntil = life.t + .32
    }
    bird.startle(life.night ? 0.38 : 0.83)
    hop.hold = hold
    return true
  }
  function feed(x: number) {
    // Place the gnat in front of the bird, even with the camera behind it.
    const offer = bird.root.localToWorld(new V(clamp(x, -0.18, 0.18), 1.01, 0.56))
    const id = insects.spawn(offer, true)
    if (id < 0) return false
    offered = id
    lastFeed = life.t
    offers++
    return true
  }
  function invitation(id?: string) {
    // A click stays bound to that tube even if delayed. The menu can offer
    // another open one if the terminal flower has already been emptied.
    return blooms.find(f => (!id || id === f.id) && f.open && f.charge >= .1)
  }
  function permitted(a: string, id?: string) {
    if (!life.available || bird.fleeing || nectar.active) return false
    if (a === 'sip') return !!invitation(id) && light.dark < .5
    if (a === 'feed') return life.t - lastFeed >= 2.6 && offered < 0
    if (a === 'inspect') return life.t - lastWild >= 1.8
    return true
  }
  function visitFlower(id?: string) {
    const target = blooms.find(f => f.id === id)
    if (!target?.open || !nectar.start()) return false
    bloom = target
    aim.copy(target.nectar)
    rimPoint.copy(target.mouth)
    if (visitor.perched) saveExperience(true)
    visitor.giveWay()
    dose = 0
    probed = withdrew = false
    return true
  }
  function perform(a: string, x = 0, id?: string) {
    if (!permitted(a, id)) return false
    switch (a) {
      case 'feed': return feed(x)
      case 'sip': return visitFlower(invitation(id)?.id)
      case 'visit': return visitor.visit()
      case 'preen': return bird.preen()
      case 'inspect':
        if (insects.spawn() < 0) return false
        lastWild = life.t
        return true
      case 'fly': return takeOff()
      case 'hop': return bird.hopBy(bird.root.position.x < GRIP_X ? 0.21 : -0.21)
      case 'puff':
        bird.ruffle('shake', 0.75)
        return true
      case 'sing': return bird.sing(1.3)
      default: return false
    }
  }
  function occupied() {
    return bird.busy || bird.singing || offered >= 0 || !!decisions.active
  }
  function issue(a: string, x = 0, id?: string) {
    if (a === 'startle') return state.viewer && interrupt(false)
    if (!permitted(a, id)) return false
    if (demo.active) demo.toggle()
    if (occupied() && a !== 'inspect' && a !== 'visit') {
      if (a !== 'feed' && a !== 'fly' && a !== 'sip') return false
      if (intent === 'fly' && a !== 'fly') return false
      intent = a
      queuedFlower = a === 'sip' ? invitation(id)?.id : undefined
      offerX = x
      expires = life.t + 5.6
      return true
    }
    const ok = perform(a, x, id)
    if (ok) {
      decisions.interrupt('request', hop.x - GRIP_X)
      life.disturb(0.1)
      lastAction = life.t
    }
    return ok
  }
  function action(a: string) {
    if (!ready) return
    if (a === 'demo' && demo.active) {
      demo.toggle()
      status()
      return
    }
    if (paused) return
    let ok = false
    if (a === 'demo') {
      if (life.available) {
        intent = ''
        decisions.interrupt('demo', hop.x - GRIP_X)
        demo.toggle()
        life.disturb(0.12)
        ok = true
        status()
      }
    } else ok = issue(a)
    send('action', { action: a, ok, queued: ok && intent === a,
      resting: !ok && (life.night || life.drowsy >= 0.08),
      waiting: a === 'sip' && !invitation() })
  }
  // Only the native observation window sends these deltas, never the desktop.
  function orbit(x: number, y: number, zoom: number) {
    if (!state.viewer || !Number.isFinite(x + y + zoom)) return
    if (x || y || zoom) view.drag(x, y, zoom)
    else view.face(state.rear, true)
    resetPointer()
    lastAction = life.t
    if (paused) {
      cameraFrame(0)
      renderLayer()
    }
  }
  function resetPointer() {
    pointerAt = flowerAt = branchAt = -20
    threatUntil = -1
    approach.reset()
    decisions.clearInput()
    tracking = false
  }
  // Screen space is normalized at the native boundary.
  function input(x: number, y: number, click: boolean) {
    if (paused || !ready || !Number.isFinite(x + y)) return
    if (x < 0 || x > 1 || y < 0 || y > 1) {
      resetPointer()
      return
    }
    ndc.set(2 * x - 1, 1 - 2 * y)
    cast.setFromCamera(ndc, camera)
    const ray = cast.ray
    const d = ray.distanceToPoint(head)
    const base = ray.distanceToPoint(foot)
    let nearest: typeof bloom | undefined, distance = .14
    for (const f of blooms) {
      const d = ray.distanceToPoint(f.mouth)
      if (d < distance) { distance = d; nearest = f }
    }
    const flower = nearest || sway.reach(ray, at)
    if (nearest) ray.closestPointToPoint(nearest.mouth, at)
    const hit = !bird.fleeing && !nectar.active && (d < 0.68 || base < 0.35 || flower)
    const now = performance.now() / 1000
    if (click) {
      if (!hit || !state.feed || !life.available) return
      if (flower) {
        sway.push(GRIP_X, 0.27, 0.4)
        visitor.touch(life.t, nearest?.id)
        issue('sip', 0, nearest?.id ?? flowerID)
      } else issue('feed', (x - 0.45) * 1.15)
      return
    }
    if (!state.follow) return
    projected.copy(head).project(camera)
    const response = approach.sample(now, x * camera.aspect, y,
      (projected.x + 1) * camera.aspect / 2, (1 - projected.y) / 2, d,
      clamp(life.trust + .2 * decisions.memory.habituation - .35 * life.stress), lowMotion)
    pointerMotion = life.t - pointerAt < .2 ? clamp(mouse.distanceTo(ndc) / .13) : .16
    proximity = 1 - smooth((d - 0.24) / 1.5)
    mouse.copy(ndc)
    planePoint.copy(head).addScaledVector(front, 0.86)
    plane.setFromNormalAndCoplanarPoint(front, planePoint)
    if (ray.intersectPlane(plane, target)) pointerAt = life.t
    if (flower && !life.night) {
      if (!lowMotion && !nectar.active) visitor.touch(life.t, nearest?.id)
      if (now - flowerAt < 0.125) {
        branchAt = life.t
        sway.brush(
          at,
          vel
            .copy(at)
            .sub(lastHit)
            .multiplyScalar((nectar.active ? 0.42 : 1) / Math.max(0.012, now - flowerAt)),
          Math.max(0.012, now - flowerAt),
        )
      }
      lastHit.copy(at)
      flowerAt = now
    }
    if (response === 'escape' || (response === 'startle' && !life.night)) {
      // The cursor approached from this side of the screen; leave on the other.
      const side = response === 'escape' ? approach.side * (right.x < 0 ? -1 : 1) : 0
      interrupt(true, side)
      return
    }
    if (!lowMotion && base < .117 && life.available && !occupied() && !demo.active && !nectar.active) {
      const footX = projected.copy(foot).project(camera).x
      decisions.nearFoot((ndc.x > footX ? -1 : 1) * (right.x < 0 ? -1 : 1))
    }
  }

  const food: ReturnType<typeof insects.food>[number][] = []
  const ridePoint = new V(), forward = new V(), chest = new V(), lookPoint = new V()
  const objects: Stimulus[] = []
  const field = { eye: head, forward, chest, branch: foot, objects }
  let riding = 1,
    automaticAt = -20,
    duration = 1,
    hunted = -1,
    swallowedAtStart = 0,
    side: 1 | -1 = 1,
    wind = 0

  function scan() {
    objects.length = 0
    bird.billTip(forward).sub(head).normalize()
    bird.rig.bones.chest.getWorldPosition(chest)
    for (const [i, f] of blooms.entries()) objects.push({id: f.id, kind: 'flower', point: f.mouth,
      motion: 0, display: world.flowers[i].openness, open: f.open && light.dark < .3})
    for (const insect of insects.food()) objects.push({ id: String(insect.id), kind: 'prey',
      point: insect.position, motion: insect.velocity.length() * 3 })
    if (state.follow && proximity > 0 && life.t - pointerAt < .68 + life.trust * .25)
      objects.push({id: 'cursor', kind: 'pointer', point: target, motion: pointerMotion, near: proximity})
    if (life.t - branchAt < .75)
      objects.push({id: 'twig', kind: 'branch', point: lastHit, motion: .95})
    if (visitor.visible)
      objects.push({id: 'butterfly', kind: 'visitor', point: visitor.position, motion: visitor.perched ? .22 : .88,
        atFlower: visitor.perched ? visitor.targetID : undefined})
    const fly = ambient.flyNear(head, 1.25)
    if (fly) objects.push({id: 'passing', kind: 'ambient', point: fly, motion: .58})
  }
  function execute(a: Choice) {
    let ok = false
    const r = life.random()
    switch (a.goal) {
      case 'hunt':
        hunted = Number(a.target)
        swallowedAtStart = ate
        ok = insects.food().some(f => f.id === hunted)
        if (!ok) hunted = -1
        break
      case 'sip':
        // The user command checks actual supply. An autonomous bird only
        // sees the open corolla and may discover a depleted tube on contact.
        ok = light.dark < .3 && visitFlower(a.target)
        break
      case 'hop': ok = bird.hopTo(GRIP_X + a.x!); break
      case 'sing': ok = bird.sing(.9 + 1.55*r); break
      case 'stretch':
      case 'clean':
        side = r < .5 ? -1 : 1
        duration = 1.92 + life.random() * .47
        ok = true
        break
      case 'inspect':
        duration = 1.3 + 2.6*r
        bird.mind.excite(.16)
        if (!a.target) gaze.moveOn(bird.mind)
        ok = true
        break
      case 'puff': duration = 1.58; ok = perform('puff'); break
      case 'preen':
      case 'fly': ok = perform(a.goal); break
    }
    if (ok) {
      autonomous++
      automaticAt = life.t
    }
    return ok
  }
  function finished() {
    const goal = decisions.active
    if (!goal) return
    const elapsed = life.t - automaticAt
    if (goal === 'hunt') {
      if (forage.state !== 'idle' || hop.busy || (elapsed < .4 && ate === swallowedAtStart)) return
      hunted = -1
      decisions.finish(goal, ate > swallowedAtStart)
    } else if (goal === 'sip') {
      if (!nectar.active) decisions.finish(goal, dose > 0)
    } else if (goal === 'preen' || goal === 'fly' || goal === 'hop' || goal === 'sing') {
      if (!bird.busy && !bird.singing) decisions.finish(goal, true)
    } else if (elapsed >= duration) decisions.finish(goal, true)
  }
  function transfer(requested: number) {
    probed = true
    return bloom.drain(requested)
  }
  function step(dt: number, present = true) {
    if (offered >= 0 && life.t - lastFeed > 5.5 && !bird.mind.eating) offered = -1
    if (intent && (life.t > expires || !life.available)) intent = ''
    if (intent && !occupied() && !nectar.active) {
      const queued = intent
      intent = ''
      issue(queued, offerX, queuedFlower)
    }
    if (demo.active && !decisions.active && !nectar.active && !bird.fleeing && offered < 0 && life.available) {
      demo.update(dt)
      if (!demo.active) status()
    }
    const busy = occupied() || !!intent || nectar.active || demo.active
    life.step(dt, requestedDark, busy, nectar.active || bird.fleeing, lowMotion)
    const t = life.t, rest = !life.available
    world.advance(dt, climate)
    wind = damp(wind, air.wind, 6, dt)
    if (decisions.dueNow) {
      const canSee = !rest && !demo.active && !nectar.active && !bird.fleeing && !bird.preening &&
        forage.state === 'idle' && decisions.active !== 'clean'
      if (canSee) scan()
      decisions.update({ view: field, busy, canSee, x: hop.x - GRIP_X, gentle: lowMotion,
        wind: air.wind, dusk: phase === 'dusk', twilight: phase === 'dawn' || phase === 'dusk' }, execute)
      saveExperience()
    }
    const orient = t < threatUntil && !life.night && !bird.fleeing && state.follow
    bird.mind.quiet = (rest && !orient) || nectar.active || decisions.active === 'clean'
    bird.mind.baseline =
      (.155 + .17*light.sun + .12*life.hunger + .23*life.alert + .15*life.stress - .07*life.fatigue) * (1 - life.drowsy)
    const attention = !rest && !bird.preening && !bird.fleeing && !nectar.active && forage.state === 'idle'
      ? decisions.looking : undefined
    const look = attention?.kind === 'pointer' && state.follow && t - pointerAt < .94
    if (tracking && !look) gaze.moveOn(bird.mind)
    tracking = look
    gaze.interest = look ? .35 + .64*proximity : attention ? .9 : .28
    gaze.billOn = look ? .5 + .38*proximity : .5
    gaze.pursuit = look ? proximity * (lowMotion ? .35 : 1) : 0
    bird.setAttention(nectar.active ? bloom.nectar : orient ? threat : rest ? null : demo.active ? camera.position :
      attention ? lookPoint.copy(attention.point) : null)
    food.length = 0
    if (!rest && !nectar.active && !bird.fleeing && !bird.preening && !bird.singing &&
        (offered >= 0 || demo.active || hunted >= 0 || forage.state !== 'idle')) {
      for (const f of insects.food()) {
        if (f.id === offered || f.id === hunted || (offered < 0 && hunted < 0)) food.push(f)
      }
    }
    bird.setFood(food)
    if (t >= windClock) {
      windClock = t + .125
      const load = (.025 + .08*air.gust) * Math.abs(wind) * (lowMotion ? .2 : 1)
      sway.push(.76, load, wind)
    }
    sway.update(dt)
    const wasFeeding = visitor.perched
    visitor.update(dt, t, light.dark, lowMotion, outH, nectar.active, head,
      nectar.active ? nectar.tuck : bird.fleeing && !bird.away ? 1 : 0, bloom.id)
    if (wasFeeding && !visitor.perched) saveExperience(true)
    aim.copy(bloom.nectar)
    rimPoint.copy(bloom.mouth)
    if (nectar.active && !bloom.open && !nectar.retreating) withdraw()
    riding = damp(riding, bird.perched ? 1 : 0, 25, dt)
    sway.at(bird.root.position.x, ridePoint)
    rider.position.copy(ridePoint).multiplyScalar(riding)
    const grooming = bird.preening
    const visiting = nectar.active
    nectar.update(dt)
    // Let a deliberate invitation use normal reach. In reduced motion
    // a wild gnat can be watched, but cannot prompt a corrective jump.
    const stationaryHunt = lowMotion && hunted >= 0
    const hold = hop.hold
    if (stationaryHunt) hop.hold = true
    bird.update(dt)
    if (stationaryHunt) hop.hold = hold
    wingbeat.update(present)
    if (!bird.away) solveFeet(nectar.tuck)
    stabilize(dt)
    if (nectar.active && life.available && bloom.open) {
      const before = nectar.sips
      const amount = nectar.touch(dt, transfer)
      if (nectar.sips !== before) {
        visitor.drink(bloom.id)
      }
      if (amount > 0) {
        intake += amount
        dose += amount
        life.eat(false, amount * .38, 'nectar')
      }
      if (probed && bloom.charge <= .001 && dose < .72) nectar.interrupt()
    }
    if (visiting && !nectar.active) {
      const patch = world.flowers[blooms.indexOf(bloom)]
      decisions.nectar(bloom.id, bloom.mouth, dose, withdrew, probed, patch.profile.capacity)
      saveExperience(true)
    }
    if (grooming && !bird.preening && decisions.active !== 'preen') decisions.finish('preen', true)
    finished()
    bird.headPosition(head)
    bird.root.getWorldPosition(foot)
    if (bird.perched) focus.lerp(head, 1 - Math.exp(-dt * 9))
    seeds.update(dt, t, billTip, head)
    insects.update(dt, t, billTip, air, blooms, head, nectar.active || bird.fleeing, lowMotion)
    ambient.update(dt)
  }
  function behaviour() {
    if (nectar.active) return nectar.retreating ? 'retreat' : nectar.sipping ? 'sip' : 'hover'
    if (bird.fleeing) return bird.away ? 'away' : 'flight'
    if (bird.preening) return 'preen'
    if (forage.state !== 'idle') return forage.state === 'watch' ? 'watch' : 'eat'
    if (life.state !== 'awake') return life.state
    if (hop.busy) return 'hop'
    if (life.t - lastPuff < 1.25) return 'puff'
    if (bird.singing) return 'sing'
    if (decisions.active === 'clean' || decisions.active === 'stretch') return decisions.active
    if (tracking) return 'follow'
    if (visitor.perched) return 'flower'
    return 'rest'
  }
  function stats() {
    const p = head.clone().project(camera)
    const blossom = bloom.mouth.clone().project(camera)
    return {
      flowerX: (blossom.x + 1) / 2,
      flowerY: (1 - blossom.y) / 2,
      demo: demo.seconds,
      cue: demo.step,
      palette: state.palette,
      rear: state.rear,
      viewer: state.viewer,
      study: state.study,
      angle: view.angle,
      tilt: view.tilt,
      zoom: view.zoom,
      reach: bird.pose.reachWeight,
      t: life.t,
      frames,
      ate,
      fed,
      startles,
      offers,
      autonomous,
      flights,
      phase,
      paused,
      tracking,
      visitor: visitor.visible,
      landed: visitor.perched,
      visits: visitor.visits,
      sips: nectar.sips,
      queued: intent,
      rhythm: life.state,
      harvest: intake,
      forage: forage.state,
      grip: bird.pose.grip,
      alert: life.alert,
      retreating: nectar.retreating,
      contact: nectar.error,
      charge: bloom.charge,
      behaviour: behaviour(),
      familiar: life.trust,
      quality: state.quality,
      light: state.light,
      width: outW,
      height: outH,
      renderWidth: plan.innerWidth,
      renderHeight: plan.innerHeight,
      samples: plan.samples,
      supported,
      detail: bird.feathers.fuzz.visible,
      aperture: post.dof.uAperture.value,
      activeCap: fps(state.quality, true, false, state.graphics, state.viewer),
      idleCap: fps(state.quality, false, false, state.graphics, state.viewer),
      actual: measured,
      limit: paused ? 0 : askedFPS,
      x: (p.x + 1) / 2,
      y: (1 - p.y) / 2,
      yaw: bird.pose.headYaw,
      asleep: life.drowsy,
      branch: !!branch.group.getObjectByName('perch'),
      hybrid: { ...cache.stats },
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
    }
  }
  function explain() {
    return { ...decisions.explain(), behaviour: behaviour(), queued: intent, demo: demo.active,
      perch: hop.x, prey: hunted >= 0 ? hunted : offered >= 0 ? offered : null,
      ecology: world.explain(), pollinator: {landings: visitor.landings, taken: visitor.taken}, gnats: insects.explain(), visitorTarget: visitor.targetID,
      queuedFlower: intent === 'sip' ? queuedFlower : null,
      flowers: blooms.map(f => {
        const p = f.mouth.clone().project(camera)
        return {id:f.id, x:(1+p.x)/2, y:(1-p.y)/2, open:f.open, point:f.mouth.toArray()}
      }),
      flower: nectar.active ? { id: bloom.id, probed, dose, withdrew } : null }
  }
  function status() {
    send('state', stats())
  }
  function renderLayer() {
    const interactive = paused || state.viewer || state.rear || demo.active || tracking || !!intent ||
      life.t - pointerAt < 2 || life.t - branchAt < 2 || state.study !== 'scene'
    cache.select(layerMode(behaviour(), interactive, view.turning), state.study === 'drawing')
    study.render(life.t)
  }
  function draw(dt: number) {
    wingbeat.frameDuration = dt
    cameraFrame(dt)
    // The rig expects steps no longer than 50 ms. Decouple a slower display rate.
    const steps = Math.max(1, Math.ceil(dt * 35))
    for (let i = 0; i < steps; i++) step(dt / steps, i === steps - 1)
    sun(dt)
    post.focusOn(focus)
    renderLayer()
    frames++
  }
  function frame(now: number) {
    frameID = 0
    if (paused) return
    if (now + 2 >= nextAt) {
      const dt = lastAt ? clamp((now - lastAt) / 1000, 0.001, 0.24) : 1 / 30
      lastAt = now
      draw(dt)
      const active =
        demo.active || view.turning ||
        nectar.active ||
        tracking ||
        (life.state !== 'sleep' && light.dark > 0.4 && !lowMotion && life.t - pointerAt < 1.2) ||
        (!wingbeat.coasting && (occupied() || hop.busy || life.t - Math.max(lastAction, automaticAt) < 2.2)) ||
        (visitor.visible && !visitor.perched) ||
        Math.abs(light.sun - sky(state.light, desiredHour).sun) > 0.04 ||
        life.t - lastPuff < 2.2
      askedFPS = fps(state.quality, active, life.state === 'sleep', state.graphics, state.viewer)
      const delta = 1000 / askedFPS
      nextAt = Math.max(now, nextAt || now) + delta - Math.min(Math.max(0, now - nextAt), delta * 0.38)
      if (now - lastSignal >= 1200) {
        measured = Math.round(((frames - reportFrames) * 1000) / (now - lastSignal))
        lastSignal = now
        reportFrames = frames
        desiredHour = hourNow()
        syncLight()
        status()
      }
    }
    // Sleep across the skipped refreshes rather than waking on every VSync.
    const delay = nextAt - performance.now() - 17
    if (delay > 7)
      timer = window.setTimeout(() => {
        if (!paused) frameID = requestAnimationFrame(frame)
      }, delay)
    else frameID = requestAnimationFrame(frame)
  }
  function pause(p: boolean) {
    if (p === paused) return
    paused = p
    wingbeat.sharp = paused && state.viewer
    if (p) {
      colors.update(1)
      view.update(2)
      cameraFrame(0)
      renderLayer()
      intent = ''
      flowerAt = -20
    }
    cancelAnimationFrame(frameID)
    clearTimeout(timer)
    lastAt = 0
    nextAt = 0
    if (p) {
      decisions.interrupt('pause', hop.x - GRIP_X)
      saveExperience(true)
    }
    resetPointer()
    measured = 0
    reportFrames = frames
    lastSignal = performance.now()
    desiredHour = hourNow()
    syncLight()
    if (!p) frameID = requestAnimationFrame(frame)
    status()
  }
  function thumbnail() {
    // A tap on the menu bar asks for just one copy of the scene, never the desktop.
    renderLayer()
    const c = document.createElement('canvas')
    c.width = 728
    c.height = Math.round((728 * outH) / outW)
    c.getContext('2d')!.drawImage(canvas, 0, 0, c.width, c.height)
    send('thumbnail', { bytes: c.toDataURL('image/jpeg', 0.9).split(',')[1] })
  }
  function set(v: Partial<typeof state>) {
    const resizeNeeded = (state.quality !== v.quality && v.quality !== undefined) ||
      (v.graphics !== undefined && JSON.stringify(state.graphics) !== JSON.stringify(v.graphics))
    const wasViewing = state.viewer, previousRear = state.rear, previousPalette = state.palette
    Object.assign(state, v)
    syncLight()
    lowMotion = state.subtle
    if (!state.viewer) state.study = 'scene'
    wingbeat.sharp = paused && state.viewer
    study.select(state.study)
    if (state.viewer !== wasViewing) {
      resetPointer()
      lens.set(0, 0)
      view.face(state.rear, true)
    } else if (state.rear !== previousRear) {
      view.face(state.rear, lowMotion || paused)
    }
    if (state.palette !== previousPalette) colors.select(state.palette, lowMotion || paused)
    if (!state.follow) resetPointer()
    if (resizeNeeded) resize()
    if (paused && ready) {
      cameraFrame(0)
      sun(10)
      renderLayer()
    }
    if (resizeNeeded && ready) status()
  }
  resize()
  cameraFrame(0)
  window.addEventListener('resize', () => {
    resize()
    if (paused) {
      cameraFrame(0)
      renderLayer()
    }
    if (ready) status()
  })
  const warm = new T.Group()
  warm.add(...seeds.warm, ...insects.warm, ...ambient.warm)
  await post.compile(() => [renderer.compileAsync(scene, camera), renderer.compileAsync(warm, camera, scene)])
  focus.copy(bird.headPosition(head))
  draw(0.025)
  window.perch = { set, pause, input, action, orbit, thumbnail, info: stats, explain }
  ready = true
  lastSignal = performance.now()
  reportFrames = frames
  // PREVIEW_HOOK
  send('ready', stats())
  frameID = requestAnimationFrame(frame)
}
start().catch(report)
