export type DemoService = {
  title: string
  audience: string
  purpose: string
}

export const demoServices: readonly DemoService[] = [
  {
    title: 'Konsultasi Orang Tua',
    audience: 'Orang tua',
    purpose: 'Berdiskusi dengan psikolog tentang tantangan sehari-hari dalam mendampingi anak.',
  },
  {
    title: 'Konseling Anak dan Remaja',
    audience: 'Anak atau remaja',
    purpose: 'Berbicara dengan psikolog tentang perasaan dan pengalaman mereka.',
  },
  {
    title: 'Skrining Tumbuh Kembang',
    audience: 'Orang tua',
    purpose: 'Membahas perkembangan anak dan hal yang mungkin perlu ditinjau lebih lanjut.',
  },
  {
    title: 'Tes IQ',
    audience: 'Orang tua',
    purpose: 'Mengenal tujuan pemeriksaan kemampuan berpikir dan apa yang perlu dipersiapkan.',
  },
]

export function filterDemoServices(services: readonly DemoService[], query: string): DemoService[] {
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID')
  if (!normalizedQuery) return [...services]

  return services.filter(({ title, audience, purpose }) =>
    `${title} ${audience} ${purpose}`.toLocaleLowerCase('id-ID').includes(normalizedQuery),
  )
}
