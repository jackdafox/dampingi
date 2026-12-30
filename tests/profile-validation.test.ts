import assert from 'node:assert/strict'
import test from 'node:test'
import { parseDemoProfile } from '../src/profile-validation'

test('demo profile validation trims accepted fictional fields', () => {
  assert.deepEqual(
    parseDemoProfile({ displayName: '  Alya  ', email: '  ALYA@example.test  ' }),
    { displayName: 'Alya', email: 'alya@example.test' },
  )
})

test('demo profile validation rejects non-fictional email addresses', () => {
  assert.equal(parseDemoProfile({ displayName: 'Alya', email: 'alya@example.com' }), null)
})

test('demo profile validation rejects empty, oversized, and control-character names', () => {
  assert.equal(parseDemoProfile({ displayName: '  ', email: 'alya@example.test' }), null)
  assert.equal(parseDemoProfile({ displayName: 'a'.repeat(81), email: 'alya@example.test' }), null)
  assert.equal(parseDemoProfile({ displayName: 'Alya\nTest', email: 'alya@example.test' }), null)
})
