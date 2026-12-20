import { createHash } from 'node:crypto'

// Bake the three stationary kernels into independent R16F array layers.
// Preserve all three original UV transforms and bilinear footprints.
const bake = `
  varying vec2 vUv;
  uniform sampler2D distant, closeLeaves;
  uniform int layer;
  float soft(sampler2D tex, vec2 p, float lv) {
    vec2 d=exp2(lv)*vec2(.00042,.00068);
    return .25*(textureLod(tex,p+d,lv).r+textureLod(tex,p-d,lv).r+
           textureLod(tex,p+vec2(d.x,-d.y),lv).r+textureLod(tex,p+vec2(-d.x,d.y),lv).r);
  }
  void main() {
    if (layer<0) {gl_FragColor=vec4(1.000732421875);return;}
    gl_FragColor=vec4(layer==2 ? soft(closeLeaves,vUv,4.3) :
      (layer==1 ? soft(distant,vUv,5.4) : soft(distant,vUv,4.9)));
  }
`

// One R16F texel per 8x8 block in a strip after the depth image.
// Nonnegative: regular blur radius. Negative: certified flat sky.
// A flat non-sky tile uses an escape value and its original depth.
const atlas = `
  uniform sampler2D tScene;
  uniform int uRows;
  // This path is enabled only after probing the actual R16F target.
  // Keep ten mantissa bits. proj.near=.02, far=96. Only sky can
  // approach zero, where the binary16 subnormal step is constant.
  float halfRound(float x) {
    if (abs(x)<.00006103515625) return trunc(x*16777216.)/16777216.;
    return uintBitsToFloat(floatBitsToUint(x)&0xffffe000u);
  }
  void main() {
    ivec2 p=ivec2(gl_FragCoord.xy);
    ivec2 size=textureSize(tDepth,0);
    if (p.y<size.y) {
      float invZ=depthAtlas(texelFetch(tDepth,p,0).r);
      gl_FragColor = vec4(invZ);
      return;
    }
    int width=(size.x+7)/8;
    int group=p.x/width;
    ivec2 base=ivec2(p.x-group*width,(p.y-size.y)*uRows+group)*8;
    if (group>=uRows || base.y>=size.y) {gl_FragColor=vec4(0.);return;}
    float lo=1e9,hi=-1e9;
    for (int y=0;y<8;++y) {
      for (int x=0;x<8;++x) {
        float z=depthAtlas(texelFetch(tDepth,min(base+ivec2(x,y),size-1),0).r);
        lo=min(lo,z); hi=max(hi,z);
      }
    }
    lo=halfRound(lo); hi=halfRound(hi);
    float m=max(lensCoc(lo,uFocus,uAperture,uMaxCoc),lensCoc(hi,uFocus,uAperture,uMaxCoc));
    if (hi==lo) {
      vec3 low=vec3(1e9),high=vec3(-1e9);
      for (int y=0;y<8;++y) {
        for (int x=0;x<8;++x) {
          vec3 rgb=texelFetch(tScene,min(base+ivec2(x,y),size-1),0).rgb;
          low=min(low,rgb); high=max(high,rgb);
        }
      }
      if (all(lessThan(high,vec3(.58))) && all(greaterThan(low,vec3(-.58))) &&
          all(lessThan(high-low,vec3(.022)))) {
        float sky=halfRound(depthAtlas(1.));
        m=lo==sky && m>0. ? -m : -65504.;
      }
    }
    gl_FragColor=vec4(m);
  }
`

