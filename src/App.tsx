'use client'

import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { demoParentProfile } from './demo-data'
import { demoServices, filterDemoServices } from './service-catalog'
import { parseDemoProfile } from './profile-validation'
import {
  getFullDateLabel,
  getMonthGrid,
  getMonthLabel,
  isSampleAvailableDate,
} from './calendar-model'

type IconName = 'arrow' | 'calendar' | 'chevronLeft' | 'chevronRight' | 'device' | 'home' | 'list' | 'search' | 'user'
type PreviewMode = 'desktop' | 'mobile'
type ScreenId = 'home' | 'service' | 'booking' | 'profile'
type ParentProfile = { displayName: string; email: string }
type ProfileConnection = 'loading' | 'connected' | 'unavailable'
type PreviewProps = { avatarInitial: string; previewMode: PreviewMode; onTogglePreview: () => void }

const months = [
  { year: 2026, monthIndex: 11 },
  { year: 2027, monthIndex: 0 },
  { year: 2027, monthIndex: 1 },
]

const weekdays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

function Icon({ name, className = '', variant = 'outline' }: { name: IconName; className?: string; variant?: 'outline' | 'solid' }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    device: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  }
  const solidPaths: Partial<Record<IconName, ReactNode>> = {
    calendar: <><rect x="3" y="4" width="18" height="17" rx="3" /><rect x="7" y="2" width="2" height="5" rx="1" /><rect x="15" y="2" width="2" height="5" rx="1" /><path d="M3 9h18v2H3z" fill="var(--surface)" /><rect x="7" y="14" width="2" height="2" rx="1" fill="var(--surface)" /><rect x="11" y="14" width="2" height="2" rx="1" fill="var(--surface)" /><rect x="15" y="14" width="2" height="2" rx="1" fill="var(--surface)" /></>,
    home: <path d="M12 2.8 2 11l1.5 1.7L5 11.5v8A2.5 2.5 0 0 0 7.5 22H10v-6h4v6h2.5A2.5 2.5 0 0 0 19 19.5v-8l1.5 1.2L22 11z M10 22v-6h4v6z" fillRule="evenodd" />,
    list: <><circle cx="4.5" cy="6" r="1.5" /><circle cx="4.5" cy="12" r="1.5" /><circle cx="4.5" cy="18" r="1.5" /><rect x="9" y="4.5" width="12" height="3" rx="1.5" /><rect x="9" y="10.5" width="12" height="3" rx="1.5" /><rect x="9" y="16.5" width="12" height="3" rx="1.5" /></>,
    user: <><circle cx="12" cy="7.5" r="4.5" /><path d="M3.5 21a8.5 8.5 0 0 1 17 0v1h-17z" /></>,
  }
  const solidIcon = variant === 'solid' && solidPaths[name] !== undefined

  return (
    <svg aria-hidden="true" className={className} fill={solidIcon ? 'currentColor' : 'none'} stroke={solidIcon ? 'none' : 'currentColor'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      {solidIcon ? solidPaths[name] : paths[name]}
    </svg>
  )
}

function ViewportToggle({ mode, onToggle }: { mode: PreviewMode; onToggle: () => void }) {
  const nextMode = mode === 'desktop' ? 'mobile' : 'desktop'

  return (
    <button aria-label={`Ubah ke tampilan ${nextMode}`} aria-pressed={mode === 'mobile'} className="viewport-toggle" onClick={onToggle} type="button">
      <Icon name="device" />
      <span>{mode === 'desktop' ? 'Mobile' : 'Desktop'}</span>
    </button>
  )
}

function AppHeader({ avatarInitial, onBack, previewMode, onTogglePreview }: PreviewProps & { onBack?: () => void }) {
  return (
    <header className={`app-header${onBack ? ' has-back' : ''}`}>
      {onBack && (
        <button aria-label="Kembali ke layar sebelumnya" className="icon-button back-button" onClick={onBack} type="button">
          <Icon name="chevronLeft" />
        </button>
      )}
      <span className="wordmark">DAMPINGI</span>
      <ViewportToggle mode={previewMode} onToggle={onTogglePreview} />
      <span aria-label={`Profil contoh ${avatarInitial}`} className="avatar" role="img">{avatarInitial}</span>
    </header>
  )
}

