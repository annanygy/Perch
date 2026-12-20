import { build } from 'esbuild'
import fs from 'node:fs/promises'
import { adaptFeather, verifyAdapters } from './feather.mjs'
const out = process.argv[2] ?? 'build/habitat.js'
const stageProbe = process.argv.includes('--stages') ? await fs.readFile('Tests/stage-probe.js', 'utf8') : ''
const applied = new Set()
await build({
  entryPoints: ['Habitat/main.ts'],
  outfile: out,
  bundle: true,
  platform: 'browser',
  format: 'iife',
  target: 'safari17',
  loader: { '.glb': 'binary' },
  minify: true,
  legalComments: 'inline',
  plugins: [
    {
      name: 'perch',
      setup(build) {
        const portrait = process.argv.includes('--portrait')
        if (portrait || process.argv.includes('--test')) {
          build.onLoad({ filter: /Habitat\/main\.ts$/ }, async ({ path }) => {
            const code = await fs.readFile(path, 'utf8')
            const test = await fs.readFile(portrait ? 'Tests/portrait.js' : 'Tests/reel.ts', 'utf8')
            if (code.split('// PREVIEW_HOOK').length !== 2) throw Error('Missing scene test hook')
            return { contents: code.replace('// PREVIEW_HOOK', test), loader: 'ts' }
          })
        }
        adaptFeather(build, applied, stageProbe)
      },
    },
  ],
})
verifyAdapters(applied)
