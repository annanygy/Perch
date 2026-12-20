import { createHash } from 'node:crypto'

// The three stationary filters from grove.ts, in canopy coordinates. Store
// one linear-light image independent of output size, wind, camera and sun.
const bake = `
  varying vec2 vUv;
  uniform sampler2D distant, closeLeaves;
  float soft(sampler2D tex, vec2 p, float lv) {
    vec2 d=exp2(lv)*vec2(.00042,.00068);
    return .25*(textureLod(tex,p+d,lv).r+textureLod(tex,p-d,lv).r+
           textureLod(tex,p+vec2(d.x,-d.y),lv).r+textureLod(tex,p+vec2(-d.x,d.y),lv).r);
  }
  void main() {
    gl_FragColor=vec4(soft(distant,vUv,4.9),soft(distant,vUv,5.4),soft(closeLeaves,vUv,4.3),1.);
  }
`

// R holds the maximum blur radius and G records the common depth only
// for dim, low-contrast tiles. A bright particle disables the shortcut.
const tile = `
  uniform sampler2D tScene, tZ;
  uniform vec2 uBands[16];
  uniform float uBandWidth;
  uniform float uFocus, uAperture, uMaxCoc;
  void main() {
    ivec2 base=ivec2(gl_FragCoord.xy)*8;
    ivec2 last=textureSize(tZ,0)-1;
    // A tile outside the aligned resolve bands has only the far
    // depth. Keep all its colour tests, including tiny highlights.
    bool sky=false;
    if (uBandWidth>0.) {
      vec2 span=uBands[int(float(base.x)/uBandWidth)];
      sky=float(base.y)<span.x || float(base.y)>=span.y;
    }
    float farZ=sky ? texelFetch(tZ,base,0).r : 0.;
    float lo=1e9, hi=-1e9;
    vec3 low=vec3(1e9), high=vec3(-1e9);
    for (int y=0; y<8; ++y) {
      for (int x=0; x<8; ++x) {
        ivec2 at=min(base+ivec2(x,y),last);
        float inv=sky ? farZ : texelFetch(tZ,at,0).r;
        lo=min(lo,inv);
        hi=max(hi,inv);
        vec3 rgb=texelFetch(tScene,at,0).rgb;
        low=min(low,rgb);
        high=max(high,rgb);
      }
    }
    float m=max(lensCoc(lo,uFocus,uAperture,uMaxCoc),lensCoc(hi,uFocus,uAperture,uMaxCoc));
    bool smoothTile=hi==lo && all(lessThan(high,vec3(.58))) &&
      all(greaterThan(low,vec3(-.58))) && all(lessThan(high-low,vec3(.022)));
    gl_FragColor=vec4(m,smoothTile ? lo : -65504.,0.,0.);
  }
`

// Fold the old dilation pass into sampling. Its 3x3 neighbourhood
// fits in the tile cache and is only needed where we actually gather.
const samples = `
  uniform sampler2D tScene, tZ, tField;
  uniform bool uCached;
  const int uTile=8;
  float sampleInv(vec2 uv){return textureLod(tZ,uv,0.).r;}
  float invAt(ivec2 p){return texelFetch(tZ,p,0).r;}
  float nearby(ivec2 p) {
    ivec2 last=textureSize(tTile,0)-1;
    vec2 mid=texelFetch(tTile,p,0).rg;
    bool smoothTile=mid.g > -65504.;
    float m=mid.r;
    // This tile alone rules out the two-ring path and saturates R.
    // A half-size centre comes from this tile (rounding < 1px);
    // grade only gathers for c0 < 4. Keep the near-band test intact.
    if (!smoothTile && m >= 1.95 && m+1. >= max(4., uMaxCoc*.5)) return m;
    for (int y=-1;y<=1;y++) {
      for (int x=-1;x<=1;x++) {
        if (x==0 && y==0) continue;
        vec2 t=texelFetch(tTile,clamp(p+ivec2(x,y),ivec2(0),last),0).rg;
        m=max(m,t.r);
        smoothTile=smoothTile && mid.g==t.g;
      }
    }
    return smoothTile ? -m : m;
  }
`

