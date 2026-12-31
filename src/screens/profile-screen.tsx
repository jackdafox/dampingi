'use client'

import { useState, type FormEvent } from 'react'
import { AppHeader } from '../components/app-header'
import { Icon } from '../components/icon'
import type { PreviewProps } from '../components/types'
import { parseDemoProfile, type DemoProfile } from '../profile-validation'
import type { ProfileConnection, ProfileSaveStatus } from '../use-demo-profile'

type ProfileScreenProps = PreviewProps & {
  onBack: () => void
  onSave: (profile: DemoProfile) => Promise<DemoProfile>
  clearSaveStatus: () => void
  profile: DemoProfile
  profileConnection: ProfileConnection
  saveStatus: ProfileSaveStatus
}

export function ProfileScreen({ avatarInitial, clearSaveStatus, onBack, onSave, onTogglePreview, previewMode, profileConnection, profile, saveStatus }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(profile)
  const [validationMessage, setValidationMessage] = useState('')
  const isSaving = saveStatus.state === 'saving'

  function startEditing() {
    setDraft(profile)
    setValidationMessage('')
    clearSaveStatus()
    setIsEditing(true)
  }

  function cancelEditing() {
    setDraft(profile)
    setValidationMessage('')
    clearSaveStatus()
    setIsEditing(false)
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextProfile = { displayName: draft.displayName.trim(), email: draft.email.trim() }

    if (!parseDemoProfile(nextProfile)) {
      setValidationMessage('Gunakan nama dan email fiktif yang berakhiran @example.test.')
      return
    }

    setValidationMessage('')
    try {
      const savedProfile = await onSave(nextProfile)
      setDraft(savedProfile)
      setIsEditing(false)
    } catch {
      // Save outcome stays in the profile workflow.
    }
  }

  return (
    <>
      <AppHeader avatarInitial={avatarInitial} onBack={onBack} onTogglePreview={onTogglePreview} previewMode={previewMode} />
      <main className={`grid flex-1 content-start gap-[21px] px-[22px] py-[30px] pb-7 max-[360px]:gap-[21px] max-[360px]:px-[17px] ${previewMode === 'desktop' ? 'min-[768px]:mx-auto min-[768px]:w-full min-[768px]:max-w-[760px] min-[768px]:px-[clamp(32px,5vw,76px)] min-[768px]:py-12' : ''}`} id="main-content">
        <section aria-labelledby="profile-title" className="grid gap-2">
          <h1 id="profile-title" className="m-0 font-heading text-[clamp(34px,8vw,42px)] leading-[1.12] tracking-[-.02em] text-ink">Profil</h1>
          <p className="m-0 max-w-[42ch] text-[15px] leading-[1.55] text-muted">Data fiktif untuk meninjau tampilan profil.</p>
        </section>

        <section aria-label="Ringkasan profil contoh" className="flex items-center gap-[15px] rounded-[20px] border border-line bg-surface p-[18px]">
          <span aria-hidden="true" className="grid h-[58px] w-[58px] flex-none place-items-center rounded-full bg-peach text-xl font-extrabold text-ink">{avatarInitial}</span>
          <div className="min-w-0"><p className="m-0 wrap-anywhere text-[17px] font-extrabold text-ink">{profile.displayName}</p><span className="text-[13px] text-muted">Akun contoh bersama</span></div>
          <span aria-hidden="true" className="ml-auto grid h-9 w-9 flex-none place-items-center rounded-full bg-surface-soft text-sage-deep"><Icon className="h-[18px] w-[18px]" name="user" /></span>
        </section>

        {isEditing ? (
          <form className="grid gap-4" onSubmit={saveProfile}>
            <div className="grid gap-[7px]"><label className="text-xs font-extrabold text-muted" htmlFor="profile-name">Nama</label><input autoComplete="off" className="min-h-[50px] w-full rounded-xl border border-line bg-surface px-[13px] py-[10px] text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus" id="profile-name" maxLength={80} onChange={(event) => setDraft((current) => ({ ...current, displayName: event.target.value }))} required value={draft.displayName} /></div>
            <div className="grid gap-[7px]"><label className="text-xs font-extrabold text-muted" htmlFor="profile-email">Email</label><input autoComplete="off" className="min-h-[50px] w-full rounded-xl border border-line bg-surface px-[13px] py-[10px] text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus" id="profile-email" maxLength={254} onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))} pattern="[^\s@]+@example[.]test" required title="Gunakan email fiktif yang berakhiran @example.test." type="email" value={draft.email} /></div>
            <div className="grid grid-cols-2 gap-[10px]">
              <button className="min-h-[54px] rounded-[15px] border border-line bg-surface px-[14px] py-[11px] font-extrabold text-ink hover:bg-surface-soft disabled:cursor-not-allowed focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus" disabled={isSaving} onClick={cancelEditing} type="button">Batal</button>
              <button className="min-h-[54px] rounded-[15px] bg-sage px-4 py-3 text-[15px] font-extrabold text-white hover:bg-sage-deep disabled:cursor-not-allowed disabled:bg-[#DDE5DE] disabled:text-muted focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus" disabled={isSaving} type="submit">{isSaving ? 'Menyimpan…' : 'Simpan'}</button>
            </div>
          </form>
        ) : (
          <>
            <dl className="m-0 grid gap-0">
              <div className="grid gap-1 border-t border-b border-line px-px py-[15px]"><dt className="text-xs font-extrabold text-muted">Nama</dt><dd className="m-0 font-bold text-ink">{profile.displayName}</dd></div>
              <div className="grid gap-1 border-b border-line px-px py-[15px]"><dt className="text-xs font-extrabold text-muted">Email</dt><dd className="m-0 font-bold text-ink">{profile.email}</dd></div>
            </dl>
            <button className="mt-0.5 min-h-[54px] w-full rounded-[15px] bg-sage px-4 py-3 text-[15px] font-extrabold text-white hover:bg-sage-deep disabled:cursor-not-allowed disabled:bg-[#DDE5DE] disabled:text-muted focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus" disabled={profileConnection !== 'connected'} onClick={startEditing} type="button">Ubah profil</button>
          </>
        )}

        <p className="m-0 text-[13px] text-muted">Profil contoh bersama. Gunakan data fiktif; hanya email @example.test diterima.</p>
        <p aria-live="polite" className={`m-0 min-h-[22px] text-[13px] font-extrabold ${profileConnection === 'unavailable' ? 'text-[#93352F]' : 'text-sage-deep'}`} role="status">
          {validationMessage || saveStatus.message || (profileConnection === 'loading' ? 'Memuat profil demo dari Supabase…' : profileConnection === 'unavailable' ? 'Supabase tidak tersedia. Profil belum dapat dimuat.' : '')}
        </p>
      </main>
    </>
  )
}
