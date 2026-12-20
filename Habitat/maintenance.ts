import { Vector3 } from 'three'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import type { Ground } from '../ThirdParty/Feather/src/bird/motion/hop'
import type { Sway } from '../ThirdParty/Feather/src/env/sway'
import { smooth } from './cycle.ts'

// A short perched movement. Progress comes from the active goal's clock, so
// drawing a paused frame cannot accumulate offsets or schedule another bout.
export function maintenance(bird: BirdHandle, at: NonNullable<Ground['at']>, sway: Sway) {
  const p = bird.pose
  const frame = { point: new Vector3(), up: new Vector3(), tangent: new Vector3(), radius: 0 }
  const path = Array.from({ length: 5 }, () => new Vector3())
  const point = new Vector3()
  const crouch = new Vector3(-.012, -.009, -.005)
  // Approximate head pivot in this bent posture, in the rig's own units.
  // Limit the movement to the rising part of this twig, where the long bill
  // clears the breast and the neck can stay tucked without pulling the feet.
  const pivot = new Vector3(.255, .705, .135)
  let seat = NaN, reachable = false
  function sampleBranch() {
    const base = bird.root.position
    if (base.x === seat) return reachable
    seat = base.x
    reachable = false
    for (let i = 0; i < path.length; ++i) {
      if (!at(seat + .454 - i * .014, frame)) return false
      const { y, z } = frame.point
      if (y - base.y < .06 || y - base.y > .125 ||
          z - base.z < .035 || z - base.z > .08) return false
      path[i].copy(frame.point)
    }
    reachable = true
    return true
  }
  return {
    pose(kind: 'clean' | 'stretch', progress: number, side: 1 | -1) {
      if (!(progress > 0 && progress < 1)) return
      const rise = (a: number, b: number) => smooth((progress - a) / (b - a))
      const bend = rise(0, .27) * (1 - rise(.69, 1))
      if (kind === 'stretch') {
        // Keep the wing folded. Lead with the shoulder, raise the leading
        // edge, then seat the tips after the bird has shifted its weight back.
        const wing = p.wing[side === 1 ? 'L' : 'R']
        const reach = rise(.09, .4) * (1 - rise(.58, .94))
        const fan = rise(.16, .49) * (1 - rise(.61, .87))
        p.bodyShift.x -= side * .009 * bend
        p.bodyRoll += side * .06 * bend
        p.bodyPitch += .04 * bend
        p.tailYaw -= side * .11 * reach
        p.tailFan += .22 * fan
        wing.out += .37 * reach
        wing.twist += .23 * fan
        wing.lift += .13 * reach
        wing.droop += .075 * fan
        p.headRoll -= side * .055 * bend
        return
      }

      p.jaw *= 1 - bend
      p.tongueOut *= 1 - bend
      if (side === 1 && sampleBranch()) {
        // Look over the shoulder before the chest follows. The bill then
        // passes along the bark once and lifts free before the trunk rises.
        const glance = rise(0, .23) * (1 - rise(.76, 1))
        const reach = rise(.29, .43) * (1 - rise(.59, .69))
        p.bodyPitch += (.235 - p.bodyPitch) * bend
        p.bodyRoll += (-.14 - p.bodyRoll) * bend
        p.bodyYaw += (.32 - p.bodyYaw) * bend
        p.bodyShift.lerp(crouch, bend)
        p.chestPitch += (.145 - p.chestPitch) * bend
        p.tailYaw -= .13 * bend
        p.headStabil *= 1 - bend
        p.headShift.multiplyScalar(1 - bend)
        p.headYaw += (1.86 - p.headYaw) * glance
        p.headPitch += (-1.12 - p.headPitch) * bend
        p.headRoll *= 1 - bend
        p.nict += .28 * reach
        if (reach > 0) {
          const u = rise(.43, .59) * (path.length - 1)
          const i = Math.min(path.length - 2, Math.floor(u))
          point.lerpVectors(path[i], path[i + 1], u - i)
          sway.at(point.x, p.reachTarget).add(point)
          bird.root.worldToLocal(p.reachTarget)
          p.reachDir.subVectors(p.reachTarget, pivot).normalize()
          // Clear the upslope on the way in and out. Raise the trunk and
          // aim together, leaving a small allowance for the moss above bark.
          const lift = .07 * reach * (1 - reach)
          p.bodyShift.y += lift
          p.reachTarget.y += lift + .002
          p.reachPin = 1
          p.reachWeight = reach
        }
        return
      }
      // No reachable bark. Close the bill, dip and flick it twice instead.
      const flick = rise(.23, .31) - 1.65 * rise(.31, .42) +
        1.02 * rise(.44, .52) - .37 * rise(.52, .64)
      p.bodyPitch += .065 * bend
      p.bodyYaw += side * .11 * bend
      p.headYaw += (side * (.63 + .28 * flick) - p.headYaw) * bend
      p.headPitch += (-.32 + .075 * flick - p.headPitch) * bend
      p.headRoll += (side * (.09 - .17 * flick) - p.headRoll) * bend
      p.nict += .43 * Math.abs(flick)
    },
  }
}
