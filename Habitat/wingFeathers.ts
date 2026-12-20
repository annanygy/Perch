import * as T from 'three'
import type { BirdHandle } from '../ThirdParty/Feather/src/bird'
import { smooth } from './cycle.ts'
import type { Flight } from './flight'
import type { WingFrame } from './wingbeat'

// Feather binds two separate sets of remiges, one to the mantle, the other
// to the wing bones. The folded loft uses cosmetic lengths to meet at a
// common point. Match its shafts to the spread vanes once, before binding
// the same surface to the colour and depth passes.
function pairBlades(bird: BirdHandle) {
  const g = bird.feathers.flight.geometry
  const { position, normal, skinIndex, aData } = g.attributes
  const flight = new T.Float32BufferAttribute(new Float32Array(position.count * 4), 4)
  const normals = new T.BufferAttribute(new Int16Array(position.count * 3), 3, true)
  const { primaries, secondaries } = bird.species.wing
  const size = 9 * 3
  const root = new T.Vector3(), end = new T.Vector3(), shift = new T.Vector3()
  for (const side of [2, 3]) {
    const folded: number[] = [], open: number[] = []
    for (let i = 0; i < position.count; i++) {
      if (aData.getW(i) !== 3) continue
      if (aData.getY(i) === side) folded.push(i)
      if (aData.getY(i) === side + 2) open.push(i)
    }
    if (open.length !== size * (primaries + secondaries) || open.length !== folded.length)
      throw Error('Unexpected remex layout')
    // The loft lists secondaries from elbow to wrist before primaries.
    // The skeleton lists primaries first, then secondaries wrist to elbow.
    for (let blade = 0; blade < primaries + secondaries; blade++) {
      const slot = blade < primaries ? blade + secondaries : primaries + secondaries - 1 - blade
      const a = slot * size, b = blade * size
      const length = root.fromBufferAttribute(position, open[b + 1])
        .distanceTo(end.fromBufferAttribute(position, open[b + size - 2]))
      root.fromBufferAttribute(position, folded[a + 1])
      end.fromBufferAttribute(position, folded[a + size - 2])
      const scale = length / root.distanceTo(end)
      // Share the correction between root and tip on the long outer
      // primaries. Keep the inner bases tucked under the coverts.
      if (blade < primaries) root.lerp(end, .54 * blade / (primaries - 1))
      for (let row = 0; row < size; row += 3) {
        // Translate whole rows to preserve vane width and resting skin weights.
        shift.fromBufferAttribute(position, folded[a + row + 1]).sub(root).multiplyScalar(scale - 1)
        for (let j = row; j < row + 3; j++) {
          const rest = folded[a + j], spread = open[b + j]
          position.setXYZ(rest, position.getX(rest) + shift.x, position.getY(rest) + shift.y, position.getZ(rest) + shift.z)
          flight.setXYZW(rest, position.getX(spread), position.getY(spread), position.getZ(spread), skinIndex.getX(spread))
          normals.setXYZ(rest, normal.getX(spread), normal.getY(spread), normal.getZ(spread))
        }
      }
    }
  }
  g.setAttribute('aFlight', flight)
  g.setAttribute('aFlightNormal', normals)
  // Retain the original vertices for the study overlay's shaft-tip lookup.
  g.setIndex(new T.BufferAttribute(g.index!.array.filter(i => aData.getY(i) < 3.5 || aData.getW(i) !== 3), 1))
}

