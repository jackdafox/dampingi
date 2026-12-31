import assert from 'node:assert/strict'
import test from 'node:test'
import { loadDemoProfile, saveDemoProfile } from '../src/profile-client'

const profile = { displayName: 'Alya', email: 'alya@example.test' }

test('profile client loads and normalizes server profile', async (context) => {
  context.mock.method(globalThis, 'fetch', async () => Response.json({
    profile: { displayName: '  Alya  ', email: ' ALYA@example.test ' },
  }))

  assert.deepEqual(await loadDemoProfile(new AbortController().signal), profile)
})

test('profile client maps email conflicts to actionable errors', async (context) => {
  context.mock.method(globalThis, 'fetch', async () => Response.json({}, { status: 409 }))

  await assert.rejects(saveDemoProfile(profile), /Email demo ini sudah digunakan\./)
})

test('profile client rejects invalid server response payloads', async (context) => {
  context.mock.method(globalThis, 'fetch', async () => Response.json({ profile: null }))

  await assert.rejects(loadDemoProfile(new AbortController().signal), /Profile response invalid/)
})
