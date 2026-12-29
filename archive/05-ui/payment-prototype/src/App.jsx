import { useState } from 'react'
import { RadioGroup } from 'radix-ui'
import { MotionConfig, motion } from 'motion/react'

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path d="M15.8 12.1A6.8 6.8 0 0 1 7.9 4.2a6.8 6.8 0 1 0 7.9 7.9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 1.8v1.5m0 13.4v1.5M1.8 10h1.5m13.4 0h1.5m-14-5.8 1.1 1.1m9.4 9.4 1.1 1.1m0-11.6-1.1 1.1m-9.4 9.4-1.1 1.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function BackIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path d="M12.5 4.5 7 10l5.5 5.5M7.5 10h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'light' ? 'gelap' : 'terang'

  return (
    <button
      type="button"
      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
      aria-label={`Aktifkan tema ${nextTheme}`}
      aria-pressed={theme === 'dark'}
      onClick={onToggle}
    >
      {theme === 'light' ? <MoonIcon /> : <SunIcon />}
      <span>{theme === 'light' ? 'Mode gelap' : 'Mode terang'}</span>
    </button>
  )
}

function BookingProgress() {
  return (
    <ol className="grid grid-cols-2 border-b border-border pb-5" aria-label="Tahapan booking">
      <li className="flex items-center gap-3 text-sm font-semibold text-foreground" aria-current="step">
        <span className="grid size-8 place-items-center rounded-full border border-foreground bg-foreground text-xs text-surface">1</span>
        <span>Pembayaran</span>
      </li>
      <li className="flex items-center gap-3 text-sm text-secondary">
        <span className="grid size-8 place-items-center rounded-full border border-border bg-muted-surface text-xs">2</span>
        <span>Detail anak</span>
      </li>
    </ol>
  )
}

function AppointmentSummary() {
  return (
    <section aria-labelledby="booking-title" className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="booking-title" className="text-base font-semibold tracking-tight text-foreground">Ringkasan sesi</h2>
          <p className="mt-1 text-sm text-secondary">Pastikan jadwal sudah benar.</p>
        </div>
        <span className="rounded-full bg-muted-surface px-3 py-1 text-xs font-medium text-secondary">Jadwal dipilih</span>
      </div>

      <dl className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-secondary">Psikolog</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">[Nama psikolog]</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-secondary">Layanan</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">[Layanan — jika dikonfirmasi]</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-secondary">Tanggal dan waktu</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">[Tanggal] · [Waktu] [Zona waktu]</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-secondary">Durasi</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">[Durasi — jika dikonfirmasi]</dd>
        </div>
      </dl>
    </section>
  )
}

function PaymentMethodPlaceholder() {
  return (
    <section aria-labelledby="method-title" className="mt-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="method-title" className="text-base font-semibold tracking-tight text-foreground">Metode pembayaran</h2>
          <p id="method-help" className="mt-1 text-sm text-secondary">Pilihan muncul setelah praktik mengonfirmasi metode yang tersedia.</p>
        </div>
      </div>

      <RadioGroup.Root aria-labelledby="method-title" aria-describedby="method-help" className="mt-4" disabled>
        <div className="flex items-start gap-3 rounded-xl border border-dashed border-border bg-muted-surface/50 p-4">
          <RadioGroup.Item
            id="method-placeholder"
            value="unconfirmed"
            className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-border bg-surface text-accent outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-[state=checked]:border-accent data-[disabled]:cursor-not-allowed"
          >
            <RadioGroup.Indicator className="size-2 rounded-full bg-accent" />
          </RadioGroup.Item>
          <label htmlFor="method-placeholder" className="cursor-not-allowed">
            <span className="block text-sm font-medium text-foreground">[Metode yang disetujui praktik]</span>
            <span className="mt-1 block text-sm text-secondary">Belum tersedia untuk dipilih di prototipe ini.</span>
          </label>
        </div>
      </RadioGroup.Root>
    </section>
  )
}

function PolicyDisclosure() {
  return (
    <details className="group mt-7 border-t border-border pt-5">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md text-sm font-medium text-foreground outline-none transition-colors hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
        <span>Bantuan dan kebijakan</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4 shrink-0 transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none">
          <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <p className="max-w-prose pb-1 pt-3 text-sm leading-6 text-secondary">
        Informasi bantuan, pembatalan, dan pengembalian dana akan ditampilkan setelah praktik menyetujui isinya.
      </p>
    </details>
  )
}

function App() {
  const [theme, setTheme] = useState('light')

  return (
    <MotionConfig reducedMotion="user">
      <div data-theme={theme} className="min-h-screen bg-canvas text-foreground transition-colors duration-200 motion-reduce:transition-none">
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5 sm:px-8 sm:py-7">
          <a href="#pembayaran" className="text-sm font-bold tracking-[0.12em] text-foreground no-underline">DAMPINGI</a>
          <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
        </header>

        <motion.main
          id="pembayaran"
          className="mx-auto w-full max-w-3xl px-5 pb-14 pt-3 sm:px-8 sm:pb-20 sm:pt-6"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <button type="button" disabled className="mb-8 inline-flex min-h-10 items-center gap-2 rounded-md text-sm text-secondary opacity-80">
            <BackIcon />
            <span>Kembali ke ringkasan booking</span>
          </button>

          <BookingProgress />

          <div className="mb-7 mt-8 sm:mb-9">
            <p className="mb-2 text-sm font-medium text-secondary">Booking konsultasi</p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Pembayaran</h1>
            <p className="mt-3 max-w-prose text-base leading-7 text-secondary">Periksa jadwal dan total sebelum melanjutkan.</p>
          </div>

          <AppointmentSummary />

          <section aria-label="Total pembayaran" className="flex items-end justify-between gap-4 border-b border-border py-6">
            <div>
              <p className="text-sm font-medium text-secondary">Total pembayaran</p>
              <p className="mt-1 text-xs text-secondary">Rincian biaya mengikuti informasi dari praktik.</p>
            </div>
            <p className="text-right text-xl font-semibold tracking-tight text-foreground sm:text-2xl">[Mata uang] [nominal]</p>
          </section>

          <PaymentMethodPlaceholder />

          <button
            type="button"
            disabled
            className="mt-8 flex min-h-14 w-full items-center justify-center rounded-xl bg-accent px-5 py-3 text-base font-semibold text-accent-foreground opacity-50"
          >
            Bayar [total]
          </button>
          <p className="mt-3 text-center text-sm text-secondary">Tombol aktif setelah metode pembayaran tersedia dan dipilih.</p>

          <div role="note" className="mt-5 rounded-xl bg-muted-surface px-4 py-3 text-center text-sm text-secondary">
            Ini prototipe. Tidak ada pembayaran sungguhan yang diproses.
          </div>

          <p className="mt-6 text-sm leading-6 text-secondary">
            Setelah pembayaran berhasil, Anda melanjutkan dengan mengisi detail anak.
          </p>

          <PolicyDisclosure />
        </motion.main>
      </div>
    </MotionConfig>
  )
}

export default App
