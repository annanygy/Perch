// Build one habitat from the checked-out sources. No comparison archives or app required.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const output = process.argv[2] || 'build/web'
const version = JSON.parse(readFileSync('package.json')).version
const build = readFileSync('Assets/Info.plist', 'utf8').match(/CFBundleVersion<\/key>\s*<string>(\d+)/)[1]
mkdirSync(output, { recursive: true })
const save = (name, data) => writeFileSync(join(output, name), data)
const text = (path) => readFileSync(path, 'utf8')
const bundle = join(output, 'habitat.js')
execFileSync(process.execPath, ['Tools/bundle.mjs', bundle], { stdio: 'inherit' })
const digest = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const hash = digest(bundle)
save(
  'index.html',
  text('Web/index.html')
    .replaceAll('@VERSION@', version)
    .replaceAll('@BUILD@', build)
    .replace('@SCENE@', hash.slice(0, 12))
    .replace('@APP@', digest('Web/app.js').slice(0, 12))
    .replace('@STYLE@', () => text('Web/style.css')),
)
for (const name of ['app.js', 'mark.svg']) copyFileSync('Web/' + name, join(output, name))
copyFileSync(process.argv[3] || 'Previews/dawn.jpg', join(output, 'dawn.jpg'))
save(
  'licenses.txt',
  ['NOTICE.txt', 'LICENSE', 'ThirdParty/Feather/LICENSE', 'node_modules/three/LICENSE']
    .map(text)
    .join('\n\n'),
)
save('.nojekyll', '')
console.log('Perch', version, build, hash)
