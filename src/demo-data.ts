export const demoParentProfile = {
  displayName: 'Alya (contoh fiktif)',
  email: 'alya@example.test',
  isDemo: true,
} as const

export const demoParentProfiles = [
  demoParentProfile,
  {
    displayName: 'Bima (contoh fiktif)',
    email: 'bima@example.test',
    isDemo: true,
  },
  {
    displayName: 'Nara (contoh fiktif)',
    email: 'nara@example.test',
    isDemo: true,
  },
] as const

export const demoPsychologistProfile = {
  displayName: '[Nama psikolog]',
  specialty: '[Spesialisasi menunggu konfirmasi]',
  photoPlaceholder: '[Foto menunggu persetujuan]',
  languages: ['Bahasa Indonesia'],
  isPlaceholder: true,
} as const

export const demoPsychologistProfiles = [
  demoPsychologistProfile,
  {
    displayName: '[Nama psikolog contoh 2]',
    specialty: '[Spesialisasi menunggu konfirmasi]',
    photoPlaceholder: '[Foto menunggu persetujuan]',
    languages: ['Bahasa Indonesia'],
    isPlaceholder: true,
  },
] as const

export const demoBookingDates = [
  { date: '2027-01-04', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-06', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-07', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-11', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-13', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-14', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-18', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
] as const
