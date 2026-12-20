// Cloud forest seen through a long lens. Bake two foliage depths once, then
// bend and relight them independently. All outputs are in linear light.
import * as T from 'three'
import { indexSpots, spotScale } from './spotIndex.ts'
import { mulberry32 } from '../ThirdParty/Feather/src/bird/util'
import { width, height, strips, frames, pixels } from 'perch:forest-film'

function canopy(seed: number, near: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = 960
  const g = canvas.getContext('2d')!,
    rnd = mulberry32(seed)
  g.fillStyle = 'black'
  g.fillRect(0, 0, 1536, 960)
  function leaf(x: number, y: number, d: number, a: number, k: number) {
    g.save()
    g.translate(x, y)
    g.rotate(a)
    g.fillStyle = 'rgba(255,255,255,' + k + ')'
    g.beginPath()
    g.moveTo(0, 0)
    g.bezierCurveTo(0.18 * d, -0.27 * d, 0.58 * d, -0.18 * d, d, 0)
    g.bezierCurveTo(0.61 * d, 0.04 * d, 0.47 * d, 0.26 * d, 0, 0)
    g.fill()
    g.restore()
  }
  function spray(x: number, y: number, l: number, a: number, n: number) {
    const dx = Math.cos(a),
      dy = Math.sin(a),
      bend = (rnd() - 0.5) * 0.3
    g.beginPath()
    g.moveTo(x, y)
    g.quadraticCurveTo(
      x + l * (dx * 0.56 - dy * bend),
      y + l * (dy * 0.56 + dx * bend),
      x + dx * l,
      y + dy * l,
    )
    g.strokeStyle = 'rgba(255,255,255,.66)'
    g.lineWidth = Math.max(0.8, l * (0.019 + n * 0.009))
    g.stroke()
    for (let i = 0; i < 6; i++) {
      const u = 0.15 + 0.16 * i,
        sign = i % 2 ? 1 : -1,
        f = (1 - u) * u * 2 * bend
      const xx = x + (dx * u - dy * f) * l,
        yy = y + (dy * u + dx * f) * l
      if (n > 0) spray(xx, yy, l * (0.27 + rnd() * 0.28), a + sign * (0.42 + rnd() * 0.96), n - 1)
      else leaf(xx, yy, l * (0.53 + rnd() * 0.63), a + sign * (0.19 + rnd() * 1.37), 0.32 + rnd() * 0.67)
    }
  }
  if (near) {
    spray(-80, 773, 402, -0.65, 1)
    spray(1518, -50, 426, 2.29, 1)
    spray(850, 1080, 505, -0.53, 1)
    spray(232, -80, 270, 2.08, 1)
    spray(1645, 632, 348, 3.41, 1)
  } else {
    for (let i = 0; i < 24; i++) {
      const x = rnd() * 1720 - 90
      g.fillStyle = 'rgba(255,255,255,' + (0.09 + rnd() * 0.24) + ')'
      g.save()
      g.translate(x, 938)
      g.rotate((rnd() - 0.5) * 0.52)
      g.fillRect(-10, -1160, 5 + rnd() * 92, 1260)
      g.restore()
      const top = rnd() > 0.57
      spray(x, top ? -20 : 1000, (top ? 165 : 310) + rnd() * 363, (top ? 1 : -1) * (0.48 + rnd() * 2.16), 2)
    }
    for (let i = 0; i < 1400; i++)
      leaf(rnd() * 1680 - 80, rnd() * 1010 - 25, 17 + rnd() * 109, rnd() * 6.28, 0.07 + rnd() * 0.37)
  }
  const tex = new T.CanvasTexture(canvas)
  tex.minFilter = T.LinearMipMapLinearFilter
  return tex
}

// bakeLeaves has released both input textures. Reuse one after disposal
// so no additional Three UUID is taken from the behaviour random stream.
function filmTexture(tex: T.CanvasTexture<HTMLCanvasElement | ImageData>) {
  tex.image = new ImageData(new Uint8ClampedArray(pixels.buffer, pixels.byteOffset, pixels.length), width, height)
  tex.minFilter = tex.magFilter = T.LinearFilter
  tex.generateMipmaps = false
  tex.flipY = false
  tex.needsUpdate = true
  return tex
}