// R holds the maximum blur radius and G records the common depth only
// for dim, low-contrast tiles. A bright particle disables the shortcut.
const tile = `
  uniform sampler2D tScene, tZ;
  uniform float uFocus, uAperture, uMaxCoc;
  void main() {
    ivec2 base=ivec2(gl_FragCoord.xy)*8;
    ivec2 last=textureSize(tZ,0)-1;
    float lo=1e9, hi=-1e9;
    vec3 low=vec3(1e9), high=vec3(-1e9);
    for (int y=0; y<8; ++y) {
      for (int x=0; x<8; ++x) {
        ivec2 at=min(base+ivec2(x,y),last);
        float inv=texelFetch(tZ,at,0).r;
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
  uniform int uRows;
  uniform vec2 uDepthScale;
  float sampleInv(vec2 uv){
    if (uRows>0) uv.y=min(uv.y,uDepthScale.y)*uDepthScale.x;
    return textureLod(tZ,uv,0.).r;
  }
  vec2 tileAt(ivec2 p) {
    if (uRows==0) return texelFetch(tTile,p,0).rg;
    ivec2 size=textureSize(tScene,0);
    int row=uRows==8 ? (p.y>>3) : p.y/uRows;
    ivec2 at=ivec2(p.x+(p.y-row*uRows)*((size.x+7)/8),size.y+row);
    float packedTile=texelFetch(tZ,at,0).r;
    if (packedTile!=-65504.) return vec2(abs(packedTile),packedTile<0. ? 65504. : -65504.);
    float inv=texelFetch(tZ,p*8,0).r;
    float m=lensCoc(inv,uFocus,uAperture,uMaxCoc);
    return vec2(uintBitsToFloat(floatBitsToUint(m)&0xffffe000u),inv);
  }
  float invAt(ivec2 p){return texelFetch(tZ,p,0).r;}
  float nearby(ivec2 p) {
    ivec2 last=(textureSize(tScene,0)-1)/8;
    vec2 mid=tileAt(p);
    bool smoothTile=mid.g > -65504.;
    float m=mid.r;
    // This tile alone rules out the two-ring path and saturates R.
    // A half-size centre comes from this tile (rounding < 1px);
    // grade only gathers for c0 < 4. Keep the near-band test intact.
    if (!smoothTile && m >= 1.95 && m+1. >= max(4., uMaxCoc*.5)) return m;
    for (int y=-1;y<=1;y++) {
      for (int x=-1;x<=1;x++) {
        if (x==0 && y==0) continue;
        vec2 t=tileAt(clamp(p+ivec2(x,y),ivec2(0),last));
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
    float angle=uCached ? texelFetch(tField,ivec2(gl_FragCoord.xy),0).r :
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
  vec4 p0=vec4(0.,0.,0.,sampleInv(vUv));
`

// Repurpose the former dilation pass for a single off-screen bake at startup.
// Reuse its quad, allocation order and material count; new Three object
// UUIDs otherwise advance the same random stream as the behaviour system.
const prepare = `
    fieldTarget: wireRT,
    drawField(material: THREE.ShaderMaterial) {
      const previous = renderer.getRenderTarget();
      try {
        material.uniforms.spinExtent.value.set(Math.ceil(wireRT.width/2),Math.ceil(wireRT.height/2));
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
        // Detect conversion on this driver once, before the first frame.
        // Probe a standalone pixel, never read the canvas or a live scene.
        if (leafRT.texture.format===THREE.RedFormat) {
          const gl=renderer.getContext();
          const pixel=new Float32Array(4);
          bakeMat.uniforms.layer.value=-1;
          leafRT.viewport.set(0,0,1,1);
          renderer.setRenderTarget(leafRT,0);
          renderer.render(fsScene,fsCam);
          gl.readPixels(0,0,1,1,gl.RGBA,gl.FLOAT,pixel);
          truncateHalf=pixel[0]===1;
          leafRT.viewport.set(0,0,leafRT.width,leafRT.height);
        }
        for (let layer=0;layer<3;layer++) {
          bakeMat.uniforms.layer.value = layer;
          renderer.setRenderTarget(leafRT,layer);
          renderer.render(fsScene,fsCam);
        }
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
  replace('  float d = texture2D(tDepth, vUv).x;', '')
  replace('uniform sampler2D tDepth;', 'uniform sampler2D tDepth;\nuniform float uMaxCoc;\n${lensGlsl}')
  replace('void main() {\n\n  float invZ;', 'float depthAtlas(float d) {\n  float invZ;')
  splice('  gl_FragColor = vec4(texture2D(tColor, vUv).rgb, invZ);', '\n`;', '  return invZ;\n}\n'+atlas)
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
    vec4 p=vec4(textureLod(tScene,tap,0.).rgb,sampleInv(tap));
