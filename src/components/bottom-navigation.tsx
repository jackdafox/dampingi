'use client'

import { motion } from 'motion/react'
import { Icon } from './icon'
import type { IconName, PreviewMode, ScreenId } from './types'

export function BottomNavigation({ screen, onNavigate, previewMode }: {
  screen: ScreenId
  onNavigate: (screen: ScreenId) => void
  previewMode: PreviewMode
}) {
  const items: { id: ScreenId; icon: IconName; label: string }[] = [
    { id: 'home', icon: 'home', label: 'Beranda' },
    { id: 'service', icon: 'list', label: 'Layanan' },
    { id: 'booking', icon: 'calendar', label: 'Jadwal' },
    { id: 'profile', icon: 'user', label: 'Profil' },
  ]
  const desktopClasses = previewMode === 'desktop'
    ? 'min-[768px]:sticky min-[768px]:col-start-1 min-[768px]:row-start-3 min-[768px]:flex min-[768px]:h-[calc(100vh-110px)] min-[768px]:min-h-0 min-[768px]:self-start min-[768px]:flex-col min-[768px]:items-stretch min-[768px]:justify-start min-[768px]:gap-2 min-[768px]:rounded-none min-[768px]:border-0 min-[768px]:bg-surface min-[768px]:px-[15px] min-[768px]:py-7 min-[768px]:mx-0 min-[768px]:my-0'
    : ''

  return (
    <nav aria-label="Navigasi utama" className={`z-[5] mx-4 mt-auto mb-[max(8px,env(safe-area-inset-bottom))] grid min-h-[78px] grid-cols-4 gap-0.5 rounded-[25px] border border-[#E7E7DF] bg-surface p-[5px] ${desktopClasses} max-[360px]:mx-[10px]`}>
      {items.map((item) => (
        <button
          aria-current={screen === item.id ? 'page' : undefined}
          aria-label={item.id === 'booking' ? 'Jadwal — kalender contoh' : item.label}
          className={`relative flex min-h-16 min-w-0 flex-col items-center justify-center gap-[3px] rounded-[19px] bg-transparent text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus ${screen === item.id ? 'text-sage-deep' : ''} ${previewMode === 'desktop' ? 'min-[768px]:min-h-[52px] min-[768px]:flex-row min-[768px]:justify-start min-[768px]:gap-3 min-[768px]:rounded-[13px] min-[768px]:px-[14px] min-[768px]:text-left' : ''}`}
          key={item.id}
          onClick={() => onNavigate(item.id)}
          type="button"
        >
          {screen === item.id && <motion.span aria-hidden="true" className="absolute inset-0 rounded-[inherit] bg-surface-soft" layoutId="bottom-nav-selection" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
          <Icon className="relative z-[1] h-[21px] w-[21px]" name={item.icon} variant="solid" />
          <span className={`relative z-[1] text-[10px] font-extrabold leading-[1.2] ${previewMode === 'desktop' ? 'min-[768px]:text-[13px]' : ''} max-[360px]:text-[9px]`}>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
