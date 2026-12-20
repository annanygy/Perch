import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { ShaderChunk } from 'three'
import { adaptLens } from '../Tools/lens.mjs'
import { adaptLens as atlasLens } from './Results/1.11.0/scene22/Tools/lens.mjs'

test('one canopy bake, no per-frame packed scene, and full spiral at silhouettes', () => {
  const original = readFileSync(new URL('../ThirdParty/Feather/src/post.ts', import.meta.url), 'utf8')
  const adapted = adaptLens(original)
  const passes = adapted.slice(adapted.indexOf('const dofPasses'), adapted.indexOf('function drawPicture'))
  assert.deepEqual([...passes.matchAll(/\[(\w+Mat), (\w+RT)\]/g)].map(m => m[1]), ['depthMat','tileMat','dofMat'])
  assert.ok(!adapted.includes('packRT') && !adapted.includes('tPack'))
  assert.equal(adapted.match(/setRenderTarget\(leafRT\)/g).length, 1)
  assert.ok(adapted.includes('new THREE.WebGLRenderTarget(1536, 960, { type: THREE.HalfFloatType'))
  assert.ok(adapted.includes('texelFetch(tField,ivec2(gl_FragCoord.xy),0).g'))
  assert.ok(!adapted.includes('WebGLArrayRenderTarget'))
  assert.ok(adapted.includes('depthRT.setSize(W,H);'))
  assert.ok(adapted.includes('tileRT.setSize(Math.ceil(W/TILE),Math.ceil(H/TILE))'))
  assert.ok(!adapted.includes('uDepthScale') && !adapted.includes('depthAtlas'))
  const archive = atlasLens(original)
  assert.equal(archive.match(/setRenderTarget\(leafRT,layer\)/g).length, 1)
  assert.ok(archive.includes('for (let layer=0;layer<3;layer++)'))
  assert.ok(archive.includes('new THREE.WebGLArrayRenderTarget(1536, 960, 3,'))
  assert.ok(archive.includes('dofPasses.splice(1,0,[tileMat,tileRT])'))
  const oldPasses = archive.slice(archive.indexOf('const dofPasses'), archive.indexOf('function drawPicture'))
  assert.deepEqual([...oldPasses.matchAll(/\[(\w+Mat), (\w+RT)\]/g)].map(m => m[1]), ['depthMat','dofMat'])
  assert.ok(adapted.includes('const TAPS = 24;') && adapted.includes('float ci = lensCoc(p.a,'))
  assert.throws(() => adaptLens(original.replace('0.99999', '0.999')), /Revalidate/)
})

test('the depth pass keeps hardware interpolation without copying scene colour', () => {
  const original = readFileSync(new URL('../ThirdParty/Feather/src/post.ts', import.meta.url), 'utf8')
  const adapted = adaptLens(original)
  const depth = adapted.slice(adapted.indexOf('const depthFrag'), adapted.indexOf('const bakeFrag'))
  assert.ok(depth.includes('gl_FragColor = vec4(invZ);') && !depth.includes('tColor'))
  assert.match(adapted, /const depthRT = .*THREE.RedFormat/)
  assert.ok(adapted.includes('textureLod(tZ,uv,0.).r') && !adapted.includes('tileMaxRT'))
  assert.ok(adapted.includes('mid.g==t.g') && adapted.includes('high-low,vec3(.022)'))
})

test('a certified half-resolution texel covers the complete reconstruction footprint at odd sizes', () => {
  for (const size of [1,7,8,9,17,1439,1440,3839,3840,5121]) {
    const clamp = x => Math.min(Math.ceil(size/2)-1, Math.max(0,x))
    for (let i=0;i<size;i++) {
      const first = Math.floor((i+.5)*.5-.75)
      for (const j of [clamp(first),clamp(first+1)]) {
        const centre = Math.min(size-1,2*j+1)
        const tile = Math.floor(centre/8)
        assert.ok(Math.abs(i-centre)<=2)
        // Entire sky kernel plus its bilinear support is in the 3x3 block.
        assert.ok(centre-7 >= (tile-1)*8 && centre+7 < (tile+2)*8)
      }
    }
  }
})

test('the final grade follows the pinned sRGB curve and guards both logarithms', () => {
  const scene = readFileSync(new URL('../Habitat/main.ts', import.meta.url), 'utf8')
  const post = adaptLens(readFileSync(new URL('../ThirdParty/Feather/src/post.ts', import.meta.url), 'utf8'))
  assert.match(scene, /renderer\.outputColorSpace = T\.SRGBColorSpace/)
  // Changing Three's transfer function requires revalidating the specialization.
  const transfer = ShaderChunk.colorspace_pars_fragment.split('vec4 sRGBTransferOETF')[1]
  assert.ok(transfer.includes('pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 )'))
  assert.ok(transfer.includes('value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) )'))
  let offset = post.indexOf('const gradeFrag')
  for (const part of [
    'c = toneMapping(c);',
    'exp2(log2(max(c, vec3(0.0031308))) * 0.41666)',
    'mix(encoded * 1.055 - 0.055, c * 12.92, lessThanEqual(c, vec3(0.0031308)))',
    'c = uGain * (c + uLift * (1.0 - c))',
    'exp2(log2(max(c, vec3(1e-30))) * (1.0 / uGamma))',
    'mix(vec3(0.0), corrected, greaterThan(c, vec3(0.0)))',
    'c = mix(vec3(0.5), c, uContrast)',
  ]) {
    offset = post.indexOf(part, offset)
    assert.ok(offset >= 0, part)
  }
})

