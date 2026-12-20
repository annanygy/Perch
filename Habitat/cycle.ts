// Motion runs on visible time. Light follows the local wall clock, even after sleep.
export type Light = 'auto' | 'dawn' | 'day' | 'dusk' | 'night'
export type Quality = 'economy' | 'balanced' | 'fine'
export interface Graphics {
  base: Quality
  resolution: 'auto' | '720' | '1080' | '1440' | '2160' | 'native'
  panel?: [number, number]
  active: number
  idle: number
  samples: 0 | 2 | 4
  depth: 0 | 1 | 2 | 3
  full: boolean
  supersample: 1 | 1.5 | 2
}
export type Study = 'scene' | 'drawing' | 'head' | 'skeleton' | 'feathers' | 'ik'
export interface Settings {
  graphics: Graphics | null
  palette: number
  rear: boolean
  viewer: boolean
  study: Study
  light: Light
  quality: Quality
  framing: number
  follow: boolean
  feed: boolean
  subtle: boolean
  experience?: number[]
  ecosystem?: number[]
  familiar: number
}
export const defaults: Settings = {
  graphics: null,
  palette: 0,
  rear: false,
  viewer: false,
  study: 'scene',
  light: 'auto',
  quality: 'balanced',
  framing: 0.5,
  follow: true,
  feed: true,
  subtle: false,
  familiar: 0,
}
export const budget = {
  economy: { pixels: 1_040_000, active: 30, still: 15, sleep: 6 },
  balanced: { pixels: 2_073_600, active: 60, still: 30, sleep: 8 },
  fine: { pixels: 4_140_000, active: 60, still: 60, sleep: 12 },
}
export function clamp(x: number, low = 0, high = 1) {
  return Math.max(low, Math.min(high, x))
}
export function smooth(x: number) {
  const k = clamp(x)
  return k * k * (3 - 2 * k)
}
export function hourNow(d = new Date()) {
  return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600
}
export function sky(light: Light, h: number) {
  const t = light === 'auto' ? h : { dawn: 6.5, day: 12, dusk: 18.45, night: 23 }[light]
  const sun = smooth((t - 5) / 2.8) * (1 - smooth((t - 17) / 3.0))
  const amber = smooth(1 - Math.abs(t - 18.45) / 2.3)
  const mist = smooth(1 - Math.abs(t - 6.5) / 2.4)
  const dark = 1 - smooth(sun / 0.48)
  const phase = t < 5 || t >= 20 ? 'night' : t < 8 ? 'dawn' : t >= 17 ? 'dusk' : 'day'
  return { sun, amber, mist, dark, phase, t }
}
export function canvasSize(w: number, h: number, dpi: number, q: Quality) {
  const scale = Math.min(dpi, Math.sqrt(budget[q].pixels / (w * h)), 4096 / Math.max(w, h))
  return { w: Math.max(1, Math.floor(w * scale)), h: Math.max(1, Math.floor(h * scale)), scale }
}
// The drawing buffer is the output. Only the offscreen scene and lens targets
// are supersampled. Fixed resolutions use their short edge and keep the aspect.
export function renderPlan(w: number, h: number, dpi: number, q: Quality, g: Graphics | null,
  maxSide = 8192, supported: readonly number[] = [4, 2]) {
  const long = Math.max(w, h), short = Math.min(w, h)
  const native = g?.panel ? Math.min(Math.max(...g.panel) / long, Math.min(...g.panel) / short) : dpi
  const limit4K = Math.min(3840 / long, Math.sqrt(3840 * 2160 / (w * h)))
  const scale = !g || g.resolution === 'auto' ? canvasSize(w, h, dpi, g?.base ?? q).scale
    : Math.min(native, limit4K, g.resolution === 'native' ? Infinity : Number(g.resolution) / short)
  const output = Math.min(scale, maxSide / long)
  const width = Math.max(1, Math.floor(w * output + 1e-7))
  const height = Math.max(1, Math.floor(h * output + 1e-7))
  // A forced 4K pass is independent of the display's output pixel count.
  const base = g?.resolution === '2160' ? Math.min(limit4K, 2160 / short) / output : 1
  const factor = Math.min(base * (g?.supersample ?? 1), maxSide / Math.max(width, height))
  const innerWidth = Math.round(width * factor), innerHeight = Math.round(height * factor)
  const requested = g?.samples ?? 4
  const samples = requested === 0 ? 0 : supported.includes(requested) ? requested :
    supported.includes(4) ? 4 : supported.includes(2) ? 2 : 0
  const full = g?.full ?? (q !== 'economy')
  const depth = g?.depth ?? (q === 'economy' ? 0 : 2)
  const aperture = clamp(55 * (height / 1000), 35, 95) * [0, 0.48, 1, 1.6][depth] * factor
  return { width, height, innerWidth, innerHeight, samples, full, depth, aperture, factor }
}
export function fps(q: Quality, active: boolean, sleeping: boolean, g: Graphics | null = null, viewer = false) {
  if (viewer) return 60
  const b = budget[g?.base ?? q]
  const idle = g ? Math.min(g.active, g.idle) : b.still
  if (sleeping) return Math.min(idle, b.sleep)
  return active ? (g?.active ?? b.active) : idle
}
// Times below compress a day on the desktop. They are animation tuning,
// not measured sleep latencies or metabolic constants.
export type Reaction = 'ignore' | 'notice' | 'watch' | 'startle' | 'escape'