export function bindFlight(bird: BirdHandle) {
  pairBlades(bird)
  const exposure = { value: 0 }
  const flight = bird.feathers.flight
  for (const material of [flight.material as T.MeshStandardMaterial, flight.customDepthMaterial!]) {
    const compile = material.onBeforeCompile, key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => key + '-remiges'
    material.onBeforeCompile = (shader, renderer) => {
      compile.call(material, shader, renderer)
      shader.uniforms.uWingExposure = exposure
      const src = shader.vertexShader
      const beat = 'float fBeat = 1.0 - smoothstep(1.2, 1.6, fSpread);'
      if (!src.includes(beat) || !src.includes('#include <skinning_vertex>') ||
          !shader.fragmentShader.includes('#include <clipping_planes_fragment>'))
        throw Error('Unexpected wing shader')
      shader.vertexShader = `
        attribute vec4 aFlight;
        attribute vec3 aFlightNormal;
        uniform float uWingExposure;
        varying float vWingFade;
      ` + src
        .replace(beat, `
          bool shaft = fRest && aData.w == 3.;
          float transfer = smoothstep(.0, .52, fSpread);
          float fBeat = 1.;
          if (fRest) fUnfold = 0.;
          vWingFade = (shaft || fReal) ? uWingExposure : 0.;
        `)
        .replace('vIriN = normalize(normalMatrix * fIriN);', `
          if (shaft && transfer > 0.) {
            vec3 n = mat3(bindMatrixInverse * getBoneMatrix(aFlight.w) * bindMatrix) * aFlightNormal;
            objectNormal = mix(objectNormal, n, transfer);
            fIriN = mix(fIriN, n, transfer);
          }
          vIriN = normalize(normalMatrix * fIriN);
        `)
        .replace('#include <skinning_vertex>', `
          #include <skinning_vertex>
          if (shaft && transfer > 0.) {
            vec4 point = bindMatrixInverse * getBoneMatrix(aFlight.w) * bindMatrix * vec4(aFlight.xyz, 1.);
            transformed = mix(transformed, point.xyz, transfer);
          }
          if (vWingFade >= 1.) transformed = vec3(0.);
        `)
      // Only a few frames of handoff use coverage. It must work without
      // MSAA and in the depth pass too. Fully exposed blades are degenerate.
      shader.fragmentShader = 'varying float vWingFade;\n' + shader.fragmentShader.replace(
        '#include <clipping_planes_fragment>', `
          #include <clipping_planes_fragment>
          if (vWingFade > 0. && fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))) < vWingFade) discard;
        `)
    }
  }
  return exposure
}

