'use client'

import { useState } from 'react'
import { AppHeader } from '../components/app-header'
import { Icon } from '../components/icon'
import type { PreviewProps } from '../components/types'
import { getFullDateLabel, getMonthGrid, getMonthLabel, isSampleAvailableDate } from '../calendar-model'

const months = [
  { year: 2026, monthIndex: 11 },
  { year: 2027, monthIndex: 0 },
  { year: 2027, monthIndex: 1 },
]
const weekdays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

export function CalendarScreen({ avatarInitial, onBack, onTogglePreview, previewMode }: PreviewProps & { onBack: () => void }) {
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
      <main className={`grid flex-1 content-start gap-5 px-[22px] py-[30px] pb-7 max-[360px]:gap-[21px] max-[360px]:px-[17px] ${previewMode === 'desktop' ? 'min-[768px]:mx-auto min-[768px]:w-full min-[768px]:max-w-[760px] min-[768px]:gap-5 min-[768px]:px-[clamp(32px,5vw,76px)] min-[768px]:py-12' : ''}`} id="main-content">
        <section aria-labelledby="calendar-title" className="grid gap-2">
          <h1 id="calendar-title" className="m-0 font-heading text-[clamp(34px,8vw,42px)] leading-[1.12] tracking-[-.02em] text-ink">Pilih tanggal</h1>
          <p className="m-0 max-w-[42ch] text-[15px] leading-[1.55] text-muted">Tanggal bertanda titik adalah data contoh, bukan ketersediaan nyata.</p>
        </section>

        <div className="flex items-center gap-3 rounded-[17px] border border-line bg-surface p-[14px_15px]">
          <span className="grid h-10 w-10 flex-none place-items-center rounded-[13px] bg-surface-soft text-sage-deep"><Icon className="h-[19px] w-[19px]" name="calendar" /></span>
          <div className="grid min-w-0 gap-px"><span className="text-[11px] font-extrabold uppercase tracking-[.04em] text-muted">Layanan · Psikolog</span><strong className="wrap-anywhere text-[13px] leading-[1.4] text-ink">[Nama layanan] · [Nama psikolog]</strong></div>
        </div>

        <section aria-labelledby="month-title" className="overflow-hidden rounded-[20px] border border-line bg-surface">
          <div className="flex min-h-[66px] items-center justify-between gap-2 border-b border-line px-[13px] py-[9px]">
            <button aria-label="Bulan sebelumnya" className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[13px] border border-line bg-surface text-ink hover:bg-surface-soft disabled:cursor-not-allowed disabled:text-[#7C8780] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus" disabled={monthPosition === 0} onClick={() => changeMonth(-1)} type="button"><Icon className="h-[19px] w-[19px]" name="chevronLeft" /></button>
            <h2 id="month-title" className="m-0 text-center font-heading text-xl capitalize leading-[1.3] text-ink">{getMonthLabel(year, monthIndex)}</h2>
            <button aria-label="Bulan berikutnya" className="grid h-[42px] w-[42px] flex-none place-items-center rounded-[13px] border border-line bg-surface text-ink hover:bg-surface-soft disabled:cursor-not-allowed disabled:text-[#7C8780] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus" disabled={monthPosition === months.length - 1} onClick={() => changeMonth(1)} type="button"><Icon className="h-[19px] w-[19px]" name="chevronRight" /></button>
          </div>
          <div aria-label={`Kalender ${getMonthLabel(year, monthIndex)}`} className="grid grid-cols-7 gap-x-0.5 gap-y-[3px] px-2 pt-[10px] pb-[14px] max-[360px]:px-[5px]" role="group">
            {weekdays.map((weekday) => <span className="grid min-h-[35px] place-items-center text-[11px] font-extrabold text-muted" key={weekday}>{weekday}</span>)}
            {days.map((day) => {
              if (!day.inMonth) return <span aria-hidden="true" className="min-h-[42px] min-[768px]:min-h-12 max-[360px]:min-h-[39px]" key={day.isoDate} />
              const sampleAvailable = isSampleAvailableDate(day.isoDate)
              const selected = selectedDate === day.isoDate
              const label = getFullDateLabel(day.isoDate)
              return (
                <button
                  aria-label={sampleAvailable ? `${label}, contoh tanggal, bukan ketersediaan nyata` : `${label}, tidak dapat dipilih pada contoh`}
                  aria-pressed={selected}
                  className={`relative grid min-h-[42px] w-full min-w-0 place-items-center rounded-[14px] bg-transparent text-sm text-ink tabular-nums disabled:cursor-not-allowed disabled:text-[#7C8780] max-[360px]:min-h-[39px] min-[768px]:min-h-12 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus ${sampleAvailable ? "bg-[#EEF3EF] font-extrabold text-sage-deep hover:bg-surface-sage after:absolute after:bottom-1 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-sage-deep after:content-['']" : ''} ${selected ? 'bg-sage text-white after:bg-white' : ''}`}
                  disabled={!sampleAvailable}
                  key={day.isoDate}
                  onClick={() => setSelectedDate(day.isoDate)}
                  type="button"
                >{day.day}</button>
              )
            })}
          </div>
          <div className="flex min-h-[46px] items-center gap-2 border-t border-line px-[15px] py-2 text-xs font-bold text-muted"><span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-sage" />Titik = tanggal contoh</div>
        </section>

        <p aria-live="polite" className={`m-0 min-h-10 rounded-[13px] bg-surface-soft px-[13px] py-[10px] text-[13px] text-muted ${selectedDate ? 'text-ink' : ''}`}>
          {selectedDate ? `Contoh tanggal dipilih: ${getFullDateLabel(selectedDate)}. Pilihan waktu belum tersedia.` : 'Pilihan waktu dan pemesanan belum tersedia pada prototipe ini.'}
        </p>
        <button className="flex min-h-[54px] w-full items-center justify-center gap-[9px] rounded-[15px] bg-[#DDE5DE] px-4 py-3 text-[15px] font-extrabold text-muted disabled:cursor-not-allowed focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus" disabled type="button">Pilih waktu</button>
      </main>
    </>
  )
}
