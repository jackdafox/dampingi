import { Icon } from '../components/icon'
import type { PreviewMode } from '../components/types'

type HomeScreenProps = {
  displayName: string
  onOpenServices: () => void
  previewMode: PreviewMode
}

export function HomeScreen({ displayName, onOpenServices, previewMode }: HomeScreenProps) {
  const desktopClasses = previewMode === 'desktop'
    ? 'min-[768px]:grid min-[768px]:grid-cols-[minmax(220px,.78fr)_minmax(360px,1.22fr)] min-[768px]:content-center min-[768px]:gap-x-[clamp(28px,5vw,70px)] min-[768px]:gap-y-8'
    : ''

  return (
    <main className={`grid flex-1 content-start gap-7 px-[22px] pt-[34px] pb-7 max-[360px]:gap-6 max-[360px]:px-[17px] ${desktopClasses} ${previewMode === 'desktop' ? 'min-[768px]:mx-auto min-[768px]:w-full min-[768px]:max-w-[1000px] min-[768px]:gap-[30px] min-[768px]:px-[clamp(32px,5vw,76px)] min-[768px]:py-12' : ''}`} id="main-content">
      <section aria-labelledby="greeting-title" className={`grid content-center gap-[9px] ${previewMode === 'desktop' ? 'min-[768px]:content-center' : ''}`}>
        <p className="mb-px w-fit rounded-full bg-surface-soft px-[10px] py-[5px] text-xs font-bold text-sage-deep"><time dateTime="2026-12-30">Rabu, 30 Desember 2026</time></p>
        <h1 className="m-0 font-heading text-[clamp(34px,8vw,42px)] leading-[1.12] tracking-[-.02em] text-ink">Halo, {displayName}</h1>
        <p className="m-0 max-w-[42ch] text-[15px] leading-[1.55] text-muted">Lihat agenda contoh dan lanjutkan dari sini.</p>
      </section>

      <section aria-labelledby="demo-guide-title" className="rounded-2xl border border-line bg-surface px-4 py-[15px]">
        <h2 id="demo-guide-title" className="m-0 font-heading text-[20px] leading-tight text-ink">Cara memakai demo</h2>
        <ol className="mt-[10px] mb-0 grid gap-[7px] pl-5 text-[13px] leading-[1.45] text-muted marker:font-extrabold marker:text-sage-deep">
          <li>Mulai dari Layanan untuk melihat contoh pilihan.</li>
          <li>Jadwal hanya menampilkan tanggal contoh; memilih tanggal tidak membuat pemesanan.</li>
          <li>Profil berisi data orang tua fiktif. Pembayaran dan konsultasi belum tersedia.</li>
        </ol>
      </section>

      <section aria-labelledby="appointment-title" className="relative overflow-hidden rounded-3xl border border-[#D1DED4] bg-surface-sage px-[22px] pt-[23px] pb-5 after:pointer-events-none after:absolute after:-top-[34px] after:-right-[27px] after:h-[118px] after:w-[118px] after:rounded-full after:border after:border-[rgb(88_118_104_/_18%)] after:content-[''] max-[360px]:px-[18px]">
        <div className="flex items-center justify-between gap-3">
          <p className="m-0 text-[13px] font-bold text-muted">Agenda berikutnya</p>
          <span className="rounded-full border border-[rgb(54_91_77_/_18%)] px-[9px] py-1 text-[11px] font-extrabold text-sage-deep">Contoh</span>
        </div>
        <h2 id="appointment-title" className="mt-[14px] mb-[7px] font-heading text-[25px] leading-[1.22] text-ink">Konsultasi orang tua</h2>
        <p className="m-0 flex items-center gap-[9px] text-sm font-bold text-muted"><span aria-hidden="true" className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-peach"><Icon className="h-[17px] w-[17px]" name="user" /></span>[Nama psikolog]</p>
        <div className="my-[18px] h-px bg-[#C8D7CC]" />
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="grid h-[58px] w-[52px] flex-none content-center justify-items-center rounded-[13px] bg-surface text-sage-deep"><strong className="text-[22px] leading-none tabular-nums">06</strong><span className="mt-[3px] text-[10px] font-extrabold tracking-[.08em]">JAN</span></div>
          <div className="grid gap-px text-sm font-extrabold"><time dateTime="2027-01-06T15:30:00+07:00">Rabu, 6 Januari 2027</time><span className="text-[13px] font-bold text-muted tabular-nums">15.30 WIB</span></div>
          <Icon className="ml-auto h-5 w-5 text-sage-deep" name="calendar" />
        </div>
      </section>

      <section aria-labelledby="home-next-step" className={`flex items-center justify-between gap-[14px] border-t border-line pt-[18px] pb-1 ${previewMode === 'desktop' ? 'min-[768px]:col-span-full' : ''}`}>
        <div><p className="m-0 text-[13px] font-bold text-muted">Ingin melihat pilihan?</p><h2 id="home-next-step" className="mt-[3px] mb-0 font-heading text-[22px] leading-[1.25] text-ink">Jelajahi layanan</h2></div>
        <button aria-label="Buka layanan contoh" className="grid h-12 w-12 flex-none place-items-center rounded-full bg-sage text-white transition duration-150 hover:translate-x-0.5 hover:bg-sage-deep focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus" onClick={onOpenServices} type="button"><Icon className="h-5 w-5" name="arrow" /></button>
      </section>
    </main>
  )
}