// Integrate the swept vanes. Four edge pairs per feather keep the actual
// chord, outer tips and gaps. Connecting neighbouring shafts would fill
// empty space with a dark sheet, especially when viewed from above.
export function createExposure(bird: BirdHandle, frame: WingFrame, key?: T.DirectionalLight) {
  const { wing } = frame, w = bird.species.wing
  const blades = wing.bones.slice(3)
  const { aFlight, uv } = bird.feathers.flight.geometry.attributes
  const vanes = blades.map(() => [] as T.Vector3[])
  for (let i = 0; i < aFlight.count; i++) {
    const id = aFlight.getW(i)
    if (!id || uv.getX(i) === 0) continue
    const blade = blades.indexOf(bird.rig.list[id])
    if (blade < 0) continue
    vanes[blade].push(new T.Vector3().fromBufferAttribute(aFlight, i)
      .applyMatrix4(bird.rig.skeleton.boneInverses[id]))
  }
  // Remap the paired rest vertices to bone order once at construction.
  const rows = [0,2,6,8]
  const edges = vanes.map(points => {
    if (points.length !== 18) throw Error('Unexpected remex edge layout')
    return rows.flatMap(row => [points[2*row],points[2*row+1]])
  })
  const samples = 80, stride = rows.length*2
  const vertices = samples * blades.length * stride
  const geo = new T.BufferGeometry()
  const position = new T.Float32BufferAttribute(new Float32Array(vertices*3), 3).setUsage(T.DynamicDrawUsage)
  const normal = new T.Int8BufferAttribute(new Int8Array(vertices*3), 3, true).setUsage(T.DynamicDrawUsage)
  const color = new T.Float32BufferAttribute(new Float32Array(vertices*4), 4)
  const phase = { value: new T.Vector2() }
  const delta = { L: { value: new T.Vector2() }, R: { value: new T.Vector2() } }
  const sun = { value: key ? key.position.clone().sub(key.target.position).normalize() : new T.Vector3(0,1,0) }
  function arcMaterial(sweepDelta: typeof delta.L) {
    const material = new T.MeshBasicMaterial({
      transparent: true, vertexColors: true,
      depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
    })
    material.onBeforeCompile = shader => {
      shader.uniforms.uPhase = phase
      shader.uniforms.uSweep = sweepDelta
      shader.uniforms.uSun = sun
      shader.uniforms.uSky = bird.plumage.uFlash
      shader.uniforms.uPigment = { value: new T.Color(w.color) }
      shader.uniforms.uLightTint = { value: key?.color ?? new T.Color(0xffffff) }
      shader.vertexShader = `
        uniform vec2 uPhase, uSweep;
        uniform vec3 uSun, uLightTint, uPigment;
        uniform float uSky;
      ` + shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        // Rotate both position and vane normal for the live half sweep.
        float offset = uSweep.x - uSweep.y * color.x;
        float c = cos(offset), s = sin(offset);
        mat2 yaw = mat2(c, s, -s, c);
        transformed.xz = yaw * transformed.xz;
        vec3 n = normal;
        n.xz = yaw * n.xz;
        n = normalize(mat3(modelMatrix) * n);
        vec3 eye = normalize(cameraPosition - modelMatrix[3].xyz);
        n *= dot(n,eye) < 0. ? -1. : 1.;
        float sky = .5 + .5 * n.y;
        float sun = max(0., dot(n, uSun));
        float sheen = pow(max(0., dot(reflect(-uSun,n),eye)), 6.);
        // Include diffuse skylight from above and transmission when the
        // eye is facing the key light through a translucent vane.
        float above = max(0., eye.y);
        float through = smoothstep(-.32, .45, -dot(eye,uSun));
        vec3 lit = uPigment * (.46 + .71 * sky + .59 * sun);
        vec3 fill = vec3(.009,.015,.017) * (through + 1.65 * above * sky);
        vec3 light = mix(vec3(1.), uLightTint, .48);
        vColor.rgb = light * (lit + fill + (.012 * sky + .06 * sheen) * uSky) * color.z;
        vColor.a *= (1. - .16 * above * above) * (1. + dot(color.xy, uPhase));
      `)
    }
    return material
  }
  const index: number[] = []
  for (let i = 0; i < samples; i++) {
    const t = i * 2 * Math.PI / samples
    for (const [j, points] of edges.entries()) {
      for (const [k, point] of points.entries()) {
        const v = (i * blades.length + j) * stride + k
        // Overlap is highest near the roots. Integrate once per sample
        // without extra frozen vanes or preferred reversal angles.
        const outer = smooth(point.z / w.primaryLen[1])
        color.setXYZW(v, Math.cos(t), Math.sin(t), .85 + .19 * outer, (.53 + .67 * outer) / samples)
        if (k >= 2 && k%2) index.push(v-3,v-2,v-1, v-1,v-2,v)
      }
    }
  }
  geo.setIndex(index)
  geo.setAttribute('color',color)
  geo.setAttribute('position',position)
  geo.setAttribute('normal',normal)
  const meshes = (['L','R'] as const).map(side => {
    const mesh = new T.Mesh(geo, arcMaterial(delta[side]))
    mesh.name = 'bird.wingBlur.' + side
    mesh.position.copy(bird.rig.bones['shoulder.' + side].position)
    mesh.scale.x = side === 'L' ? 1 : -1
    mesh.renderOrder = 2
    mesh.visible = mesh.frustumCulled = false
    bird.rig.bones.chest.add(mesh)
    return { mesh, side }
  })
  const q = new T.Quaternion(), root = new T.Vector3(), ray = new T.Vector3(), n = new T.Vector3()
  let last = -1
  function sweep(power: number) {
    let v = 0
    for (let i = 0; i < samples; i++) {
      frame.sample(i * 2 * Math.PI / samples, power, 1, 0)
      for (let j = 0; j < blades.length; j++) {
        const primary = j < w.primaries
        const base = primary ? frame.hand : frame.fore
        root.copy(blades[j].position).applyQuaternion(base).add(primary ? frame.wrist : frame.elbow)
        frame.blade(j, q).premultiply(base)
        n.set(0,1,0).applyQuaternion(q)
        for (const point of edges[j]) {
          ray.copy(point).applyQuaternion(q).add(root)
          position.setXYZ(v,ray.x,ray.y,ray.z)
          normal.setXYZ(v,n.x,n.y,n.z)
          v++
        }
      }
    }
    position.needsUpdate = normal.needsUpdate = true
    last = power
  }
  bird.feathers.flight.geometry.addEventListener('dispose', () => {
    for (const { mesh } of meshes) {
      mesh.removeFromParent()
      mesh.material.dispose()
    }
    geo.dispose()
  })
  return {
    show(angle: number, power: number, amount: number, flight: Flight, seconds: number) {
      if (amount > 0 && power !== last) sweep(power)
      // Taper the moving highlight near Nyquist. The two wings still
      // respond independently to steering even at low refresh rates.
      const gain = .18 * (1 - smooth((flight.hz * seconds - .26) / .34))
      phase.value.set(gain*Math.cos(angle),gain*Math.sin(angle))
      for (const { mesh, side } of meshes) {
        const stroke = flight.wings[side]
        delta[side].value.set(stroke.centre * power, (stroke.amplitude - 1.02) * power)
        mesh.visible = amount > 0
        mesh.material.opacity = amount
        mesh.rotation.set(stroke.plane * power, 0, flight.bank * power, 'ZXY')
      }
    },
  }
}
