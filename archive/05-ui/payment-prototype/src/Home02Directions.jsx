import { MotionConfig, motion } from 'motion/react'

const directions = [
  {
    id: 'warm',
    letter: 'A',
    title: 'Hangat dan menenangkan',
    thesis: 'Ruang pulang yang lembut, tetap terasa dewasa dan jelas.',
    palette: [['Latar', '#F7F6F0'], ['Sage', '#587668'], ['Peach', '#E9B59A'], ['Teks', '#27342E']],
    type: 'Sans humanis; judul medium, isi lapang.',
    moodboard: 'Kertas terang, catatan pinggir halus, satu gestur botani.',
    icons: 'Ikon garis bulat, satu ketebalan.',
    illustration: 'Satu ilustrasi garis kecil sebagai sapaan; bukan karakter anak.',
    components: 'Ringkasan sesi lembut, tombol sage, navigasi bawah tenang.',
    tradeoff: 'Paling menguatkan rasa didampingi; perlu jaga kontras dan agar tidak terlalu dekoratif.',
    signature: 'Sapaan dan sesi terasa seperti satu ruang yang menyambut.',
  },
  {
    id: 'clear',
    letter: 'B',
    title: 'Modern dan profesional',
    thesis: 'Jadwal dan tindakan berikutnya terbaca cepat, tanpa menghilangkan kehangatan.',
    palette: [['Latar', '#F5F7F7'], ['Teal', '#315E59'], ['Biru', '#DCE8E7'], ['Teks', '#1E2928']],
    type: 'Sans netral; angka jadwal tabular, hierarki tegas.',
    moodboard: 'Papan jadwal yang rapi, tinta gelap, petunjuk waktu yang presisi.',
    icons: 'Ikon garis sederhana, bentuk konsisten.',
    illustration: 'Tanpa ilustrasi; ruang dan informasi jadi fokus.',
    components: 'Agenda sesi ringkas, pemisah halus, aksi utama jelas.',
    tradeoff: 'Paling mudah dipindai dan kredibel; berisiko terasa generik bila aksen teal terlalu tipis.',
    signature: 'Tanggal dan waktu jadi jangkar visual utama.',
  },
  {
    id: 'playful',
    letter: 'C',
    title: 'Ceria untuk keluarga',
    thesis: 'Detail ekspresif membuat kembali ke aplikasi terasa akrab, tanpa menjadikannya aplikasi anak.',
    palette: [['Latar', '#F8F5F1'], ['Teal', '#28665E'], ['Coral', '#D9775F'], ['Teks', '#2B312D']],
    type: 'Sans ramah; judul lebih ekspresif, isi tetap dewasa.',
    moodboard: 'Catatan keluarga dengan coretan penunjuk, bidang warna kecil, tanpa maskot.',
    icons: 'Ikon garis lembut dengan ukuran seragam.',
    illustration: 'Coretan abstrak kecil sebagai penanda, bukan maskot atau klaim perkembangan.',
    components: 'Ringkasan sesi beraksen coral, pintasan jelas, laporan tetap tenang.',
    tradeoff: 'Paling khas dan mudah diingat; perlu membatasi ornamen agar tak terasa kekanak-kanakan.',
    signature: 'Satu coretan penanda menghubungkan sesi dengan langkah berikutnya.',
  },
]

