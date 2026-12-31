'use client'

import { useState } from 'react'
import { AppHeader } from '../components/app-header'
import { Icon } from '../components/icon'
import type { PreviewProps } from '../components/types'
import { demoServices, filterDemoServices } from '../service-catalog'

export function ServiceScreen({ avatarInitial, onBack, onTogglePreview, previewMode }: PreviewProps & { onBack: () => void }) {
  const [query, setQuery] = useState('')
  const services = filterDemoServices(demoServices, query)

  return (
    <>
      <AppHeader avatarInitial={avatarInitial} onBack={onBack} onTogglePreview={onTogglePreview} previewMode={previewMode} />
      <main className={`grid flex-1 content-start gap-[25px] px-[22px] py-[30px] pb-7 max-[360px]:gap-[21px] max-[360px]:px-[17px] ${previewMode === 'desktop' ? 'min-[768px]:mx-auto min-[768px]:w-full min-[768px]:max-w-[1000px] min-[768px]:gap-[30px] min-[768px]:px-[clamp(32px,5vw,76px)] min-[768px]:py-12' : ''}`} id="main-content">
        <section aria-labelledby="service-title" className="grid gap-2">
          <h1 id="service-title" className="m-0 font-heading text-[clamp(34px,8vw,42px)] leading-[1.12] tracking-[-.02em] text-ink">Layanan</h1>
          <p className="m-0 max-w-[42ch] text-[15px] leading-[1.55] text-muted">Kategori di bawah hanya contoh. Detail dan ketersediaan menunggu konfirmasi praktik.</p>
        </section>

        <label className="flex min-h-[54px] items-center gap-[11px] rounded-2xl border border-line bg-surface px-4 text-muted focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-focus">
          <Icon className="h-[19px] w-[19px] flex-none" name="search" />
          <input aria-label="Cari layanan contoh" className="min-h-[50px] w-full min-w-0 border-0 bg-transparent p-0 text-ink outline-none placeholder:text-muted" onChange={(event) => setQuery(event.target.value)} placeholder="Cari layanan contoh" type="search" value={query} />
        </label>

        <section aria-labelledby="service-category-title">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="service-category-title" className="m-0 font-heading text-[21px] leading-[1.3] text-ink">Kategori layanan</h2>
            <span aria-atomic="true" aria-live="polite" className="text-xs font-bold text-muted">{services.length} contoh</span>
          </div>
          <div className="mt-2 grid">
            {services.map((service, index) => (
              <details className="group min-w-0 border-t border-line last:border-b" key={service.title}>
                <summary className="grid min-h-[88px] cursor-pointer list-none grid-cols-[38px_minmax(0,1fr)_38px] items-center gap-[13px] rounded-lg py-[14px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-focus max-[360px]:grid-cols-[30px_minmax(0,1fr)_32px] max-[360px]:gap-[9px]">
                  <span aria-hidden="true" className="self-start pt-[5px] text-xs font-extrabold text-sage-deep tabular-nums">0{index + 1}</span>
                  <span className="grid min-w-0 gap-[3px]"><span className="text-[21px] font-bold leading-[1.25] text-ink">{service.title}</span><span className="text-sm text-muted">Lihat tujuan contoh</span></span>
                  <span aria-hidden="true" className="h-[11px] w-[11px] justify-self-center rotate-45 translate-y-[-2px] border-r-2 border-b-2 border-sage-deep transition-transform group-open:rotate-[225deg] group-open:translate-y-[-1px] max-[360px]:h-[9px] max-[360px]:w-[9px]" />
                </summary>
                <div className="grid gap-3 pb-[18px] pl-[51px] pr-[38px] max-[360px]:pl-[39px] max-[360px]:pr-8">
                  <div><h3 className="mb-[3px] mt-0 text-sm font-extrabold text-sage-deep">Untuk siapa</h3><p className="m-0 text-sm leading-[1.55] text-muted">{service.audience}</p></div>
                  <div><h3 className="mb-[3px] mt-0 text-sm font-extrabold text-sage-deep">Tujuan contoh</h3><p className="m-0 text-sm leading-[1.55] text-muted">{service.purpose}</p></div>
                </div>
              </details>
            ))}
            {services.length === 0 && <p className="m-0 py-[18px] text-muted">Layanan contoh tidak ditemukan.</p>}
          </div>
        </section>

        <section aria-labelledby="psychologist-title" className="flex items-start gap-[13px] rounded-[18px] bg-surface-soft p-[17px]">
          <span aria-hidden="true" className="grid h-6 w-6 flex-none place-items-center rounded-full border-[1.5px] border-sage-deep text-sm font-extrabold text-sage-deep">i</span>
          <div><h2 id="psychologist-title" className="m-0 font-heading text-lg leading-[1.3] text-ink">Informasi psikolog</h2><p className="mt-1 mb-0 text-sm text-muted">Profil dan ketersediaan layanan online belum dikonfirmasi.</p></div>
        </section>
      </main>
    </>
  )
}
