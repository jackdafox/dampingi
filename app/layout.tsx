import type { Metadata, Viewport } from 'next'
import '../src/tailwind.css'

export const metadata: Metadata = {
  title: 'Prototipe DAMPINGI',
  description:
    'Prototipe interaktif DAMPINGI untuk meninjau beranda, detail layanan, dan pemilihan tanggal. Semua jadwal contoh bersifat fiktif.',
}

export const viewport: Viewport = {
  themeColor: '#F7F6F0',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