function HomeScreen({ displayName, onOpenServices }: { displayName: string; onOpenServices: () => void }) {
  return (
    <main className="screen-content home-screen" id="main-content">
      <section aria-labelledby="greeting-title" className="home-intro">
        <p className="greeting-date"><time dateTime="2026-12-30">Rabu, 30 Desember 2026</time></p>
        <h1 id="greeting-title">Halo, {displayName}</h1>
        <p className="intro-copy">Lihat agenda contoh dan lanjutkan dari sini.</p>
      </section>

      <section aria-labelledby="appointment-title" className="appointment-panel">
        <div className="panel-heading">
          <p className="section-label">Agenda berikutnya</p>
          <span className="sample-tag">Contoh</span>
        </div>
        <h2 id="appointment-title">Konsultasi orang tua</h2>
        <p className="provider-line"><span aria-hidden="true" className="provider-avatar"><Icon name="user" /></span>[Nama psikolog]</p>
        <div className="appointment-divider" />
        <div className="appointment-date-block">
          <div aria-hidden="true" className="date-tile"><strong>06</strong><span>JAN</span></div>
          <div className="date-copy">
            <time dateTime="2027-01-06T15:30:00+07:00">Rabu, 6 Januari 2027</time>
            <span>15.30 WIB</span>
          </div>
          <Icon className="appointment-calendar-icon" name="calendar" />
        </div>
      </section>

      <section aria-labelledby="home-next-step" className="home-next-step">
        <div>
          <p className="section-label">Ingin melihat pilihan?</p>
          <h2 id="home-next-step">Jelajahi layanan</h2>
        </div>
        <button aria-label="Buka layanan contoh" className="round-action" onClick={onOpenServices} type="button">
          <Icon name="arrow" />
        </button>
      </section>
    </main>
  )
}

function ServiceScreen({ avatarInitial, onBack, previewMode, onTogglePreview }: PreviewProps & { onBack: () => void }) {
  const [query, setQuery] = useState('')
  const services = filterDemoServices(demoServices, query)

  return (
    <>
      <AppHeader avatarInitial={avatarInitial} onBack={onBack} onTogglePreview={onTogglePreview} previewMode={previewMode} />
      <main className="screen-content service-screen" id="main-content">
        <section className="screen-intro" aria-labelledby="service-title">
          <h1 id="service-title">Layanan</h1>
          <p className="intro-copy">Kategori di bawah hanya contoh. Detail dan ketersediaan menunggu konfirmasi praktik.</p>
        </section>

        <label className="service-search">
          <Icon name="search" />
          <input aria-label="Cari layanan contoh" onChange={(event) => setQuery(event.target.value)} placeholder="Cari layanan contoh" type="search" value={query} />
        </label>

        <section aria-labelledby="service-category-title" className="service-list-section">
          <div className="section-heading-row">
            <h2 id="service-category-title">Kategori layanan</h2>
            <span className="count-label">{services.length} contoh</span>
          </div>
          <div aria-live="polite" className="service-list">
            {services.map((service, index) => (
              <article className="service-row" key={service.title}>
                <span aria-hidden="true" className="service-index">0{index + 1}</span>
                <div className="service-row-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <span aria-hidden="true" className="service-row-mark" />
              </article>
            ))}
            {services.length === 0 && <p className="service-empty">Layanan contoh tidak ditemukan.</p>}
          </div>
        </section>

        <section aria-labelledby="psychologist-title" className="availability-note">
          <span aria-hidden="true" className="note-mark">i</span>
          <div>
            <h2 id="psychologist-title">Informasi psikolog</h2>
            <p>Profil dan ketersediaan layanan online belum dikonfirmasi.</p>
          </div>
        </section>
      </main>
    </>
  )
}

