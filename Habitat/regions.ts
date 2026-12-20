import * as T from 'three'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import type { Sway } from '../ThirdParty/Feather/src/env/sway'

// Each column represents an interval of covered raster pixels. Endpoints
// are exclusive at the top and right, exactly as in blitFramebuffer.
export const columns = 16
export class Regions {
  bounds = new Float32Array(columns*2)
  rects: number[] = []
  stride = 0
  width = 0
  height = 0
  pixels = 0
  reset(width: number, height: number) {
    this.width = width
    this.height = height
    this.stride = Math.ceil(width / (columns*8))*8
    this.rects.length = 0
    this.pixels = 0
    for (let i=0;i<columns;i++) {
      this.bounds[2*i] = height
      this.bounds[2*i+1] = 0
    }
  }
  add(left: number, bottom: number, right: number, top: number) {
    if (!Number.isFinite(left+bottom+right+top)) {
      this.bounds.fill(0)
      for (let i=1;i<this.bounds.length;i+=2) this.bounds[i]=this.height
      return
    }
    // Extra pixels for rounding and coverage. Keep tile boundaries integral.
    const lo = Math.max(0,Math.floor((bottom-3)/32)*32)
    const hi = Math.min(this.height,Math.ceil((top+3)/32)*32)
    if (lo >= hi) return
    for (let i=Math.max(0,Math.floor((left-3)/this.stride)); i<columns && i*this.stride<right+3; i++) {
      this.bounds[2*i] = Math.min(this.bounds[2*i],lo)
      this.bounds[2*i+1] = Math.max(this.bounds[2*i+1],hi)
    }
  }
  finish() {
    // Merge nearly equal adjacent spans outward. Each extra WebGL resolve
    // can flush work on a tile GPU, even when its area is very small.
    const tolerance = this.height*.118
    for (let i=0;i<columns;) {
      let low=this.bounds[2*i], high=this.bounds[2*i+1], j=i+1
      if (high>low) {
        let minTop=high, maxBottom=low
        while (j<columns) {
          const a=this.bounds[2*j], b=this.bounds[2*j+1]
          if (a>=b || Math.max(high,b)-Math.min(minTop,b)+Math.max(maxBottom,a)-Math.min(low,a)>tolerance) break
          low=Math.min(low,a); high=Math.max(high,b)
          minTop=Math.min(minTop,b); maxBottom=Math.max(maxBottom,a)
          j++
        }
        for (let k=i;k<j;k++) { this.bounds[2*k]=low; this.bounds[2*k+1]=high }
      }
      i=j
    }
    const out = this.rects
    for (let k=0;k<columns;k++) {
      const x = k*this.stride, right = Math.min(this.width,x+this.stride)
      const y = this.bounds[2*k], top = this.bounds[2*k+1]
      if (x >= right || top <= y) continue
      this.pixels += (right-x)*(top-y)
      const n = out.length
      if (n && out[n-2]===x && out[n-3]===y && out[n-1]===top) out[n-2]=right
      else out.push(x,y,right,top)
    }
    return this.pixels / (this.width*this.height)
  }
}

// Bound the pre-skin positions once for each contributing bone. Linear
// skinning is a convex combination. The projection of the union's convex
// hull lies in the rectangle enclosing all its projected corners.
function skinVolumes(bird: BirdHandle) {
  const skeleton = bird.rig.skeleton
  const boxes = skeleton.bones.map(() => new T.Box3())
  const p = new T.Vector3(), root = new T.Vector3(), delta = new T.Vector3()
  bird.root.traverse(obj => {
    if (!(obj instanceof T.SkinnedMesh)) return
    const {position, skinIndex, skinWeight, aRoot, aData} = obj.geometry.attributes
    for (let i=0;i<position.count;i++) {
      p.fromBufferAttribute(position,i)
      let radius = 0
      if (aRoot) {
        root.fromBufferAttribute(aRoot,i)
        // Match DEFORM_BODY in the pinned material. Displacement under
        // rotation is at most angle * radius. A tiny margin covers the
        // quantized hinge direction. Long wing and tail blades have zero
        // gain, so treating their entire length as motion is wasteful.
        const id = aData.getY(i), channel = aData.getW(i)
        const gain = Math.abs(aData.getZ(i)) * Math.abs(.6 + .8*aData.getX(i))
        if (channel>3.5) radius = Math.max(.1,gain)*.05+.002
        else if (id>3.5) { p.copy(root); radius=.001 }
        else {
          const axis = id>1.5 ? .025*(.5+Math.abs(aData.getX(i))) : 0
          const ornament = channel>.5 && channel<2.5 ? .5 : 0
          radius = p.distanceTo(root)*(gain+axis+ornament)+.002
        }
      }
      delta.setScalar(radius)
      for (let j=0;j<4;j++) {
        if (!skinWeight.getComponent(i,j)) continue
        const box = boxes[skinIndex.getComponent(i,j)]
        box.expandByPoint(p.sub(delta))
        box.expandByPoint(p.addScaledVector(delta,2))
        p.sub(delta)
      }
    }
  })
  return boxes.flatMap((box,i) => box.isEmpty() ? [] : [{box, bone:skeleton.bones[i], inverse:skeleton.boneInverses[i]}])
}

