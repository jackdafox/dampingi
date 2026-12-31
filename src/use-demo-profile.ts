'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { demoParentProfile } from './demo-data'
import { loadDemoProfile, saveDemoProfile } from './profile-client'
import type { DemoProfile } from './profile-validation'

export type ProfileConnection = 'loading' | 'connected' | 'unavailable'
export type ProfileSaveStatus = {
  state: 'idle' | 'saving' | 'saved' | 'failed'
  message: string
}

type DemoProfileState = {
  profile: DemoProfile
  profileConnection: ProfileConnection
  saveStatus: ProfileSaveStatus
}

type DemoProfileTransport = {
  load: (signal: AbortSignal) => Promise<DemoProfile>
  save: (profile: DemoProfile) => Promise<DemoProfile>
}

const initialProfile: DemoProfile = {
  displayName: demoParentProfile.displayName.replace(' (contoh fiktif)', ''),
  email: demoParentProfile.email,
}

export function createDemoProfileWorkflow(
  profile: DemoProfile,
  transport: DemoProfileTransport,
) {
  let state: DemoProfileState = {
    profile,
    profileConnection: 'loading',
    saveStatus: { state: 'idle', message: '' },
  }
  const listeners = new Set<() => void>()

  function update(nextState: DemoProfileState) {
    state = nextState
    listeners.forEach((listener) => listener())
  }

  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    clearSaveStatus: () => update({ ...state, saveStatus: { state: 'idle', message: '' } }),
    async load(signal: AbortSignal) {
      try {
        const loadedProfile = await transport.load(signal)
        if (signal.aborted) return
        update({ ...state, profile: loadedProfile, profileConnection: 'connected' })
      } catch {
        if (!signal.aborted) update({ ...state, profileConnection: 'unavailable' })
      }
    },
    async save(nextProfile: DemoProfile): Promise<DemoProfile> {
      update({ ...state, saveStatus: { state: 'saving', message: '' } })
      try {
        const savedProfile = await transport.save(nextProfile)
        update({
          profile: savedProfile,
          profileConnection: 'connected',
          saveStatus: { state: 'saved', message: 'Perubahan tersimpan di Supabase.' },
        })
        return savedProfile
      } catch (error) {
        const message = error instanceof Error
          ? error.message
          : 'Gagal menyimpan ke Supabase. Coba lagi.'
        update({ ...state, saveStatus: { state: 'failed', message } })
        throw error
      }
    },
  }
}

export function useDemoProfile() {
  const [workflow] = useState(() => createDemoProfileWorkflow(initialProfile, {
    load: loadDemoProfile,
    save: saveDemoProfile,
  }))
  const { profile, profileConnection, saveStatus } = useSyncExternalStore(
    workflow.subscribe,
    workflow.getSnapshot,
    workflow.getSnapshot,
  )

  useEffect(() => {
    const controller = new AbortController()
    void workflow.load(controller.signal)
    return () => controller.abort()
  }, [workflow])

  return {
    profile,
    profileConnection,
    saveStatus,
    saveProfile: (nextProfile: DemoProfile) => workflow.save(nextProfile),
    clearSaveStatus: () => workflow.clearSaveStatus(),
  }
}
