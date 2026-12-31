import assert from 'node:assert/strict'
import test from 'node:test'
import { filterDemoServices, demoServices } from '../src/service-catalog'

test('service search matches service titles without case sensitivity', () => {
  assert.deepEqual(
    filterDemoServices(demoServices, 'KONSELING ANAK').map(({ title }) => title),
    ['Konseling Anak dan Remaja'],
  )
})

test('service search matches audience and purpose and returns all items for a blank query', () => {
  assert.deepEqual(
    filterDemoServices(demoServices, 'orang tua').map(({ title }) => title),
    ['Konsultasi Orang Tua', 'Skrining Tumbuh Kembang', 'Tes IQ'],
  )
  assert.deepEqual(
    filterDemoServices(demoServices, 'kemampuan berpikir').map(({ title }) => title),
    ['Tes IQ'],
  )
  assert.equal(filterDemoServices(demoServices, '   ').length, 4)
})

test('service search returns no items when there is no match', () => {
  assert.deepEqual(filterDemoServices(demoServices, 'asesmen'), [])
})