export function regionPlanner(scene: T.Scene, bird: BirdHandle, branch: T.Group, sway: Sway, sky: T.Material) {
  const area = new Regions()
  const volumes = skinVolumes(bird)
  const pv = new T.Matrix4(), m = new T.Matrix4()
  const projected = new T.Box3(), whole = new T.Box3(), expanded = new T.Box3()
  const twig = new Set<T.Object3D>()
  branch.traverse(obj => twig.add(obj))
  const segments = new Map<T.BufferGeometry,T.Box3[]>()
  // Group whole triangles, never just isolated vertices. A long fibre
  // crossing a column must still contribute its entire raster footprint.
  branch.traverse(obj => {
    if (!(obj instanceof T.Mesh)) return
    const g = obj.geometry, pos = g.attributes.position
    if (segments.has(g) || g.attributes.aShoot) return
    const groups = new Map<number,T.Box3>(), v = new T.Vector3()
    const at = (i: number) => g.index ? g.index.getX(i) : i
    for (let i=0; i<(g.index?.count ?? pos.count); i+=3) {
      const key = Math.floor(pos.getX(at(i))*3)
      let part = groups.get(key)
      if (!part) groups.set(key, part = new T.Box3())
      for (let j=0;j<3;j++) part.expandByPoint(v.fromBufferAttribute(pos,at(i+j)))
    }
    segments.set(g, [...groups.values()])
  })
  const drawn = new Map<T.BufferGeometry,T.Matrix4>()
  const point = new T.Vector3()
  const p = bird.plumage
  let fallback = false
  function add(box: T.Box3) {
    area.add((1+box.min.x)*area.width/2,(1+box.min.y)*area.height/2,
      (1+box.max.x)*area.width/2,(1+box.max.y)*area.height/2)
  }
  function project(box: T.Box3) {
    // Check the closest homogeneous corner before the perspective divide.
    const e = m.elements
    if (e[15]+Math.min(box.min.x*e[3],box.max.x*e[3])+Math.min(box.min.y*e[7],box.max.y*e[7])+
      Math.min(box.min.z*e[11],box.max.z*e[11]) <= .02) fallback = true
    return projected.copy(box).applyMatrix4(m)
  }
  function visit(obj: T.Object3D) {
    if (obj instanceof T.SkinnedMesh) {
      if (obj.skeleton !== bird.rig.skeleton) fallback = true
      return
    }
    if (!(obj instanceof T.Mesh || obj instanceof T.Line || obj instanceof T.Points) || obj.material === sky) return
    m.multiplyMatrices(pv,obj.matrixWorld)
    const g = obj.geometry
    if (obj instanceof T.Points) {
      const {position,energy,power,aSize} = g.attributes
      if (!energy && !power && !aSize) { fallback = true; return }
      // Zero-sized dust can still rasterize a depth sample on a driver
      // which clamps point sizes. Include it, even with zero colour.
      for (let i=0;i<position.count;i++) {
        if (energy && !energy.getX(i)) continue
        point.fromBufferAttribute(position,i)
        const e = m.elements
        const z = e[3]*point.x+e[7]*point.y+e[11]*point.z+e[15]
        if (z<=.01) continue
        let r = power ? 46 : 4
        if (aSize) {
          const u = obj.material.uniforms
          r = Math.max(u.uMinPx.value, u.uMaxCoc.value*1.6*u.uDpr.value, aSize.getX(i)*u.uScale.value/z)*.5
        }
        point.applyMatrix4(m)
        const x=(point.x+1)*area.width/2, y=(point.y+1)*area.height/2
        area.add(x-r,y-r,x+r,y+r)
      }
      return
    }
    if (obj instanceof T.InstancedMesh || g.attributes.position.usage===T.DynamicDrawUsage) {
      fallback = true
      return
    }
    const parts = segments.get(g)
    if (parts) {
      if (drawn.get(g)?.equals(obj.matrixWorld)) return
      drawn.set(g,obj.matrixWorld)
      for (const part of parts) {
        const weight = Math.max(0,(part.max.x+3)*.20833)**2
        const pad = weight*sway.uniforms.uSway.value.length()+.032
        add(project(expanded.copy(part).expandByScalar(pad)))
      }
      return
    }
    if (!g.boundingBox) g.computeBoundingBox()
    expanded.copy(g.boundingBox!)
    if (twig.has(obj)) {
      const u = sway.uniforms, stem = u.uShootRoot.value
      const shoot = !!g.attributes.aShoot
      const h = Math.max(0,((shoot ? stem.x : expanded.max.x)+3)*.20833)**2
      let pad = h*u.uSway.value.length()+.032
      if (shoot) {
        const d = Math.hypot(
          Math.max(Math.abs(expanded.min.x-stem.x), Math.abs(expanded.max.x-stem.x)),
          Math.max(Math.abs(expanded.min.y-stem.y), Math.abs(expanded.max.y-stem.y)),
          Math.max(Math.abs(expanded.min.z-stem.z), Math.abs(expanded.max.z-stem.z)))
        pad += 2*d*u.uShootMove.value.length()+u.uShootBend.value.length()+u.uBudBend.value.length()
      }
      expanded.expandByScalar(pad)
    }
    add(project(expanded))
  }
  function plan(camera: T.Camera, width: number, height: number) {
    area.reset(width,height)
    fallback = false
    drawn.clear()
    if (p.uWingSpread.value.lengthSq()>0 || p.uWingOut.value.lengthSq()>0 ||
        p.uWingLift.value.length()>.025 || Math.abs(p.uGorget.value)>.5 || Math.abs(p.uCrest.value)>.5) return null
    for (const lift of p.uLift.value) if (Math.abs(p.uFluff.value)+Math.abs(lift)>1) return null
    scene.updateMatrixWorld()
    pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    whole.makeEmpty()
    for (const {box,bone,inverse} of volumes) {
      m.multiplyMatrices(pv,bone.matrixWorld).multiply(inverse)
      whole.union(project(box))
    }
    add(whole)
    scene.traverseVisible(visit)
    const fraction = area.finish()
    return !fallback && fraction>0 && fraction<.98 ? area : null
  }
  return {plan,area}
}