// Screen distances are fractions of display height. Only motion toward the
// current head counts as a threat, even when the bird or camera is moving.
export class Approach {
  side = 0
  private x = 0
  private y = 0
  private at = -10
  private near = -1
  private watching = false
  reset() {
    this.at = -10
    this.near = -1
    this.watching = false
  }
  sample(now: number, x: number, y: number, hx: number, hy: number, distance: number,
    trust: number, gentle: boolean): Reaction {
    const dt = now - this.at
    const dx = x - this.x, dy = y - this.y
    this.x = x
    this.y = y
    this.at = now
    const fresh = dt <= 0 || dt > 0.18
    const length = Math.hypot(dx, dy)
    const speed = fresh ? 0 : length / Math.max(0.012, dt)
    const range = Math.hypot(x - hx, y - hy)
    this.side = Math.sign(hx - x + dx) || 1
    const closing = fresh || !length ? 0 :
      (Math.hypot(x - dx - hx, y - dy - hy) - range) / length
    if (distance > 0.48 || dt > 1) {
      this.near = -1
      this.watching = false
    }
    if (distance > 0.65) return 'ignore'
    if (!gentle && closing > 0.45 && distance < 0.46) {
      const threat = speed * closing * (1 - 0.55 * distance)
      if (threat > 4.5 + trust * 3) return 'escape'
      if (threat > 1.85 + trust * 1.65) return 'startle'
    }
    if (distance < 0.32 && speed < 1.1) {
      if (this.near < 0) this.near = now
      if (!this.watching && now - this.near > 0.32 + 0.3 * (1 - trust)) {
        this.watching = true
        return 'watch'
      }
    } else this.near = -1
    return 'notice'
  }
}

export class Life {
  t = 0
  trust = 0
  alert = 0
  hunger = 0.46
  drowsy = 0
  night = false
  // Dimensionless drives, integrated in visible seconds. Food classes do
  // not substitute for one another. There is no debt on the wall clock.
  protein = .42
  fatigue = .12
  upkeep = .31
  curiosity = .27
  stress = 0
  lastMeal = -100
  private lastTouch = 0
  private napUntil = 0
  private nextStartle = 0
  private restAt = 0
  private calmAt = 0
  random: () => number
  constructor(trust: number, random: () => number = Math.random) {
    this.trust = clamp(trust)
    this.random = random
  }
  get quietTime() { return this.t - this.lastTouch }
  get recovering() { return this.t < this.calmAt }
  get available() { return !this.night && this.t >= this.napUntil && this.drowsy < 0.08 && !this.recovering }
  get state() {
    if (this.recovering) return 'alert'
    if (this.drowsy > 0.65 && (this.night || this.t < this.napUntil)) return 'sleep'
    if (this.night || this.t < this.napUntil) return 'settling'
    return this.drowsy >= 0.08 ? 'waking' : 'awake'
  }
  // Use the requested sky immediately for gating. The scene's light fades
  // separately. Hysteresis prevents rapid switching near twilight.
  lighting(dark: number) {
    const night = dark >= (this.night ? 0.38 : 0.65)
    if (night === this.night) return
    this.night = night
    this.nextStartle = 0
    this.napUntil = 0
    this.restAt = this.t + 6 + 6 * this.random()
    if (!night) this.fatigue = Math.min(.22, this.fatigue)
  }
  disturb(intensity: number) {
    this.lastTouch = this.t
    this.napUntil = 0
    this.alert = clamp(this.alert + intensity)
  }
  alarm(automatic: boolean) {
    if (automatic && this.t < this.nextStartle) return false
    this.nextStartle = this.t + (this.night ? 35 : 14)
    this.withdraw()
    if (automatic && !this.night) this.trust = clamp(this.trust - 0.025)
    return true
  }
  withdraw() {
    this.calmAt = this.t + (this.night ? 3 : 2.2)
    this.restAt = this.calmAt + 3
    this.stress = clamp(this.stress + .62)
    this.disturb(1)
  }
  eat(offered: boolean, amount = 0.16, source: 'prey' | 'nectar' = 'prey') {
    if (!(amount > 0) || !Number.isFinite(amount)) return
    this.hunger = clamp(this.hunger - amount)
    if (source === 'prey') this.protein = clamp(this.protein - .44)
    if (offered) this.trust = clamp(this.trust + 0.085)
    this.lastMeal = this.t
  }
  nap(seconds: number) {
    if (this.available) this.napUntil = this.t + clamp(seconds, 4, 24)
  }
  step(dt: number, dark: number, busy: boolean, flying: boolean, gentle = false) {
    this.lighting(dark)
    this.t += dt
    const awake = 1 - this.drowsy
    const strain = flying ? 1 : 0
    // When autonomous flights are disabled, taper demand instead of
    // crediting a fictional meal or letting hunger dominate every choice.
    const demand = gentle ? clamp((.58 - this.hunger) / .22) : 1
    this.hunger = clamp(this.hunger + dt * ((this.night ? .00005 : .0032) * awake * demand + .012 * strain))
    this.protein = clamp(this.protein + dt * awake / 420)
    this.fatigue = clamp(this.fatigue + dt * (.065 * strain + .005 * this.stress +
      (busy ? .003 : -.004) - .04 * this.drowsy))
    this.upkeep = clamp(this.upkeep + dt * (.0032 * awake + .022 * strain))
    this.curiosity = clamp(this.curiosity + dt * (.008 * awake - .014 * this.stress))
    this.stress *= Math.exp(-dt / 42)
    this.alert *= Math.exp(-dt / 6)
    const nap = !busy && (this.t < this.napUntil || (this.night && this.t >= this.restAt))
    const goal = nap ? 1 : this.night && !busy && !this.recovering ? 0.24 : 0
    const rate = this.recovering ? 5 : nap ? 0.68 : 1.15
    this.drowsy += (goal - this.drowsy) * (1 - Math.exp(-dt * rate))
  }
}