const groveFragment = `
  varying vec2 vUv;
  uniform sampler2D leaves, field;
  uniform bool baking, cached;
  uniform float sun,amber,mist,dark,uTime,aspect,wind,cloud,haze,azimuth;
  uniform vec2 drift;
  uniform sampler2D film;
  uniform float filmPhase;
  // Ray coordinates remove the changing solar angle. Each row of the
  // forest film is a rendered light profile at a different wind phase.
  vec2 sampleFilm(float ray, float phase) {
    vec2 unit=fract(vec2(ray,phase)*(1./6.28318530718));
    float pos=unit.x*${strips}.;
    vec2 at=vec2(fract(pos)*${width-1}.,floor(pos)*${frames+1}.+unit.y*${frames}.);
    vec4 pair=textureLod(film,(at+.5)/vec2(${width}.,${height}.),0.);
    return (pair.rb*256.+pair.ga)/257.;
  }
  uniform vec4 spots[36];
  #ifdef INDEXED_SPOTS
    uniform highp uvec4 spotIndex[128];
  #endif
  float highlights(vec2 pane, vec2 parallax) {
    float glints=0.;
    #ifdef INDEXED_SPOTS
    ivec2 cell=ivec2(floor((pane-parallax*.007)*${spotScale}.0))+ivec2(16,8);
    cell=clamp(cell,ivec2(0),ivec2(31,15));
    uint candidates=spotIndex[cell.y*8+(cell.x>>2)][cell.x&3];
    for(int j=0;j<4;j++){
      int i=int(candidates&255u)-1;
      candidates>>=8u;
      if(i<0) break;
    #else
    for(int i=0;i<36;i++){
    #endif
      vec4 s=spots[i]; vec2 d=pane-s.xy-parallax*.007;
      float q=dot(d,d)/(s.z*s.z);
      if(q<1.){
        float disc=1.-smoothstep(.66,1.,q);
        glints+=disc*(.7+.47*smoothstep(.31,.9,q))*s.w;
      }
    }
    return glints;
  }
  void main(){
    float t=uTime;
    vec2 uv=vUv;
    vec2 pane=(uv-.5)*vec2(aspect,1.);
    // Stable background plate. Never bake illumination, haze, movement
    // or branch shadows. G is the lens rotation before conversion to radians.
    if (baking) {
      float spin=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
      gl_FragColor=vec4(highlights(pane,vec2(0.)),spin,0.,1.);
      return;
    }
    vec2 p=(uv-.5)*min(vec2(aspect/1.6,1.6/aspect),vec2(1.))*.91+.5;
    float breeze, shafts;
    float slope=pane.x-(.54-.55*azimuth)*pane.y+.57;
    float horizontal=sin(t*.51+p.x*11.)*.0018;
    if (cached) {
      vec2 layers=sampleFilm(slope-wind*.006+horizontal-azimuth,filmPhase+p.y*6.);
      breeze=-wind*.006+(layers.y*2.-1.)*.002+horizontal;
      shafts=layers.x;
    } else {
      breeze=-wind*.006+sin(t*.31+p.y*6.)*.002+horizontal;
      float path=slope+breeze-azimuth;
      shafts=.5+.27*sin(path*33.)+.15*sin(path*49.)+.08*sin(path*102.);
    }
    float shade=texture2D(leaves,p+vec2(breeze,0.)+drift*.004).r;
    float mid=texture2D(leaves,p*.77+vec2(.13,.21)-drift*.006).g;
    float foreground=texture2D(leaves,p+vec2(breeze*2.,breeze*.34)-drift*.012).b;
    float open=clamp(1.04-shade*.86-mid*.55,0.,1.);
    vec2 east=vec2(-.28+azimuth,.44);
    float halo=exp(-2.9*dot(pane-east,pane-east));
    float depth=smoothstep(-.28,1.22,uv.y*.53+open*.89+halo*.32);
    vec3 base=mix(vec3(.009,.022,.039),vec3(.013,.055,.045),sun);
    vec3 green=mix(vec3(.028,.089,.13),vec3(.151,.347,.155),sun);
    green=mix(green,vec3(.277,.170,.102),amber*.86);
    green=mix(green,vec3(.218,.354,.249),mist*.71);
    vec3 sky=mix(vec3(.35,.58,.72),vec3(1.,1.,.56),sun);
    sky=mix(sky,vec3(1.,.39,.087),amber);
    sky=mix(sky,vec3(1.,.77,.42),mist);
    vec3 col=mix(base,green,depth*depth*.94);
    float fog=halo*open*(.05+sun*.095+mist*.44+amber*.4);
    col+=sky*(fog*(.55+.8*shafts)+mist*.04);
    float glints=cached ? texelFetch(field,ivec2(gl_FragCoord.xy),0).r : highlights(pane,drift);
    col+=sky*glints*(.075+.4*sun+.28*amber+.22*mist)*(.51+halo+open);
    // Moving light shafts break up cloud cover without another texture pass.
    col*=1.-cloud*(.11+.18*shafts);
    col=mix(col,vec3(.41,.56,.52),haze*sun*(.07+.08*open));
    col=mix(col,base*vec3(.73,1.18,.9),min(.93,foreground*.86));
    col*=mix(1.,.48,dark)*(.82+.18*smoothstep(.0,.64,uv.y));
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export type BakeLeaves = (distant: T.CanvasTexture, close: T.CanvasTexture) => T.Texture

export function grove(scene: T.Scene, bakeLeaves: BakeLeaves) {
  const r = mulberry32(639)
  const spots = Array.from({ length: 36 }, (_, i) => {
    const x = i < 16 ? -0.72 + r() * 0.65 : (r() - 0.5) * 2.18
    return new T.Vector4(
      x,
      r() * 0.75 - 0.23,
      0.012 + r() ** 2 * 0.083,
      (0.018 + r() ** 2 * 0.32) * (i < 16 ? 1 : 0.56),
    )
  })
  const index = indexSpots(spots)
  const distant = canopy(229, false), near = canopy(44, true)
  const leaves = bakeLeaves(distant, near)
  const u = {
    spotIndex: { value: index },
    field: { value: null as T.Texture | null },
    cached: { value: false },
    baking: { value: false },
    leaves: { value: leaves },
    film: { value: filmTexture(near) },
    filmPhase: { value: 0 },
    spots: { value: spots },
    sun: { value: 1 },
    amber: { value: 0 },
    mist: { value: 0 },
    dark: { value: 0 },
    wind: { value: 0 },
    cloud: { value: 0 },
    haze: { value: 0 },
    azimuth: { value: 0 },
    uTime: { value: 0 },
    aspect: { value: 1 },
    drift: { value: new T.Vector2() },
  }
  const mat = new T.ShaderMaterial({
    uniforms: u,
    defines: index ? { INDEXED_SPOTS: 1 } : {},
    depthWrite: false,
    fragmentShader: groveFragment,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }',
  })
  const sky = new T.Mesh(new T.PlaneGeometry(2, 2), mat)
  sky.frustumCulled = false
  sky.renderOrder = 1000
  scene.add(sky)

  // Independent beetle trajectories, with long dark intervals between flashes.
  const count = 33
  const g = new T.BufferGeometry()
  const a = new Float32Array(count * 3),
    light = new Float32Array(count)
  const loops = Array.from({ length: count }, () => [
    r() * 6.283,
    r() * 6.283,
    r() * 0.68 + 0.3,
    (r() - 0.5) * 5.9,
    r() * 1.96 - 0.59,
    -0.36 - r() * 1.94,
  ])
  g.setAttribute('position', new T.BufferAttribute(a, 3))
  g.setAttribute('power', new T.BufferAttribute(light, 1))
  const sparks = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { uHeight: { value: 1000 } },
    vertexShader: `
      attribute float power;
      uniform float uHeight;
      varying float glow;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(uHeight*(.042+.107*power)/(-mv.z),3.,92.);
        glow=power;
      }`,
    fragmentShader: `
      varying float glow;
      void main(){
        vec2 v=gl_PointCoord-.5;
        float rr=dot(v,v);
        float a=exp(-rr*310.)+exp(-rr*26.)*.19;
        gl_FragColor=vec4(vec3(2.3,2.1,.57)*glow,a);
      }`,
  })
  const swarm = new T.Points(g, sparks)
  swarm.frustumCulled = false
  scene.add(swarm)
  const aim = new T.Vector3()
  let attraction = 0
  return {
    material: mat, u,
    update(t: number, h: number, target: T.Vector3 | null, dt: number) {
      u.uTime.value = t
      // Same simulation clock for pauses, tab changes and fast re-entry.
      u.filmPhase.value = Math.fround(Math.fround(t)*Math.fround(.31)) % (2*Math.PI)
      const bright = Math.min(1, u.dark.value + u.amber.value * .32) * (1-.32*Math.abs(u.wind.value))
      swarm.visible = bright > 0.025
      if (!swarm.visible) return
      if (target) aim.lerp(target, attraction === 0 ? 1 : 1 - Math.exp(-dt * 3.5))
      attraction += ((target ? 1 : 0) - attraction) * (1 - Math.exp(-dt * (target ? 1.8 : 1.2)))
      sparks.uniforms.uHeight.value = h
      loops.forEach(([o, p, k, x, y, z], i) => {
        const f = t * k
        a[3 * i] = x + .12*u.wind.value*k + 0.32 * Math.sin(f * 0.47 + o) + 0.078 * Math.cos(f * 1.04 + p)
        a[3 * i + 1] = y + 0.18 * Math.cos(f * 0.75 + p) + 0.07 * Math.sin(f * 1.29 + o)
        a[3 * i + 2] = z + 0.42 * Math.sin(f * 0.52 + o)
        if (i < 5 && attraction > 0.003) {
          const k = attraction * (1 - i * 0.04)
          a[3 * i] += (aim.x + 0.22 * Math.cos(f * 2 + o) - a[3 * i]) * k
          a[3 * i + 1] += (aim.y + 0.17 * Math.sin(f * 2 + p) - a[3 * i + 1]) * k
          a[3 * i + 2] += (aim.z - 0.25 - a[3 * i + 2]) * k
        }
        light[i] = bright * (0.05 + 0.95 * (0.5 + 0.5 * Math.cos(f * 1.92 + o * 6)) ** 5) * (0.5 + 0.5 * k)
      })
      g.attributes.position.needsUpdate = true
      g.attributes.power.needsUpdate = true
    },
  }
}
