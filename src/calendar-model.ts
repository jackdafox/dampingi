import { demoBookingDates } from './demo-data'

export type CalendarDay = {
  day: number
  inMonth: boolean
  isoDate: string
}

const sampleDates = new Set<string>(demoBookingDates.map(({ date }) => date))

export function getMonthGrid(year: number, monthIndex: number): CalendarDay[] {
  const firstDay = new Date(Date.UTC(year, monthIndex, 1))
  const weekdayOffset = (firstDay.getUTCDay() + 6) % 7
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
  const cellCount = Math.max(35, Math.ceil((weekdayOffset + daysInMonth) / 7) * 7)
  const gridStart = new Date(Date.UTC(year, monthIndex, 1 - weekdayOffset))

  return Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(gridStart)
    date.setUTCDate(gridStart.getUTCDate() + index)
    const cellYear = date.getUTCFullYear()
    const cellMonth = date.getUTCMonth()
    const day = date.getUTCDate()
    const isoDate = `${cellYear}-${String(cellMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    return {
      day,
      inMonth: cellYear === year && cellMonth === monthIndex,
      isoDate,
    }
  })
}

export function isSampleAvailableDate(isoDate: string): boolean {
  return sampleDates.has(isoDate)
}

export function getMonthLabel(year: number, monthIndex: number): string {
  return new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    timeZone: 'UTC',
    year: 'numeric',
  }).format(new Date(Date.UTC(year, monthIndex, 1)))
}

export function getFullDateLabel(isoDate: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'full',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`))
}
