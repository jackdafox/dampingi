import { boolean, date, pgTable, serial, text, varchar } from 'drizzle-orm/pg-core'

export const parentProfiles = pgTable('parent_profiles', {
  id: serial('id').primaryKey(),
  displayName: text('display_name').notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  isDemo: boolean('is_demo').notNull().default(true),
})

export const psychologistProfiles = pgTable('psychologist_profiles', {
  id: serial('id').primaryKey(),
  displayName: text('display_name').notNull(),
  specialty: text('specialty').notNull(),
  credentialNote: text('credential_note')
    .notNull()
    .default('Belum diverifikasi; bukan kredensial nyata.'),
  photoPlaceholder: text('photo_placeholder').notNull(),
  languages: text('languages').array().notNull(),
  isPlaceholder: boolean('is_placeholder').notNull().default(true),
})

export const bookingDateSamples = pgTable('booking_date_samples', {
  id: serial('id').primaryKey(),
  date: date('date', { mode: 'string' }).notNull().unique(),
  isDemo: boolean('is_demo').notNull().default(true),
  note: text('note').notNull(),
})