function CalendarScreen({ avatarInitial, onBack, previewMode, onTogglePreview }: PreviewProps & { onBack: () => void }) {
  const [monthPosition, setMonthPosition] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')
  const { year, monthIndex } = months[monthPosition]
  const days = getMonthGrid(year, monthIndex)

  function changeMonth(direction: -1 | 1) {
    setMonthPosition((position) => Math.min(months.length - 1, Math.max(0, position + direction)))
    setSelectedDate('')
  }

  return (
    <>
      <AppHeader avatarInitial={avatarInitial} onBack={onBack} onTogglePreview={onTogglePreview} previewMode={previewMode} />
      <main className="screen-content calendar-screen" id="main-content">
        <section aria-labelledby="calendar-title" className="screen-intro">
          <h1 id="calendar-title">Pilih tanggal</h1>
          <p className="intro-copy">Tanggal bertanda titik adalah data contoh, bukan ketersediaan nyata.</p>
        </section>

        <div className="booking-context">
          <span className="context-icon"><Icon name="calendar" /></span>
          <div><span>Layanan · Psikolog</span><strong>[Nama layanan] · [Nama psikolog]</strong></div>
        </div>

        <section aria-labelledby="month-title" className="calendar-panel">
          <div className="calendar-heading">
            <button aria-label="Bulan sebelumnya" className="month-button" disabled={monthPosition === 0} onClick={() => changeMonth(-1)} type="button">
              <Icon name="chevronLeft" />
            </button>
            <h2 id="month-title">{getMonthLabel(year, monthIndex)}</h2>
            <button aria-label="Bulan berikutnya" className="month-button" disabled={monthPosition === months.length - 1} onClick={() => changeMonth(1)} type="button">
              <Icon name="chevronRight" />
            </button>
          </div>
          <div aria-label={`Kalender ${getMonthLabel(year, monthIndex)}`} className="calendar-grid" role="group">
            {weekdays.map((weekday) => <span className="weekday" key={weekday}>{weekday}</span>)}
            {days.map((day) => {
              if (!day.inMonth) return <span aria-hidden="true" className="calendar-empty" key={day.isoDate} />
              const sampleAvailable = isSampleAvailableDate(day.isoDate)
              const selected = selectedDate === day.isoDate
              const label = getFullDateLabel(day.isoDate)

              return (
                <button
                  aria-label={sampleAvailable ? `${label}, contoh tanggal, bukan ketersediaan nyata` : `${label}, tidak dapat dipilih pada contoh`}
                  aria-pressed={selected}
                  className={`calendar-day${sampleAvailable ? ' has-sample' : ''}${selected ? ' is-selected' : ''}`}
                  disabled={!sampleAvailable}
                  key={day.isoDate}
                  onClick={() => setSelectedDate(day.isoDate)}
                  type="button"
                >
                  {day.day}
                </button>
              )
            })}
          </div>
          <div className="calendar-legend"><span aria-hidden="true" className="legend-dot" />Titik = tanggal contoh</div>
        </section>

        <p aria-live="polite" className={`calendar-status${selectedDate ? ' has-selection' : ''}`}>
          {selectedDate ? `Contoh tanggal dipilih: ${getFullDateLabel(selectedDate)}. Pilihan waktu belum tersedia.` : 'Pilihan waktu dan pemesanan belum tersedia pada prototipe ini.'}
        </p>
        <button className="primary-action" disabled type="button">Pilih waktu</button>
      </main>
    </>
  )
}

