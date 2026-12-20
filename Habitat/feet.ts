import { Matrix4, Quaternion, Vector3 } from 'three'
import type { BirdHandle, HopLayer } from '../ThirdParty/Feather/src/bird'
import type { Ground } from '../ThirdParty/Feather/src/bird/motion/hop'
import type { Sway } from '../ThirdParty/Feather/src/env/sway'
import { basisQuat, SIDES, sideSign } from '../ThirdParty/Feather/src/bird/rig'
import { digits } from './digits'
import { clamp, smooth } from './cycle.ts'

const frame = () => ({
  point: new Vector3(), tangent: new Vector3(1,0,0), up: new Vector3(0,1,0), radius: 0,
})

// Contact is a constraint. Release the opposing digits while still close to
// the surface, flex them under the abdomen only after clearing the twig.
// The same function works backwards on a recalled visit.
export function createFeet(bird: BirdHandle, at: NonNullable<Ground['at']>, sway: Sway) {
  const { rig, root, species } = bird, { bones } = rig
  // The checked hop adapter switches anchors at the apex, while grip is zero.
  const hop = bird.layer<HopLayer & { readonly supportX: number }>('hop')
  const { spread, perchRadius } = species.legs
  const xAxis = new Vector3(1, 0, 0)
  const centre = frame(), z = new Vector3(), matrix = new Matrix4()
  const socket = new Vector3(), ankle = new Vector3(), back = new Vector3()
  const base = new Vector3(), pos = new Vector3(), inverse = new Quaternion()
  const toLocal = new Quaternion(), target = new Quaternion()
  const legs = SIDES.map(s => {
    const sign = sideSign(s)
    return {
      s, sign, foot: bones['foot.' + s], shin: bones['tarsus.' + s],
      seat: frame(), rotation: new Quaternion(), folded: new Quaternion().setFromAxisAngle(xAxis,.68),
      toes: digits.map((d,i) => {
        const name = 'toe.' + s + '.' + (i+1)
        return { base: bones[name], end: bones['distal.' + name], sense: Math.sign(d.arc) }
      }),
    }
  })
  let planted = NaN, valid = false
  function place(x: number) {
    planted = x
    if (!at(x, centre)) return false
    for (const { seat, sign, rotation } of legs) {
      if (!at(x + sign * spread * centre.tangent.x, seat)) return false
      z.crossVectors(seat.tangent, seat.up).normalize()
      rotation.setFromRotationMatrix(matrix.makeBasis(seat.tangent, seat.up, z))
    }
    return true
  }

  return function solveFeet(flightTuck = 0) {
    // Cached twig sections, including z curvature. A missed raycast leaves
    // the original solver in control, never a stale world-space anchor.
    if (planted !== hop.supportX) valid = place(hop.supportX)
    const p = bird.pose
    const free = 1 - clamp(p.grip)
    root.getWorldPosition(pos)
    toLocal.setFromRotationMatrix(root.matrixWorld).invert()
    sway.at(planted, base).add(centre.point)
    const height = valid ? pos.y - base.y : 0
    // Once clear of the twig, following a dipping flower shouldn't extend
    // the feet again just because the original perch was high.
    const tuck = hop.busy ? free * .18 : free * Math.max(flightTuck, smooth((height - .036) / .144))
    const open = free - tuck
    const contact = valid ? 1 - smooth(free) : 0
    for (const { s, sign, foot, seat, rotation, shin, toes, folded } of legs) {
      if (contact) {
        sway.at(seat.point.x, back).add(seat.point).sub(pos).applyQuaternion(toLocal)
        foot.position.lerp(back, contact)
        foot.quaternion.slerp(target.multiplyQuaternions(toLocal, rotation), contact)
      }
      socket.copy(rig.hipSocket[s]).applyQuaternion(bones.hips.quaternion).add(bones.hips.position)
      back.set(-sign * .012, -.048, -.071).add(socket)
      foot.position.lerp(back, tuck)
      foot.quaternion.slerp(folded, tuck)
      const scale = (1 - contact) + contact * seat.radius / perchRadius
      foot.scale.setScalar(scale)
      for (const toe of toes) {
        toe.base.rotation.x = toe.sense * (.16 * tuck - .38 * open)
        toe.end.rotation.x = toe.sense * (.39 * tuck - .53 * open)
      }

      // Re-aim after the complete foot transform. The ankle and socket are
      // each defined once, in their own parent frames.
      ankle.copy(shin.position).multiplyScalar(scale).applyQuaternion(foot.quaternion).add(foot.position)
      socket.sub(ankle).applyQuaternion(inverse.copy(foot.quaternion).invert())
      const length = socket.length()
      basisQuat(socket, xAxis, shin.quaternion)
      shin.scale.z = length / rig.tarsusLength / scale
    }
  }
}
