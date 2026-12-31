import assert from 'node:assert/strict'
import test from 'node:test'
import { createDemoProfileWorkflow } from '../src/use-demo-profile'

const initialProfile = { displayName: 'Rani', email: 'rani@example.test' }
const savedProfile = { displayName: 'Alya', email: 'alya@example.test' }

function createWorkflow(transport: {
  load: (signal: AbortSignal) => Promise<typeof initialProfile>
  save: (profile: typeof initialProfile) => Promise<typeof initialProfile>
}) {
  return createDemoProfileWorkflow(initialProfile, transport)
}

test('profile workflow exposes the loaded server profile', async () => {
  const workflow = createWorkflow({
    load: async () => savedProfile,
    save: async (profile) => profile,
  })

  await workflow.load(new AbortController().signal)

  assert.deepEqual(workflow.getSnapshot(), {
    profile: savedProfile,
    profileConnection: 'connected',
    saveStatus: { state: 'idle', message: '' },
  })
})

test('profile workflow exposes failed load without replacing the fallback profile', async () => {
  const workflow = createWorkflow({
    load: async () => { throw new Error('offline') },
    save: async (profile) => profile,
  })

  await workflow.load(new AbortController().signal)

  assert.deepEqual(workflow.getSnapshot(), {
    profile: initialProfile,
    profileConnection: 'unavailable',
    saveStatus: { state: 'idle', message: '' },
  })
})

test('profile workflow ignores an aborted load result', async () => {
  let finishLoad!: (profile: typeof savedProfile) => void
  const controller = new AbortController()
  const workflow = createWorkflow({
    load: () => new Promise((resolve) => { finishLoad = resolve }),
    save: async (profile) => profile,
  })

  const loading = workflow.load(controller.signal)
  controller.abort()
  finishLoad(savedProfile)
  await loading

  assert.equal(workflow.getSnapshot().profileConnection, 'loading')
  assert.deepEqual(workflow.getSnapshot().profile, initialProfile)
})

test('profile workflow exposes save progress and canonical success', async () => {
  let finishSave!: (profile: typeof savedProfile) => void
  const workflow = createWorkflow({
    load: async () => initialProfile,
    save: () => new Promise((resolve) => { finishSave = resolve }),
  })

  const saving = workflow.save(savedProfile)
  assert.deepEqual(workflow.getSnapshot().saveStatus, { state: 'saving', message: '' })

  finishSave(savedProfile)
  await saving

  assert.deepEqual(workflow.getSnapshot(), {
    profile: savedProfile,
    profileConnection: 'connected',
    saveStatus: { state: 'saved', message: 'Perubahan tersimpan di Supabase.' },
  })
})

test('profile workflow exposes failed and conflicting save outcomes', async () => {
  const workflow = createWorkflow({
    load: async () => initialProfile,
    save: async () => { throw new Error('Email demo ini sudah digunakan.') },
  })
  const changes: string[] = []
  workflow.subscribe(() => changes.push(workflow.getSnapshot().saveStatus.state))

  await assert.rejects(workflow.save(savedProfile), /Email demo ini sudah digunakan\./)

  assert.deepEqual(workflow.getSnapshot().saveStatus, {
    state: 'failed',
    message: 'Email demo ini sudah digunakan.',
  })
  assert.deepEqual(changes, ['saving', 'failed'])
})
