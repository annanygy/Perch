import { settleCrown, type GroomPose } from './grooming.ts'
import { smooth } from './cycle.ts'

// Upstream's startle event releases the foraging and grooming layers immediately.
// Keep the last pose briefly so the bill clears the feathers before the wing shuts.
export function releasePose() {
  let snapshot: ReturnType<typeof capture> | undefined
  function capture(p: GroomPose, t: number, care: boolean) {
    return {
      groomTurn: p.groomTurn ?? 0,
      t, target: p.reachTarget.clone(), dir: p.reachDir.clone(), shift: p.headShift.clone(),
      weight: p.reachWeight, pin: p.reachPin, roll: p.reachRoll,
      yaw: p.headYaw, pitch: p.headPitch, tilt: p.headRoll, body: p.bodyYaw,
      support: care || p.groomTurn ? { lean:p.bodyPitch, roll:p.bodyRoll, chest:p.chestPitch,
        stabil:p.headStabil, hips:p.bodyShift.clone() } : null,
      L: { ...p.wing.L }, R: { ...p.wing.R },
    }
  }
  return {
    begin(p: GroomPose, t: number, care = false) { snapshot = capture(p, t, care) },
    apply(p: GroomPose, t: number) {
      const s = snapshot
      if (!s) return
      const age = t - s.t
      if (age >= 0.32) { snapshot = undefined; return }
      const head = 1 - smooth(age / 0.23)
      const wing = 1 - smooth((age - 0.08) / 0.24)
      if (s.groomTurn) settleCrown(p, s.groomTurn * head)
      p.headYaw += (s.yaw - p.headYaw) * head
      p.headPitch += (s.pitch - p.headPitch) * head
      p.headRoll += (s.tilt - p.headRoll) * head
      p.headShift.lerp(s.shift, head)
      p.bodyYaw += (s.body - p.bodyYaw) * head
      if (s.support) {
        // Keep the trunk under a pinned head until the bill is free.
        const k = 1 - smooth((age - .13) / .19)
        p.bodyPitch += (s.support.lean - p.bodyPitch) * k
        p.bodyRoll += (s.support.roll - p.bodyRoll) * k
        p.chestPitch += (s.support.chest - p.chestPitch) * k
        p.headStabil += (s.support.stabil - p.headStabil) * k
        p.bodyShift.lerp(s.support.hips, k)
      }
      p.reachTarget.copy(s.target)
      p.reachDir.copy(s.dir)
      p.reachWeight = s.weight * (1 - smooth(age / 0.15))
      p.reachPin = s.pin
      p.reachRoll = s.roll
      p.wing.L.out = s.L.out * wing
      p.wing.L.twist = s.L.twist * wing
      p.wing.R.out = s.R.out * wing
      p.wing.R.twist = s.R.twist * wing
    },
  }
}
