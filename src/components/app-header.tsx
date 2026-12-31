import { Icon } from './icon'
import type { PreviewProps } from './types'

type AppHeaderProps = PreviewProps & { onBack?: () => void }

function ViewportToggle({ mode, onToggle }: { mode: PreviewProps['previewMode']; onToggle: () => void }) {
  const nextMode = mode === 'desktop' ? 'mobile' : 'desktop'

  return (
    <button
      aria-label={`Ubah ke tampilan ${nextMode}`}
      aria-pressed={mode === 'mobile'}
      className="inline-flex min-h-[42px] items-center justify-center gap-[7px] rounded-full border border-line bg-surface px-3 text-xs font-extrabold text-ink hover:bg-surface-soft focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus max-[767px]:hidden"
      onClick={onToggle}
      type="button"
    >
      <Icon className="h-[17px] w-[17px] text-sage-deep" name="device" />
      <span>{mode === 'desktop' ? 'Mobile' : 'Desktop'}</span>
    </button>
  )
}

export function AppHeader({ avatarInitial, onBack, previewMode, onTogglePreview }: AppHeaderProps) {
  const desktopClasses = previewMode === 'desktop' ? 'min-[768px]:min-h-[76px] min-[768px]:px-[34px]' : ''

  return (
    <header className={`flex min-h-[70px] items-center gap-3 border-b border-line bg-surface px-[22px] max-[360px]:px-[17px] ${desktopClasses}`}>
      {onBack && (
        <button
          aria-label="Kembali ke layar sebelumnya"
          className="-ml-[10px] grid h-11 w-11 flex-none place-items-center rounded-full bg-transparent hover:bg-surface-soft focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus"
          onClick={onBack}
          type="button"
        >
          <Icon className="h-[21px] w-[21px]" name="chevronLeft" />
        </button>
      )}
      <span className="mr-auto text-sm font-extrabold tracking-[.14em] text-ink">DAMPINGI</span>
      <ViewportToggle mode={previewMode} onToggle={onTogglePreview} />
      <span aria-label={`Profil contoh ${avatarInitial}`} className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-peach text-sm font-extrabold text-ink" role="img">{avatarInitial}</span>
    </header>
  )
}
