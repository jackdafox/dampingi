import assert from 'node:assert/strict'
import test from 'node:test'
import {
  demoBookingDates,
  demoParentProfile,
  demoParentProfiles,
  demoPsychologistProfile,
  demoPsychologistProfiles,
} from '../src/demo-data'

test('demo parent profile is clearly fictional and uses a reserved test address', () => {
  assert.equal(demoParentProfile.displayName, 'Alya (contoh fiktif)')
  assert.equal(demoParentProfile.email, 'alya@example.test')
  assert.equal(demoParentProfiles.length, 3)
  assert.equal(
    demoParentProfiles.every(
      ({ displayName, email, isDemo }) =>
        displayName.includes('(contoh fiktif)') && email.endsWith('.test') && isDemo,
    ),
    true,
  )
})

test('demo psychologist profiles use distinct fictional names and credential placeholders', () => {
  assert.equal(demoPsychologistProfile.displayName, 'Dara Maheswari (contoh fiktif)')
  assert.equal(
    demoPsychologistProfile.specialty,
    'Contoh demo fiktif; bukan spesialisasi terverifikasi',
  )
  assert.equal(
    demoPsychologistProfile.credentialNote,
    'Belum diverifikasi; bukan kredensial nyata.',
  )
  assert.equal(demoPsychologistProfile.photoPlaceholder, '[Foto menunggu persetujuan]')
  assert.equal(demoPsychologistProfile.isPlaceholder, true)
  const demoPsychologistNames = demoPsychologistProfiles.map(({ displayName }) => displayName)
  assert.equal(demoPsychologistNames.length, 10)
  assert.equal(new Set(demoPsychologistNames).size, 10)
  assert.equal(demoPsychologistNames.every((name) => name.includes('(contoh fiktif)')), true)
  assert.deepEqual(demoPsychologistNames.slice(0, 2), [
    'Dara Maheswari (contoh fiktif)',
    'Raka Pradana (contoh fiktif)',
  ])
  assert.equal(demoPsychologistProfiles.every(({ isPlaceholder }) => isPlaceholder), true)
  assert.equal(
    demoPsychologistProfiles.every(
      ({ credentialNote }) => credentialNote === 'Belum diverifikasi; bukan kredensial nyata.',
    ),
    true,
  )
  assert.equal(demoPsychologistProfiles.every((profile) => !('credentials' in profile)), true)
})

test('demo booking dates are marked as samples, not real availability', () => {
  assert.deepEqual(
    demoBookingDates.map(({ date, isDemo }) => ({ date, isDemo })),
    [
      { date: '2027-01-04', isDemo: true },
      { date: '2027-01-06', isDemo: true },
      { date: '2027-01-07', isDemo: true },
      { date: '2027-01-11', isDemo: true },
      { date: '2027-01-13', isDemo: true },
      { date: '2027-01-14', isDemo: true },
      { date: '2027-01-18', isDemo: true },
    ],
  )
})
