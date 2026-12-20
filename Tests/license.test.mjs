import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
test('Perch license matches the SPDX text and package metadata', () => {
  // https://raw.githubusercontent.com/spdx/license-list-data/main/text/PolyForm-Noncommercial-1.0.0.txt
  const hash = createHash('sha256').update(read('LICENSE').replaceAll('\r\n', '\n')).digest('hex')
  assert.equal(hash, 'ffcca38841adb694b6f380647e15f17c446a4d1656fed51a1e2041d064c94cc8')
  assert.equal(JSON.parse(read('package.json')).license, 'PolyForm-Noncommercial-1.0.0')
  assert.equal(JSON.parse(read('package-lock.json')).packages[''].license, 'PolyForm-Noncommercial-1.0.0')
  assert.match(read('NOTICE.txt'), /^Required Notice: Copyright © 2026 ygy\. 栖羽 · Perch$/m)
})
