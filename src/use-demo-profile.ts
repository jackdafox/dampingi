'use client'

import { useEffect, useState } from 'react'
import { demoParentProfile } from './demo-data'
import { loadDemoProfile, saveDemoProfile } from './profile-client'
import type { DemoProfile } from './profile-validation'

export type ProfileConnection = 'loading' | 'connected' | 'unavailable'

const initialProfile: DemoProfile = {
  displayName: demoParentProfile.displayName.replace(' (contoh fiktif)', ''),
  email: demoParentProfile.email,
}

export function useDemoProfile() {
  const [profile, setProfile] = useState<DemoProfile>(initialProfile)
  const [profileConnection, setProfileConnection] = useState<ProfileConnection>('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProfile() {
      try {
        const loadedProfile = await loadDemoProfile(controller.signal)
        setProfile(loadedProfile)
        setProfileConnection('connected')
      } catch {
        if (!controller.signal.aborted) setProfileConnection('unavailable')
      }
    }

    void loadProfile()
    return () => controller.abort()
  }, [])

  async function saveProfile(nextProfile: DemoProfile): Promise<DemoProfile> {
    const savedProfile = await saveDemoProfile(nextProfile)
    setProfile(savedProfile)
    setProfileConnection('connected')
    return savedProfile
  }

  return { profile, profileConnection, saveProfile }
}