function ProfileScreen({
  avatarInitial,
  onBack,
  onSave,
  onTogglePreview,
  previewMode,
  profileConnection,
  profile,
}: PreviewProps & {
  onBack: () => void
  onSave: (profile: ParentProfile) => Promise<ParentProfile>
  profile: ParentProfile
  profileConnection: ProfileConnection
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [draft, setDraft] = useState(profile)
  const [status, setStatus] = useState('')

  function startEditing() {
    setDraft(profile)
    setStatus('')
    setIsEditing(true)
  }

  function cancelEditing() {
    setDraft(profile)
    setStatus('')
    setIsEditing(false)
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextProfile = { displayName: draft.displayName.trim(), email: draft.email.trim() }

    if (!parseDemoProfile(nextProfile)) {
      setStatus('Gunakan nama dan email fiktif yang berakhiran @example.test.')
      return
    }

    setIsSaving(true)
    setStatus('Menyimpan ke Supabase…')
    try {
      const savedProfile = await onSave(nextProfile)
      setDraft(savedProfile)
      setStatus('Perubahan tersimpan di Supabase.')
      setIsEditing(false)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Gagal menyimpan ke Supabase. Coba lagi.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <AppHeader avatarInitial={avatarInitial} onBack={onBack} onTogglePreview={onTogglePreview} previewMode={previewMode} />
      <main className="screen-content profile-screen" id="main-content">
        <section aria-labelledby="profile-title" className="screen-intro">
          <h1 id="profile-title">Profil</h1>
          <p className="intro-copy">Data fiktif untuk meninjau tampilan profil.</p>
        </section>

        <section aria-label="Ringkasan profil contoh" className="profile-overview">
          <span aria-hidden="true" className="profile-avatar">{avatarInitial}</span>
          <div className="profile-overview-copy"><p className="profile-name">{profile.displayName}</p><span className="profile-example-label">Akun contoh bersama</span></div>
          <span className="profile-status-mark" aria-hidden="true"><Icon name="user" /></span>
        </section>

        {isEditing ? (
          <form className="profile-form" onSubmit={saveProfile}>
            <div className="profile-field">
              <label htmlFor="profile-name">Nama</label>
              <input autoComplete="off" id="profile-name" maxLength={80} onChange={(event) => setDraft((current) => ({ ...current, displayName: event.target.value }))} required value={draft.displayName} />
            </div>
            <div className="profile-field">
              <label htmlFor="profile-email">Email</label>
              <input autoComplete="off" id="profile-email" maxLength={254} onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))} pattern="[^\s@]+@example[.]test" required title="Gunakan email fiktif yang berakhiran @example.test." type="email" value={draft.email} />
            </div>
            <div className="profile-actions">
              <button className="profile-secondary" disabled={isSaving} onClick={cancelEditing} type="button">Batal</button>
              <button className="primary-action" disabled={isSaving} type="submit">{isSaving ? 'Menyimpan…' : 'Simpan'}</button>
            </div>
          </form>
        ) : (
          <>
            <dl className="profile-details">
              <div className="profile-detail"><dt>Nama</dt><dd>{profile.displayName}</dd></div>
              <div className="profile-detail"><dt>Email</dt><dd>{profile.email}</dd></div>
            </dl>
            <button className="primary-action profile-edit-action" disabled={profileConnection !== 'connected'} onClick={startEditing} type="button">Ubah profil</button>
          </>
        )}

        <p className="profile-note">Profil contoh bersama. Gunakan data fiktif; hanya email @example.test diterima.</p>
        <p aria-live="polite" className={`profile-status${profileConnection === 'unavailable' ? ' is-error' : ''}`} role="status">
          {status || (profileConnection === 'loading' ? 'Memuat profil demo dari Supabase…' : profileConnection === 'unavailable' ? 'Supabase tidak tersedia. Profil belum dapat dimuat.' : '')}
        </p>
      </main>
    </>
  )
}

