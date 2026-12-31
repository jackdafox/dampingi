'use client'

import { useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { AppHeader } from './components/app-header'
import { BottomNavigation } from './components/bottom-navigation'
import type { PreviewMode, ScreenId } from './components/types'
import { CalendarScreen } from './screens/calendar-screen'
import { HomeScreen } from './screens/home-screen'
import { ProfileScreen } from './screens/profile-screen'
import { ServiceScreen } from './screens/service-screen'
import { useDemoProfile } from './use-demo-profile'

export default function AppShell() {
  const [screen, setScreen] = useState<ScreenId>('home')
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop')
  const { profile, profileConnection, saveProfile, saveStatus, clearSaveStatus } = useDemoProfile()
  const avatarInitial = profile.displayName.trim().charAt(0).toUpperCase() || 'A'

  function navigate(nextScreen: ScreenId) {
    setScreen(nextScreen)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  function togglePreview() {
    setPreviewMode((mode) => mode === 'desktop' ? 'mobile' : 'desktop')
  }

  const desktopShell = previewMode === 'desktop'
    ? 'min-[768px]:grid min-[768px]:w-full min-[768px]:max-w-[1280px] min-[768px]:grid-cols-[238px_minmax(0,1fr)] min-[768px]:grid-rows-[auto_auto_minmax(0,1fr)] min-[768px]:border-x min-[768px]:border-line'
    : 'min-[768px]:h-svh min-[768px]:overflow-hidden'
  const mobilePreviewScroll = previewMode === 'mobile'
    ? 'min-[768px]:overflow-y-auto min-[768px]:pb-[calc(78px+max(8px,env(safe-area-inset-bottom))+28px)]'
    : ''
  const mobileFadeVisibility = previewMode === 'mobile' ? 'block' : 'block min-[768px]:hidden'

  return (
    <MotionConfig reducedMotion="user">
      <div className={`relative mx-auto flex min-h-svh w-full max-w-[390px] flex-col bg-canvas max-[767px]:h-svh max-[767px]:overflow-hidden ${desktopShell}`} data-preview-mode={previewMode} data-screen={screen}>
        <a className="fixed top-2 left-2 z-10 -translate-y-[160%] rounded-lg bg-ink px-[14px] py-[10px] text-white focus:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus" href="#main-content">Lewati ke konten</a>
        <div className="flex min-h-[34px] items-center justify-between gap-2 bg-surface-soft px-5 py-[5px] text-[11px] font-bold tracking-[.015em] text-ink max-[360px]:px-[14px] max-[360px]:text-[10px] min-[768px]:col-span-full">
          <span className="font-extrabold uppercase tracking-[.06em] text-sage-deep">Ruang demo</span>
          <span className="min-w-0 text-right leading-tight">Contoh fiktif · bukan jadwal tersedia</span>
        </div>
        {screen === 'home' && <div className="min-[768px]:col-span-full"><AppHeader avatarInitial={avatarInitial} onTogglePreview={togglePreview} previewMode={previewMode} /></div>}
        <motion.div animate={{ opacity: 1, y: 0 }} className={`flex min-h-0 flex-1 flex-col max-[767px]:overflow-y-auto max-[767px]:pb-[calc(78px+max(8px,env(safe-area-inset-bottom))+28px)] ${mobilePreviewScroll} ${previewMode === 'desktop' ? 'min-[768px]:col-start-2 min-[768px]:row-start-3 min-[768px]:border-l min-[768px]:border-line' : ''}`} initial={{ opacity: 0, y: 4 }} key={screen} transition={{ duration: 0.16, ease: 'easeOut' }}>
          {screen === 'home' && <HomeScreen displayName={profile.displayName} onOpenServices={() => navigate('service')} previewMode={previewMode} />}
          {screen === 'service' && <ServiceScreen avatarInitial={avatarInitial} onBack={() => navigate('home')} onTogglePreview={togglePreview} previewMode={previewMode} />}
          {screen === 'booking' && <CalendarScreen avatarInitial={avatarInitial} onBack={() => navigate('service')} onTogglePreview={togglePreview} previewMode={previewMode} />}
          {screen === 'profile' && <ProfileScreen avatarInitial={avatarInitial} clearSaveStatus={clearSaveStatus} onBack={() => navigate('home')} onSave={saveProfile} onTogglePreview={togglePreview} previewMode={previewMode} profile={profile} profileConnection={profileConnection} saveStatus={saveStatus} />}
        </motion.div>
        <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[calc(78px+max(8px,env(safe-area-inset-bottom))+28px)] bg-linear-to-b from-transparent to-canvas ${mobileFadeVisibility} max-[767px]:block`} />
        <div className={`${previewMode === 'desktop' ? 'min-[768px]:col-start-1 min-[768px]:row-start-3' : ''}`}>
          <BottomNavigation onNavigate={navigate} previewMode={previewMode} screen={screen} />
        </div>
      </div>
    </MotionConfig>
  )
}
