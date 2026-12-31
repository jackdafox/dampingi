import { parseDemoProfile, type DemoProfile } from './profile-validation'

export async function loadDemoProfile(signal: AbortSignal): Promise<DemoProfile> {
  const response = await fetch('/api/profile', { cache: 'no-store', signal })
  const payload: unknown = await response.json()
  if (!response.ok || typeof payload !== 'object' || payload === null) {
    throw new Error('Profile request failed')
  }

  const profile = parseDemoProfile((payload as { profile?: unknown }).profile)
  if (!profile) throw new Error('Profile response invalid')
  return profile
}

export async function saveDemoProfile(profile: DemoProfile): Promise<DemoProfile> {
  let response: Response
  try {
    response = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
      cache: 'no-store',
    })
  } catch {
    throw new Error('Tidak dapat terhubung ke Supabase. Coba lagi.')
  }

  const payload: unknown = await response.json().catch(() => null)
  if (!response.ok || typeof payload !== 'object' || payload === null) {
    if (response.status === 409) throw new Error('Email demo ini sudah digunakan.')
    throw new Error('Gagal menyimpan ke Supabase. Coba lagi.')
  }

  const savedProfile = parseDemoProfile((payload as { profile?: unknown }).profile)
  if (!savedProfile) throw new Error('Respons Supabase tidak valid. Coba lagi.')
  return savedProfile
}