test('the tile shortcut cannot shrink the spiral or enable the flat-field approximation', () => {
  const adapted = adaptLens(readFileSync(new URL('../ThirdParty/Feather/src/post.ts', import.meta.url), 'utf8'))
  for (const fragment of [
    'uMaxCoc: { value: 14 }', 'const float FAR = 4.0', 'if (c0 < FAR)',
    'if (!smoothTile && m >= 1.95 && m+1. >= max(4., uMaxCoc*.5)) return m;',
    'float R = min(R0,abs(bound)+1.);', 'float R0 = max(c0, uMaxCoc * 0.5);',
    'smoothTile ? lo : -65504.', 'float bound=nearby(px/uTile);',
  ]) assert.ok(adapted.includes(fragment), fragment)
  // Check every representable RG16F radius in [6,14]. Even if storing
  // the maximum rounded it down, the centre cannot exceed the next value.
  const half = bits => (1 + (bits & 1023) / 1024) * 2 ** ((bits >> 10) - 15)
  assert.equal(half(0x4600), 6)
  assert.equal(half(0x4b00), 14)
  for (let bits = 0x4600; bits <= 0x4b00; bits++) {
    const m = half(bits)
    for (const cap of [7, Math.max(7, Math.min(14, half(bits + 1)))]) {
      assert.equal(Math.min(cap, m + 1), Math.min(cap, 14 + 1))
    }
  }
  assert.ok(half(0x45ff) + 1 < 7)
})

test('archived 1.10 depth atlas preserves the original sample phase and allocates every tile exactly once', () => {
  // Exercise the actual sizing and fallback code generated for the WebGL build.
  const post = atlasLens(readFileSync('ThirdParty/Feather/src/post.ts','utf8'))
  const start = post.indexOf('if (d !== 1 || TILE !== 8)')
  const stop = post.indexOf('dofRT.setSize(',start)
  assert.ok(start>0 && stop>start)
  const rect = () => ({set(...v) { this.bounds=v },copy(src) { this.bounds=src.bounds.slice() }})
  const target = () => ({texture:{},viewport:rect(),scissor:rect(),
    setSize(width,height){this.width=width;this.height=height}})
  const depthRT=target(), tileRT=target(), tileMat={}, dofPasses=[['depth',depthRT],['dof',{}]]
  const depthMat={uniforms:{uRows:{value:0}}}
  const gather={tTile:{},uDepthScale:{value:rect()}}
  const args={renderer:{capabilities:{maxTextureSize:8192}},depthRT,tileRT,tileMat,dofPasses,depthMat,gather,d:1,TILE:8}
  const resize=new Function('W','H','truncateHalf',...Object.keys(args),post.slice(start,stop))
  for (const [w,h,supported] of [[3840,2160,true],[1920,1080,false],[1920,1080,true],
    [1,1,true],[7,13,true],[15,48,true],[17,25,true],[514,514,true],[777,4097,true],
    [1813,1121,true],[3840,2160,true]]) {
    resize(w,h,supported,...Object.values(args))
    const n=depthMat.uniforms.uRows.value
    if (!supported || 2*h>8192) {
      assert.equal(n,0)
      assert.equal(dofPasses.length,3)
      assert.equal(dofPasses[1][0],tileMat)
      assert.equal(gather.tTile.value,tileRT.texture)
      assert.equal(depthRT.height,h)
      assert.equal(depthRT.scissorTest,false)
      continue
    }
    assert.equal(dofPasses.length,2)
    assert.equal(gather.tTile.value,depthRT.texture)
    assert.equal(depthRT.height,2*h)
    assert.deepEqual(gather.uDepthScale.value.bounds,[.5,(h-.5)/h])
    assert.deepEqual(depthRT.viewport.bounds,depthRT.scissor.bounds)
    const width=Math.ceil(w/8), height=Math.ceil(h/8)
    const cells=new Uint8Array((depthRT.viewport.bounds[3]-h)*w)
    for (let y=0;y<height;y++) for(let x=0;x<width;x++) {
      const row=n===8 ? y>>3 : Math.floor(y/n)
      const col=x+(y-row*n)*width
      assert.ok(col<w && h+row<2*h)
      assert.equal(cells[row*w+col]++,0)
      const group=Math.floor(col/width)
      assert.equal(col-group*width,x)
      assert.equal(row*n+group,y)
    }
  }
})

test('archived 1.10 atlas signs distinguish dim sky and flat geometry, including a zero radius', () => {
  const post=atlasLens(readFileSync('ThirdParty/Feather/src/post.ts','utf8'))
  for (const snippet of [
    'truncateHalf=pixel[0]===1;',
    'lo=halfRound(lo); hi=halfRound(hi);',
    'm=lo==sky && m>0. ? -m : -65504.;',
    'packedTile!=-65504.', 'packedTile<0. ? 65504. : -65504.',
    'float inv=texelFetch(tZ,p*8,0).r;',
    'if (uRows==0) return texelFetch(tTile,p,0).rg;',
    'uv.y=min(uv.y,uDepthScale.y)*uDepthScale.x',
  ]) assert.ok(post.includes(snippet),snippet)
  const grove=readFileSync('Tests/Results/1.11.0/scene22/Habitat/grove.ts','utf8')
  assert.ok(grove.includes('glint>=1./16777216. ? -glint : fixedValue'))
  // 2^-24 is the first nonzero binary16 subnormal. Smaller positive
  // intensities used as negative tags would round to -0 on an RTZ device.
  const minimum = 2**-24
  for (const x of [0,2**-34,minimum/2,minimum,minimum*2]) {
    const fixed=.375
    const stored=x>=minimum ? -Math.trunc(x/minimum)*minimum : fixed
    assert.equal(stored>=0 ? stored : fixed,fixed)
    assert.ok(!Object.is(stored,-0))
  }
})
