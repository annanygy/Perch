import { build } from 'esbuild'
import { adaptFeather } from '../Tools/feather.mjs'

// Exercise real geometry and IK without requiring WebGL in the unit test runner.
// esbuild resolves the same extensionless Feather imports as the release.
export async function loadBirdModel(adapt = true) {
  const model = await build({
    stdin: {
      contents: `
        export { mountainGem } from './Habitat/mountaingem'
        export { createFeet } from './Habitat/feet'
        export { maintenance } from './Habitat/maintenance'
        export { releasePose } from './Habitat/recovery'
        export { perchFrames } from './ThirdParty/Feather/src/env/branch'
        export { createSway } from './ThirdParty/Feather/src/env/sway'
        export { fitOptics } from './Habitat/optics'
        export { fitVitality, Respiration } from './Habitat/vitality'
        export { ShaderLib } from 'three'
        export { createBird } from './ThirdParty/Feather/src/bird'
        export { createNectarFlight } from './Habitat/nectar'
        export { StrokeControl, Flight } from './Habitat/flight'
        export { createWingbeat, WingFrame } from './Habitat/wingbeat'
        export { createBlossom } from './Habitat/blossom'
        export { Vector3, Scene, Group } from 'three'
      `,
      resolveDir: process.cwd(),
    },
    plugins: adapt ? [{ name: 'feather', setup: adaptFeather }] : [],
    format: 'esm', platform: 'node', bundle: true, write: false,
    banner: { js: 'const matchMedia=()=>({matches:false});' },
  })
  return await import('data:text/javascript;base64,' + Buffer.from(model.outputFiles[0].contents).toString('base64'))
}
