export type IconName = 'arrow' | 'calendar' | 'chevronLeft' | 'chevronRight' | 'device' | 'home' | 'list' | 'search' | 'user'
export type PreviewMode = 'desktop' | 'mobile'
export type ScreenId = 'home' | 'service' | 'booking' | 'profile'

export type PreviewProps = {
  avatarInitial: string
  previewMode: PreviewMode
  onTogglePreview: () => void
}
