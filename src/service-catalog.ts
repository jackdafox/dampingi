export type DemoService = {
  title: string
  description: string
}

export const demoServices: readonly DemoService[] = [
  { title: 'Layanan A (contoh)', description: 'Deskripsi layanan contoh' },
  { title: 'Layanan B (contoh)', description: 'Deskripsi layanan contoh' },
]

export function filterDemoServices(services: readonly DemoService[], query: string): DemoService[] {
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID')
  if (!normalizedQuery) return [...services]

  return services.filter(({ title, description }) =>
    `${title} ${description}`.toLocaleLowerCase('id-ID').includes(normalizedQuery),
  )
}
