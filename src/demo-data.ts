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

function createDemoPsychologistProfile(displayName: string) {
  return {
    displayName,
    specialty: 'Contoh demo fiktif; bukan spesialisasi terverifikasi',
    credentialNote: 'Belum diverifikasi; bukan kredensial nyata.',
    photoPlaceholder: '[Foto menunggu persetujuan]',
    languages: ['Bahasa Indonesia'],
    isPlaceholder: true,
  } as const
}

export const demoPsychologistProfile = createDemoPsychologistProfile(
  'Dara Maheswari (contoh fiktif)',
)

export const demoPsychologistProfiles = [
  demoPsychologistProfile,
  ...[
    'Raka Pradana (contoh fiktif)',
    'Sinta Wirawan (contoh fiktif)',
    'Bayu Santoso (contoh fiktif)',
    'Laras Puspita (contoh fiktif)',
    'Aditya Kusuma (contoh fiktif)',
    'Maya Andini (contoh fiktif)',
    'Fajar Nugroho (contoh fiktif)',
    'Anisa Putri (contoh fiktif)',
    'Dewi Kartika (contoh fiktif)',
  ].map(createDemoPsychologistProfile),
]

export const demoBookingDates = [
  { date: '2027-01-04', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-06', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-07', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-11', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-13', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-14', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
  { date: '2027-01-18', isDemo: true, note: 'Tanggal contoh, bukan ketersediaan nyata.' },
] as const