function BottomNavigation({ screen, onNavigate }: { screen: ScreenId; onNavigate: (screen: ScreenId) => void }) {
  const items: { id: ScreenId; icon: IconName; label: string }[] = [
    { id: 'home', icon: 'home', label: 'Beranda' },
    { id: 'service', icon: 'list', label: 'Layanan' },
    { id: 'booking', icon: 'calendar', label: 'Jadwal' },
    { id: 'profile', icon: 'user', label: 'Profil' },
  ]

  return (
    <nav aria-label="Navigasi utama" className="bottom-nav">
      {items.map((item) => (
        <button aria-current={screen === item.id ? 'page' : undefined} aria-label={item.id === 'booking' ? 'Jadwal — kalender contoh' : item.label} className={`nav-item${screen === item.id ? ' is-active' : ''}`} key={item.id} onClick={() => onNavigate(item.id)} type="button">
          {screen === item.id && <motion.span aria-hidden="true" className="nav-selection-indicator" layoutId="bottom-nav-selection" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
          <Icon name={item.icon} variant="solid" />
          <span className="nav-item-label">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('home')
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop')
  const [profile, setProfile] = useState<ParentProfile>(() => ({
    displayName: demoParentProfile.displayName.replace(' (contoh fiktif)', ''),
    email: demoParentProfile.email,
  }))
  const [profileConnection, setProfileConnection] = useState<ProfileConnection>('loading')
  const avatarInitial = profile.displayName.trim().charAt(0).toUpperCase() || 'A'

  useEffect(() => {
    const controller = new AbortController()

    async function loadProfile() {
      try {
        const response = await fetch('/api/profile', { cache: 'no-store', signal: controller.signal })
        const payload: unknown = await response.json()
        if (!response.ok || typeof payload !== 'object' || payload === null) throw new Error('Profile request failed')
        const loadedProfile = parseDemoProfile((payload as { profile?: unknown }).profile)
        if (!loadedProfile) throw new Error('Profile response invalid')
        setProfile(loadedProfile)
        setProfileConnection('connected')
      } catch {
        if (!controller.signal.aborted) setProfileConnection('unavailable')
      }
    }

    void loadProfile()
    return () => controller.abort()
  }, [])

  function navigate(nextScreen: ScreenId) {
    setScreen(nextScreen)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  async function saveProfile(nextProfile: ParentProfile): Promise<ParentProfile> {
    const validatedProfile = parseDemoProfile(nextProfile)
    if (!validatedProfile) throw new Error('Gunakan nama dan email fiktif berakhiran @example.test.')

    let response: Response
    try {
      response = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validatedProfile),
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
    setProfile(savedProfile)
    setProfileConnection('connected')
    return savedProfile
  }

  function togglePreview() {
    setPreviewMode((mode) => mode === 'desktop' ? 'mobile' : 'desktop')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell" data-preview-mode={previewMode} data-screen={screen}>
        <a className="skip-link" href="#main-content">Lewati ke konten</a>
        <aside aria-label="Informasi contoh" className="demo-banner"><span>Ruang demo</span><span>Contoh fiktif · bukan jadwal tersedia</span></aside>
        {screen === 'home' ? (
          <AppHeader avatarInitial={avatarInitial} onTogglePreview={togglePreview} previewMode={previewMode} />
        ) : null}
        <motion.div animate={{ opacity: 1, y: 0 }} className="screen-transition" initial={{ opacity: 0, y: 4 }} key={screen} transition={{ duration: 0.16, ease: 'easeOut' }}>
          {screen === 'home' && <HomeScreen displayName={profile.displayName} onOpenServices={() => navigate('service')} />}
          {screen === 'service' && <ServiceScreen avatarInitial={avatarInitial} onBack={() => navigate('home')} onTogglePreview={togglePreview} previewMode={previewMode} />}
          {screen === 'booking' && <CalendarScreen avatarInitial={avatarInitial} onBack={() => navigate('service')} onTogglePreview={togglePreview} previewMode={previewMode} />}
          {screen === 'profile' && <ProfileScreen avatarInitial={avatarInitial} onBack={() => navigate('home')} onSave={saveProfile} onTogglePreview={togglePreview} previewMode={previewMode} profile={profile} profileConnection={profileConnection} />}
        </motion.div>
        <BottomNavigation onNavigate={navigate} screen={screen} />
      </div>
    </MotionConfig>
  )
}
