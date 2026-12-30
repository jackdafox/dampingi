import assert from 'node:assert/strict'
import test from 'node:test'
import {
  demoBookingDates,
  demoParentProfile,
  demoPsychologistProfile,
} from '../src/demo-data'

test('demo parent profile is clearly fictional and uses a reserved test address', () => {
  assert.equal(demoParentProfile.displayName, 'Alya (contoh fiktif)')
  assert.equal(demoParentProfile.email, 'alya@example.test')
})

test('demo psychologist profile uses placeholders instead of invented credentials', () => {
  assert.equal(demoPsychologistProfile.displayName, '[Nama psikolog]')
  assert.equal(demoPsychologistProfile.specialty, '[Spesialisasi menunggu konfirmasi]')
  assert.equal(demoPsychologistProfile.photoPlaceholder, '[Foto menunggu persetujuan]')
  assert.equal(demoPsychologistProfile.isPlaceholder, true)
  assert.equal('credentials' in demoPsychologistProfile, false)
})

test('demo booking dates are marked as samples, not real availability', () => {
  assert.deepEqual(
    demoBookingDates.map(({ date, isDemo }) => ({ date, isDemo })),
    [
      { date: '2027-01-04', isDemo: true },
      { date: '2027-01-06', isDemo: true },
      { date: '2027-01-07', isDemo: true },
    ],
  )
})