// Only for a flat, dim field with a six-pixel blur disc. Two equal-area annuli, sampled at
// their RMS radii 3 and sqrt(27). Keep pixel rotation and centre weight.
// No reuse of previous frames. All mixed-depth tiles retain
// the upstream depth-dependent spiral, focus, jitter and bloom.
const half = `
  vec2 size=vec2(textureSize(tScene,0));
  ivec2 px=ivec2(min(floor(gl_FragCoord.xy)*2.+1.,size-1.));
  vec2 uv=(vec2(px)+.5)/size;
  float bound=nearby(px/uTile);
  vec3 centre=texelFetch(tScene,px,0).rgb;
  if (bound < 0. && abs(bound+6.) < .03) {
    float angle=uCached ? texelFetch(tField,ivec2(gl_FragCoord.xy),0).g :
      fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
    float rot=angle*6.2831853;
    vec2 a=vec2(cos(rot),sin(rot))*3.;
    vec2 b=vec2(-a.y,a.x);
    vec2 c=(a+b)*1.224745;
    vec2 d=(a-b)*1.224745;
    vec3 s=textureLod(tScene,uv+a*uTexel,0.).rgb+textureLod(tScene,uv-a*uTexel,0.).rgb
         + textureLod(tScene,uv+b*uTexel,0.).rgb+textureLod(tScene,uv-b*uTexel,0.).rgb
         + textureLod(tScene,uv+c*uTexel,0.).rgb+textureLod(tScene,uv-c*uTexel,0.).rgb
         + textureLod(tScene,uv+d*uTexel,0.).rgb+textureLod(tScene,uv-d*uTexel,0.).rgb;
    gl_FragColor=vec4((centre+4.25*s)/35.,bound);
    return;
  }
  float z=invAt(px);
  float c0=lensCoc(z,uFocus,uAperture,uMaxCoc);
  // The grade never reads half-resolution colour inside the near band.
  vec3 rgb=abs(bound)<1.95 ? centre : gather(uv,vec4(centre,z),c0,gl_FragCoord.xy,bound);
  gl_FragColor=vec4(rgb,c0);
`

const composite = `
  // Any signed neighbour certifies the whole upsampling footprint is
  // far. Otherwise use the four original depth-weighted taps below.
  vec2 coord=(vUv*uRes*.5-.25)/vec2(textureSize(tDof,0));
  vec4 sky=texture2D(tDof,coord);
  if (sky.a < -4.1) return sky.rgb;
  vec4 p0=vec4(texture2D(tScene,vUv).rgb,sampleInv(vUv));
`

// Repurpose the former dilation pass for a single off-screen bake at startup.
// Reuse its quad, allocation order and material count; new Three object
// UUIDs otherwise advance the same random stream as the behaviour system.
const prepare = `
    regions: regional,
    fieldTarget: wireRT,
    drawField(material: THREE.ShaderMaterial) {
      const previous = renderer.getRenderTarget();
      try {
        quad.material = material;
        renderer.setRenderTarget(wireRT);
        renderer.render(fsScene, fsCam);
      } finally {
        renderer.setRenderTarget(previous);
        quad.material = gradeMat;
      }
    },
    bakeLeaves(distant: THREE.CanvasTexture, close: THREE.CanvasTexture) {
      const previous = renderer.getRenderTarget();
      bakeMat.uniforms.distant.value = distant;
      bakeMat.uniforms.closeLeaves.value = close;
      try {
        quad.material = bakeMat;
        renderer.setRenderTarget(leafRT);
        renderer.render(fsScene, fsCam);
        return leafRT.texture;
      } finally {
        renderer.setRenderTarget(previous);
        quad.material = gradeMat;
        bakeMat.uniforms.distant.value = bakeMat.uniforms.closeLeaves.value = null;
        bakeMat.dispose();
        distant.dispose();
        close.dispose();
      }
    },`

