import type { Vector3 } from 'three'
import type { Pose } from '../ThirdParty/Feather/src/bird/pose'

// Working sites on the flank, in the folded wing's (shoulder → rump,
// leading → trailing edge) coordinates. The long bill needs room below
// the shoulder. These are rig fits, not measured anatomical landmarks.
export const flankSpots = [[.633, -1.15], [.648, -1.065], [.619, -1.2]] as const

// Choose the approach from the shoulder, rather than translating the skull
// with every change of grooming site. The solver puts the head exactly one
// bill length back on this ray. Keep the same axis for the approach pose.
export function groomingAxis(out: Vector3, spot: Vector3, side: number) {
  return out.set(spot.x - .275 * side, spot.y - .748, spot.z - .144).normalize()
}

// Added by the Feather adapter. An unadapted rig has no grooming channel.
export type GroomPose = Pose & { groomTurn?: number }

export function settleCrown(p: GroomPose, turn: number) {
  p.groomTurn = turn
  // Keep the overlapping crown rows close to the nape as the head turns.
  // Preserve the flank lift and the independent shake after withdrawal.
  p.crest *= 1 - .85 * turn
  p.addLift(.32, .15, -.08 * turn)
}