`)
  splice('  vec2 size = vec2(textureSize(tPack, 0));','\n}',half)
  replace('  vec4 p0 = texture2D(tPack, vUv);',composite)
  replace('  if (c0 < FAR) {', '  if (c0 < FAR) {\n    p0.rgb=textureLod(tScene,vUv,0.).rgb;')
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
  // r187 replaces the superclass texture with DataArrayTexture. Suppress
  // its unused placeholder so the UUID stream still matches build 20.
  replace('const tileMaxRT = new THREE.WebGLRenderTarget(1, 1, tileOpts);',`const leafRT = new THREE.WebGLArrayRenderTarget(1536, 960, 3, {
    count:0, format:renderer.extensions.has("EXT_color_buffer_float") ? THREE.RedFormat : THREE.RGBAFormat,
    type:THREE.HalfFloatType, depthBuffer:false, minFilter:THREE.LinearFilter, magFilter:THREE.LinearFilter
  });`)
  splice('const dofRT = ', '  const wireRT', 'const dofRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });\n')
  splice('  const dilateMat =', '  const gather =', `  const bakeMat = new THREE.ShaderMaterial({
    vertexShader: fsVert, fragmentShader: bakeFrag, depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: { layer:{value:0}, distant: { value: null }, closeLeaves: { value: null } },
  });
`)
  replace('uniforms: { tPack: { value: packRT.texture }, uTile, ...lens }', 'uniforms: { tZ:{value:depthRT.texture},tScene:{value:sceneRT.texture},...lens }')
  splice('    tPack: { value: packRT.texture },', '    uTexel:', '    tZ:{value:depthRT.texture},tScene:{value:sceneRT.texture}, tTile: { value: tileRT.texture }, tField: { value: null }, uCached: { value: false },\n')
  replace('  const focusWorld =', '  let truncateHalf=false;\n  const focusWorld =')
  replace('    [packMat, packRT],','    [packMat, depthRT],')
  replace('      tDepth: { value: depth },', '      tDepth:{value:depth},tScene:{value:sceneRT.texture},uRows:{value:0},uMaxCoc:lens.uMaxCoc,')
  replace('    uTexel: { value: new THREE.Vector2() },', '    uRows:packMat.uniforms.uRows, uDepthScale:{value:new THREE.Vector2()}, uTexel: { value: new THREE.Vector2() },')
  replace('    [tileMat, tileRT],\n', '')
  replace('    [dilateMat, tileMaxRT],\n','')
  replace('    endDrawing() {', prepare+'\n    endDrawing() {')
  splice('      packRT.setSize(W, H);','      dofRT.setSize', `      if (d !== 1 || TILE !== 8) throw Error("Unexpected depth tile size");
      const across = Math.ceil(W/TILE), down = Math.ceil(H/TILE);
      const rows = Math.floor(W/across), height = H+Math.ceil(down/rows);
      // Exactly half the normalized y coordinate keeps the hardware
      // interpolation phase. Only draw and clear the used rows.
      const fits = truncateHalf && 2*H<=renderer.capabilities.maxTextureSize;
      depthRT.setSize(W,fits ? 2*H : H);
      depthRT.viewport.set(0,0,W,fits ? height : H);
      depthRT.scissor.copy(depthRT.viewport);
      depthRT.scissorTest=fits;
      packMat.uniforms.uRows.value = fits ? rows : 0;
      gather.uDepthScale.value.set(H/depthRT.height,(H-.5)/H);
      gather.tTile.value = fits ? depthRT.texture : tileRT.texture;
      if (!fits) tileRT.setSize(across,down);
      if (fits && dofPasses.length===3) dofPasses.splice(1,1);
      if (!fits && dofPasses.length===2) dofPasses.splice(1,0,[tileMat,tileRT]);
`)
  return source.replaceAll("packMat", "depthMat").replaceAll("packFrag", "depthFrag")
}