function Icon({ name, className = 'size-5' }) {
  const paths = {
    home: <><path d="m3 9 9-7 9 7" /><path d="M5 8v12h14V8M9 20v-7h6v7" /></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    leaf: <><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 8-8 8-16Z" /><path d="M4 21c2-5 6-9 12-12" /></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name]}</svg>
}

function BottomNavigation() {
  const links = [
    ['home', 'Beranda', true],
    ['list', 'Layanan', false],
    ['calendar', 'Jadwal', false],
    ['user', 'Profil', false],
  ]
  return (
    <div className="home-bottom-nav">
      {links.map(([icon, label, active]) => (
        <div className={`home-nav-item${active ? ' is-active' : ''}`} key={label} aria-current={active ? 'page' : undefined}>
          <Icon name={icon} className="size-5" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

function HomeScreen({ direction }) {
  return (
    <div className={`home-screen home-screen--${direction.id}`} lang="id" role="group" aria-label={`Layar HOME-02 — Arah ${direction.letter}: ${direction.title}`}>
      <div className="home-demo-note">Contoh fiktif · bukan jadwal tersedia</div>
      <header className="home-app-header">
        <span className="home-wordmark">DAMPINGI</span>
        <span aria-hidden="true" className="home-avatar">A</span>
      </header>

      <div className="home-content">
        <div className="home-greeting">
          <div>
            <p className="home-eyebrow">RABU, 30 DESEMBER</p>
            <h2>Halo, Alya</h2>
            <p>Senang bertemu lagi.</p>
          </div>
          {direction.id === 'warm' && <span className="home-welcome-art"><Icon name="leaf" className="size-8" /></span>}
          {direction.id === 'playful' && <span className="home-doodle" aria-hidden="true"><Icon name="arrow" className="size-5" /></span>}
        </div>

        <div className="home-appointment">
          <div className="home-appointment-top">
            <span className="home-eyebrow">SESI BERIKUTNYA</span>
            <span className="home-demo-pill">DEMO</span>
          </div>
          <h3 id={`next-session-${direction.id}`}>Konsultasi orang tua</h3>
          <p className="home-psychologist">Bersama [nama psikolog]</p>
          <div className="home-session-time">
            <Icon name="calendar" className="size-4" />
            <span>Rabu, 6 Jan 2027 · 15.30 WIB</span>
          </div>
          <div className="home-session-link">Lihat detail sesi <Icon name="arrow" className="size-4" /></div>
        </div>

        <div className="home-primary-action">Jadwalkan konsultasi <Icon name="arrow" className="size-4" /></div>

        <div className="home-shortcuts">
          <div className="home-section-heading">
            <h3 id={`shortcuts-${direction.id}`}>Langkah berikutnya</h3>
            <span>Untuk Anda</span>
          </div>
          <div className="home-shortcut-row">
            <div><span className="home-shortcut-icon"><Icon name="list" /></span><span>Lihat layanan</span><Icon name="arrow" className="size-4" /></div>
            <div><span className="home-shortcut-icon"><Icon name="calendar" /></span><span>Buka jadwal</span><Icon name="arrow" className="size-4" /></div>
          </div>
        </div>

        <div className="home-report">
          <div>
            <h3 id={`report-${direction.id}`}>Laporan</h3>
            <p>Laporan yang tersedia akan muncul di sini.</p>
          </div>
          <Icon name="arrow" className="size-4" />
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}

function DirectionCard({ direction }) {
  return (
    <article className="home-direction-card rounded-2xl border border-border bg-surface shadow-sm">
      <div className="p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">Arah {direction.letter}</p>
          <span className="text-xs text-secondary">HOME-02</span>
        </div>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{direction.title}</h2>
        <p className="mt-2 min-h-12 text-sm leading-6 text-secondary">{direction.thesis}</p>
      </div>

      <div className="home-preview-wrap">
        <HomeScreen direction={direction} />
      </div>

      <dl className="grid gap-3 p-5 text-sm sm:p-6">
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Palet</dt><dd className="flex flex-wrap gap-2">{direction.palette.map(([name, color]) => <span className="home-swatch" key={name} title={`${name}: ${color}`} style={{ '--swatch': color }}>{name}</span>)}</dd></div>
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Moodboard</dt><dd className="text-secondary">{direction.moodboard}</dd></div>
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Tipografi</dt><dd className="text-secondary">{direction.type}</dd></div>
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Ikon</dt><dd className="text-secondary">{direction.icons}</dd></div>
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Ilustrasi</dt><dd className="text-secondary">{direction.illustration}</dd></div>
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Komponen</dt><dd className="text-secondary">{direction.components}</dd></div>
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Trade-off</dt><dd className="text-secondary">{direction.tradeoff}</dd></div>
        <div className="flex gap-3"><dt className="w-24 shrink-0 font-medium text-foreground">Ciri khas</dt><dd className="text-secondary">{direction.signature}</dd></div>
      </dl>
    </article>
  )
}

export default function Home02Directions() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-foreground">
        <header className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-5 sm:px-8">
          <a href="/" className="text-sm font-bold tracking-[0.12em] text-foreground no-underline">DAMPINGI</a>
          <a href="/" className="text-sm text-secondary underline underline-offset-4">Kembali ke pembayaran</a>
        </header>
        <motion.main className="mx-auto max-w-[1500px] px-5 pb-12 sm:px-8" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
          <div className="mb-7 max-w-3xl">
            <p className="mb-2 text-sm font-medium text-secondary">PHASE 4 · REVIEW ARAH VISUAL</p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Pilih arah visual beranda</h1>
            <p className="mt-3 text-base leading-7 text-secondary">Tiga pendekatan. Konten dan fungsi sama; yang berbeda adalah rasa, hierarki visual, dan cara informasi jadwal tampil.</p>
            <p className="mt-3 text-sm leading-6 text-secondary">Jadwal dan identitas psikolog di dalam layar adalah contoh fiktif untuk membandingkan desain, bukan layanan atau ketersediaan nyata.</p>
          </div>
          <div className="home-direction-grid grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
            {directions.map((direction, index) => <motion.div key={direction.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05, duration: 0.2, ease: 'easeOut' }}><DirectionCard direction={direction} /></motion.div>)}
          </div>
          <div className="mt-8 border-t border-border pt-5 text-sm leading-6 text-secondary">
            <p><strong className="font-semibold text-foreground">Trade-off utama:</strong> A mengutamakan kehangatan; B kecepatan memindai jadwal; C karakter yang akrab. Ketiganya tetap berorientasi pada orang tua.</p>
            <p className="mt-2">Pilih A, B, atau C; atau sebutkan bagian yang ingin digabung. Phase 5 belum dimulai.</p>
          </div>
        </motion.main>
      </div>
    </MotionConfig>
  )
}
