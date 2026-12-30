import assert from 'node:assert/strict'
import test from 'node:test'
import { filterDemoServices, demoServices } from '../src/service-catalog'

test('service search matches placeholder titles without case sensitivity', () => {
  assert.deepEqual(
    filterDemoServices(demoServices, 'LAYANAN A').map(({ title }) => title),
    ['Layanan A (contoh)'],
  )
})

test('service search matches descriptions and returns all items for a blank query', () => {
  assert.equal(filterDemoServices(demoServices, 'deskripsi').length, 2)
  assert.equal(filterDemoServices(demoServices, '   ').length, 2)
})

test('service search returns no items when there is no match', () => {
  assert.deepEqual(filterDemoServices(demoServices, 'asesmen'), [])
})
