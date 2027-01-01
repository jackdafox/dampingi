import { eq, inArray } from 'drizzle-orm'
import { createDatabase } from './client'
import { psychologistProfiles } from './schema'
import { demoPsychologistProfiles } from '../src/demo-data'

const legacyDisplayNames: Record<string, string[]> = {
  'Dara Maheswari (contoh fiktif)': ['Naya Pratama (contoh fiktif)', '[Nama psikolog]'],
  'Raka Pradana (contoh fiktif)': ['[Nama psikolog contoh 2]'],
}

const profileSeeds = demoPsychologistProfiles.map((profile) => ({
  profile,
  legacyDisplayNames: legacyDisplayNames[profile.displayName] ?? [],
}))

async function seedPsychologistProfile() {
  const { client, db } = createDatabase()

  try {
    for (const seed of profileSeeds) {
      const profile = {
        ...seed.profile,
        languages: [...seed.profile.languages],
      }
      const [existingProfile] = await db
        .select({ id: psychologistProfiles.id })
        .from(psychologistProfiles)
        .where(
          inArray(psychologistProfiles.displayName, [
            profile.displayName,
            ...seed.legacyDisplayNames,
          ]),
        )
        .limit(1)

      if (existingProfile) {
        await db
          .update(psychologistProfiles)
          .set(profile)
          .where(eq(psychologistProfiles.id, existingProfile.id))
      } else {
        await db.insert(psychologistProfiles).values(profile)
      }

      const [savedProfile] = await db
        .select({
          displayName: psychologistProfiles.displayName,
          specialty: psychologistProfiles.specialty,
          credentialNote: psychologistProfiles.credentialNote,
          photoPlaceholder: psychologistProfiles.photoPlaceholder,
          languages: psychologistProfiles.languages,
          isPlaceholder: psychologistProfiles.isPlaceholder,
        })
        .from(psychologistProfiles)
        .where(eq(psychologistProfiles.displayName, profile.displayName))
        .limit(1)

      if (
        !savedProfile ||
        savedProfile.displayName !== profile.displayName ||
        savedProfile.specialty !== profile.specialty ||
        savedProfile.credentialNote !== profile.credentialNote ||
        savedProfile.photoPlaceholder !== profile.photoPlaceholder ||
        savedProfile.languages.join(',') !== profile.languages.join(',') ||
        savedProfile.isPlaceholder !== profile.isPlaceholder
      ) {
        throw new Error(`Fictional profile did not match demo data: ${profile.displayName}`)
      }
    }

    console.log(`Seeded and verified ${profileSeeds.length} fictional psychologist profiles.`)
  } finally {
    await client.end()
  }
}

seedPsychologistProfile().catch((error: unknown) => {
  console.error('Could not seed fictional psychologist profile.')
  console.error(error instanceof Error ? error.message : 'Unknown database error')
  process.exitCode = 1
})
