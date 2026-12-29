import { useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import {
  getFullDateLabel,
  getMonthGrid,
  getMonthLabel,
  isSampleAvailableDate,
} from './calendar-model.mjs'

const months = [
  { year: 2026, monthIndex: 11 },
  { year: 2027, monthIndex: 0 },
  { year: 2027, monthIndex: 1 },
]

const weekdays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

function Icon({ name, className = '' }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  )
}

function ScreenHeader({ onBack }) {
  return (
    <header className="app-header">
      <button className="icon-button back-button" onClick={onBack} type="button" aria-label="Kembali ke layar sebelumnya">
        <Icon name="chevronLeft" />
      </button>
      <span className="wordmark">DAMPINGI</span>
      <span aria-label="Profil contoh Alya" className="avatar" role="img">A</span>
    </header>
  )
}

function HomeScreen({ onOpenServices }) {
  return (
    <main className="screen-content" id="main-content">
      <section aria-labelledby="greeting-title" className="greeting">
        <p className="eyebrow"><time dateTime="2026-12-30">RABU, 30 DESEMBER 2026</time></p>
        <h1 id="greeting-title">Halo, Alya</h1>
      </section>

      <section aria-labelledby="appointment-title" className="appointment-card">
        <p className="section-label">Sesi berikutnya</p>
        <h2 id="appointment-title">Konsultasi orang tua</h2>
        <p className="provider"><span aria-hidden="true" className="provider-avatar"><Icon name="user" /></span>[Nama psikolog]</p>
        <div className="appointment-time">
          <Icon name="calendar" />
          <time dateTime="2027-01-06T15:30:00+07:00">Rabu, 6 Januari 2027 · 15.30 WIB</time>
        </div>
      </section>

      <button className="primary-action" onClick={onOpenServices} type="button">
        Jadwalkan konsultasi
        <Icon name="arrow" />
      </button>
    </main>
  )
}

function ServiceScreen({ onBack }) {
  return (
    <>
      <ScreenHeader onBack={onBack} />
      <main className="screen-content" id="main-content">
        <h1>Nama layanan</h1>
        <aside aria-label="Status kelayakan online" className="eligibility-note" role="note">
          <span aria-hidden="true" className="info-mark">i</span>
          <p><strong>Booking online belum dikonfirmasi</strong></p>
        </aside>
        <section aria-labelledby="service-details-title" className="content-section">
          <h2 id="service-details-title">Informasi layanan</h2>
          <p>Detail menunggu konfirmasi praktik.</p>
        </section>
        <section aria-labelledby="psychologist-title" className="content-section psychologist-section">
          <h2 id="psychologist-title">Psikolog</h2>
          <div className="provider provider-large">
            <span aria-hidden="true" className="provider-avatar"><Icon name="user" /></span>
            <strong>[Nama psikolog]</strong>
          </div>
        </section>
        <div>
          <button className="primary-action" disabled type="button">Lihat psikolog</button>
          <p className="action-note">Aktif setelah layanan dan profil psikolog dikonfirmasi.</p>
        </div>
      </main>
    </>
  )
}

function CalendarScreen({ onBack, notice, setNotice }) {
  const [monthPosition, setMonthPosition] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')
  const { year, monthIndex } = months[monthPosition]
  const days = getMonthGrid(year, monthIndex)
  const sampleDates = days.filter((day) => day.inMonth && isSampleAvailableDate(day.isoDate))

  function changeMonth(direction) {
    setMonthPosition((position) => Math.min(months.length - 1, Math.max(0, position + direction)))
    setSelectedDate('')
    setNotice('')
  }

  return (
    <>
      <ScreenHeader onBack={onBack} />
      <main className="screen-content calendar-content" id="main-content">
        <h1>Pilih tanggal</h1>
        <p className="booking-context"><strong>[Nama layanan] · [Nama psikolog]</strong></p>
        <section aria-labelledby="month-title" className="calendar-card">
          <div className="calendar-heading">
            <button
              aria-label="Bulan sebelumnya"
              className="month-button"
              disabled={monthPosition === 0}
              onClick={() => changeMonth(-1)}
              type="button"
            >
              <Icon name="chevronLeft" />
            </button>
            <h2 id="month-title">{getMonthLabel(year, monthIndex)}</h2>
            <button
              aria-label="Bulan berikutnya"
              className="month-button"
              disabled={monthPosition === months.length - 1}
              onClick={() => changeMonth(1)}
              type="button"
            >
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
                  onClick={() => { setSelectedDate(day.isoDate); setNotice('') }}
                  type="button"
                >
                  {day.day}
                </button>
              )
            })}
          </div>
          <p className="calendar-legend"><span aria-hidden="true" className="legend-dot" />Tanda titik menandai contoh tanggal.</p>
          {sampleDates.length === 0 && <p className="empty-month">Tidak ada tanggal contoh pada bulan ini.</p>}
        </section>

        {selectedDate && <p aria-live="polite" className="selected-date">Contoh tanggal dipilih: {getFullDateLabel(selectedDate)}.</p>}
        <div>
          <button
            className="primary-action"
            disabled={!selectedDate}
            onClick={() => setNotice('Tanggal contoh dipilih. Tidak ada pemesanan atau penahanan jadwal.')}
            type="button"
          >
            Pilih waktu
          </button>
          {notice && <p aria-live="polite" className="action-note" role="status">{notice}</p>}
        </div>
      </main>
    </>
  )
}

function BottomNavigation({ screen, onNavigate }) {
  const items = [
    { id: 'home', icon: 'home', label: 'Beranda' },
    { id: 'service', icon: 'list', label: 'Layanan' },
    { id: 'booking', icon: 'calendar', label: 'Jadwal' },
    { id: 'profile', icon: 'user', label: 'Profil', disabled: true },
  ]

  return (
    <nav aria-label="Navigasi utama" className="bottom-nav">
      {items.map((item) => (
        <button
          aria-current={screen === item.id ? 'page' : undefined}
          aria-label={item.id === 'booking' ? 'Jadwal — kalender contoh' : undefined}
          className={`nav-item${screen === item.id ? ' is-active' : ''}`}
          disabled={item.disabled}
          key={item.id}
          onClick={() => onNavigate(item.id)}
          type="button"
        >
          <Icon name={item.icon} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const [notice, setNotice] = useState('')

  function navigate(nextScreen) {
    if (nextScreen === 'profile') return
    setScreen(nextScreen)
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell bg-canvas font-sans text-ink">
        <a className="skip-link" href="#main-content">Lewati ke konten</a>
        <aside className="demo-banner" role="note">Contoh fiktif · bukan jadwal tersedia</aside>
        {screen === 'home' && <header className="app-header home-header"><span className="wordmark">DAMPINGI</span><span aria-label="Profil contoh Alya" className="avatar" role="img">A</span></header>}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="screen-transition min-h-0 flex-1"
          initial={{ opacity: 0, y: 4 }}
          key={screen}
          transition={{ duration: 0.16, ease: 'easeOut' }}
        >
          {screen === 'home' && <HomeScreen onOpenServices={() => navigate('service')} />}
          {screen === 'service' && <ServiceScreen onBack={() => navigate('home')} />}
          {screen === 'booking' && <CalendarScreen onBack={() => navigate('service')} notice={notice} setNotice={setNotice} />}
        </motion.div>
        <BottomNavigation onNavigate={navigate} screen={screen} />
      </div>
    </MotionConfig>
  )
}