// Keep the third-party file intact. Guard every splice against upstream
// drift, including the shared camera projection and the bloom threshold.
export function adaptLens(source) {
  if (createHash('sha256').update(source).digest('hex') !==
      'a36f37119521cdf61699b5bdd0998e5eeaf2edf5557d0185583384b6b1331551')
    throw Error('Revalidate lens against the new Feather post.ts')
  function splice(start, end, text) {
    const i=source.indexOf(start), j=end ? source.indexOf(end,i+start.length) : i+start.length
    if (i<0 || j<0) throw Error('Missing post.ts anchor ' + start)
    source=source.slice(0,i)+text+source.slice(j)
  }
  function replace(start, text) { splice(start, '', text) }
  // Retain hardware filtering of half-float inverse depth at occlusion
  // boundaries. The scene colour stays in its original texture.
  replace('uniform sampler2D tColor;','')
  replace('      tColor: { value: sceneRT.texture },\n','')
  replace('  const uTile = { value: 16 };\n','')
  replace('gl_FragColor = vec4(texture2D(tColor, vUv).rgb, invZ);','gl_FragColor = vec4(invZ);')
  splice('const tileFrag','// the gather itself',`
const bakeFrag = \`precision highp float;\n${bake}\n\`;
const tileFrag = \`precision highp float;\n\${lensGlsl}\n${tile}\`;
`)
  splice('uniform sampler2D tPack;', 'uniform vec2 uTexel;', 'uniform sampler2D tTile;\n')
  replace('const int MIN_TAPS', samples+'const int MIN_TAPS')
  replace('float c0, vec2 seed)', 'float c0, vec2 seed, float bound)')
  replace('gather(vUv, p0, c0, gl_FragCoord.xy)', 'gather(vUv, p0, c0, gl_FragCoord.xy, nearby(ivec2(vUv*uRes)/uTile))')
  splice('  float R = min(R0,', '  float area', `  float R = min(R0,abs(bound)+1.);
`)
  splice('    vec4 p = texture2D(tPack,', '    float ci', `    vec2 tap=uv+spin*uSpiral[i]*r*uTexel;
    vec4 p=vec4(0.,0.,0.,sampleInv(tap));
`)
  // A sample outside the CoC has exactly zero weight. No colour
  // fetch, bloom or summation is needed; all nonzero weights are intact.
  replace('    vec3 s = p.rgb;', `    if (ci <= r - 1.) continue;
    vec3 s = textureLod(tScene,tap,0.).rgb;`)
  splice('  vec2 size = vec2(textureSize(tPack, 0));','\n}',half)
  replace('  vec4 p0 = texture2D(tPack, vUv);',composite)
  replace('float d = min(t.a, FAR)', 'float d = min(abs(t.a), FAR)')
  // Only the final grade targets the sRGB canvas. Preserve Three r187's
  // transfer curve and its linear toe, including negative inputs. On
  // WebKit/Apple GPU the two highp pow(vec3,vec3) calls dominate this pass.
  replace('  c = linearToOutputTexel(vec4(c, 1.0)).rgb;',`  vec3 encoded = exp2(log2(max(c, vec3(0.0031308))) * 0.41666);
  c = mix(encoded * 1.055 - 0.055, c * 12.92, lessThanEqual(c, vec3(0.0031308)));`)
  // Keep lift in display space before gamma. Never evaluate log2(0), even
  // on a masked channel, and map nonpositive values back to exactly zero.
  replace('  c = pow(max(c, 0.0), 1.0 / uGamma);',`  vec3 corrected = exp2(log2(max(c, vec3(1e-30))) * (1.0 / uGamma));
  c = mix(vec3(0.0), corrected, greaterThan(c, vec3(0.0)));`)
  replace('const TAPS = phone ? 24 : 48;', 'const TAPS = 24;')
  replace('const packRT = new THREE.WebGLRenderTarget(1, 1, { type:', "const depthRT = new THREE.WebGLRenderTarget(1, 1, { format: renderer.extensions.has('EXT_color_buffer_float') ? THREE.RedFormat : THREE.RGBAFormat, type:")
  replace('const tileOpts = { type:', "const tileOpts = { format: renderer.extensions.has('EXT_color_buffer_float') ? THREE.RGFormat : THREE.RGBAFormat, type:")
  replace('const tileMaxRT = new THREE.WebGLRenderTarget(1, 1, tileOpts);','const leafRT = new THREE.WebGLRenderTarget(1536, 960, { type: THREE.HalfFloatType, depthBuffer:false });')
  splice('const dofRT = ', '  const wireRT', 'const dofRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });\n')
  splice('  const dilateMat =', '  const gather =', `  const bakeMat = new THREE.ShaderMaterial({
    vertexShader: fsVert, fragmentShader: bakeFrag, depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: { distant: { value: null }, closeLeaves: { value: null } },
  });
`)
  replace('uniforms: { tPack: { value: packRT.texture }, uTile, ...lens }', 'uniforms: { tZ:{value:depthRT.texture},tScene:{value:sceneRT.texture},uBands:{value:new Float32Array(32)},uBandWidth:{value:0},...lens }')
  splice('    tPack: { value: packRT.texture },', '    uTexel:', '    tZ:{value:depthRT.texture},tScene:{value:sceneRT.texture}, tTile: { value: tileRT.texture }, tField: { value: null }, uCached: { value: false },\n')
  replace('    [packMat, packRT],','    [packMat, depthRT],')
  replace('    [dilateMat, tileMaxRT],\n','')
  splice('  function drawPicture(', '    // lens wide shut:', `  const regional = { layer: null, planner: null,
    stats: { active:false, fraction:1, rects:0, frames:0, fills:0, reason:'full' } };
  function drawPicture(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    // Allocate at the real sample count, including on the first frame
    // after resize. Only the explicit WebGL2 resolve path has two FBOs.
    renderer.setRenderTarget(sceneRT);
    const { layer, planner, stats } = regional;
    const count = sceneRT.samples;
    const separate = layer && count && !renderer.extensions.has('WEBGL_multisampled_render_to_texture');
    const area = separate ? planner.plan(camera,sceneRT.width,sceneRT.height) : null;
    tileMat.uniforms.uBandWidth.value = area ? area.stride : 0;
    if (area) tileMat.uniforms.uBands.value = area.bounds;
    stats.active = !!area;
    stats.fraction = area ? area.pixels/(sceneRT.width*sceneRT.height) : 1;
    stats.rects = area ? area.rects.length/4 : 0;
    stats.reason = !layer ? 'full' : !separate ? 'attachments' : area ? 'regions' : 'bounds';
    stats.frames++;
    if (area) {
      const u = layer.uniforms;
      try {
        // Rasterize the moving forest once, in linear HDR at native
        // resolution. Its depth clear restores all vacated regions.
        sceneRT.samples = 0;
        renderer.setRenderTarget(sceneRT);
        quad.material = layer;
        renderer.render(fsScene,fsCam);
        stats.fills++;
        sceneRT.samples = count;
        renderer.setRenderTarget(sceneRT);
        sceneRT.perchRects = area.rects;
        u.bandWidth.value = area.stride;
        u.bands.value = area.bounds;
        u.plate.value = sceneRT.texture;
        renderer.render(scene,camera);
      } finally {
        sceneRT.samples = count;
        sceneRT.perchRects = null;
        u.plate.value = null;
        u.bandWidth.value = 0;
        quad.material = gradeMat;
      }
    } else renderer.render(scene,camera);
`)
  replace('    endDrawing() {', prepare+'\n    endDrawing() {')
  splice('      packRT.setSize(W, H);','      dofRT.setSize', `      if (d !== 1 || TILE !== 8) throw Error("Unexpected depth tile size");
      depthRT.setSize(W,H);
      tileRT.setSize(Math.ceil(W/TILE),Math.ceil(H/TILE));
`)
  return source.replaceAll("packMat", "depthMat").replaceAll("packFrag", "depthFrag")
}
