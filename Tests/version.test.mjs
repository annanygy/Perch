import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('app, package, lockfile and README identify the same Perch version', () => {
  const { version } = JSON.parse(read('package.json'))
  const lock = JSON.parse(read('package-lock.json'))
  assert.match(version, /^\d+\.\d+\.\d+$/)
  assert.equal(lock.version, version, 'package-lock.json version')
  assert.equal(lock.packages[''].version, version, 'package-lock.json root package')
  const plist = read('Assets/Info.plist')
  const short = plist.match(/<key>CFBundleShortVersionString<\/key>\s*<string>([^<]+)<\/string>/)
  assert.equal(short?.[1], version, 'CFBundleShortVersionString')
  assert.equal(read('README.md').match(/^# 栖羽 · Perch (\S+)/)?.[1], version, 'README title')
})

test('试验沿用最近采纳的版本，构建号与记录一致且逐次递增', () => {
  const entries = [...read('CHANGELOG.md').matchAll(/^## (\d+\.\d+\.\d+) · 构建 (\d+) · (.+)$/gm)]
  const adopted = entries.find(entry => entry[3].startsWith('已采纳'))
  assert.ok(adopted, '缺少已采纳版本')
  const version = adopted[1]
  const plist = read('Assets/Info.plist')
  assert.equal(entries[0][1], version, '试验不能提前升版本')
  assert.equal(JSON.parse(read('package.json')).version, version)
  const build = plist.match(/<key>CFBundleVersion<\/key>\s*<string>([^<]+)/)?.[1]
  assert.equal(build, entries[0][2])
  assert.equal(Number(build), Number(entries[1][2]) + 1, '新构建须接续上一构建')
})
