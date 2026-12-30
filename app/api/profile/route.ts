import { and, eq, ne } from 'drizzle-orm'
import { createDatabase } from '../../../db/client'
import { parentProfiles } from '../../../db/schema'
import { parseDemoProfile } from '../../../src/profile-validation'

export const runtime = 'nodejs'

const noStoreHeaders = { 'Cache-Control': 'no-store' }
const sharedDemoProfileId = 1

function unavailableResponse() {
  return Response.json({ error: 'Profil demo tidak dapat dimuat dari Supabase.' }, {
    status: 503,
    headers: noStoreHeaders,
  })
}

function developmentOnlyResponse() {
  return Response.json({ error: 'Endpoint profil demo hanya aktif di mode lokal.' }, {
    status: 404,
    headers: noStoreHeaders,
  })
}

export async function GET() {
  if (process.env.NODE_ENV !== 'development') return developmentOnlyResponse()

  let connection: ReturnType<typeof createDatabase> | undefined
  try {
    connection = createDatabase()
    const [profile] = await connection.db
      .select({ displayName: parentProfiles.displayName, email: parentProfiles.email })
      .from(parentProfiles)
      .where(and(eq(parentProfiles.id, sharedDemoProfileId), eq(parentProfiles.isDemo, true)))
      .limit(1)

    if (!profile) {
      return Response.json({ error: 'Profil demo tidak ditemukan.' }, { status: 404, headers: noStoreHeaders })
    }

    return Response.json({ profile }, { headers: noStoreHeaders })
  } catch {
    return unavailableResponse()
  } finally {
    await connection?.client.end()
  }
}

export async function PATCH(request: Request) {
  if (process.env.NODE_ENV !== 'development') return developmentOnlyResponse()

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Format profil tidak valid.' }, { status: 400, headers: noStoreHeaders })
  }

  const nextProfile = parseDemoProfile(body)
  if (!nextProfile) {
    return Response.json({ error: 'Gunakan nama dan alamat email fiktif berakhiran @example.test.' }, {
      status: 400,
      headers: noStoreHeaders,
    })
  }

  let connection: ReturnType<typeof createDatabase> | undefined
  try {
    connection = createDatabase()
    const result = await connection.db.transaction(async (tx) => {
      const [current] = await tx
        .select({ id: parentProfiles.id })
        .from(parentProfiles)
        .where(and(eq(parentProfiles.id, sharedDemoProfileId), eq(parentProfiles.isDemo, true)))
        .limit(1)

      if (!current) return { type: 'missing' } as const

      const [conflict] = await tx
        .select({ id: parentProfiles.id })
        .from(parentProfiles)
        .where(and(eq(parentProfiles.email, nextProfile.email), ne(parentProfiles.id, current.id)))
        .limit(1)

      if (conflict) return { type: 'conflict' } as const

      const [profile] = await tx
        .update(parentProfiles)
        .set({ displayName: nextProfile.displayName, email: nextProfile.email })
        .where(eq(parentProfiles.id, current.id))
        .returning({ displayName: parentProfiles.displayName, email: parentProfiles.email })

      return profile ? { type: 'saved', profile } as const : { type: 'missing' } as const
    })

    if (result.type === 'missing') {
      return Response.json({ error: 'Profil demo tidak ditemukan.' }, { status: 404, headers: noStoreHeaders })
    }
    if (result.type === 'conflict') {
      return Response.json({ error: 'Email demo ini sudah digunakan.' }, { status: 409, headers: noStoreHeaders })
    }

    return Response.json({ profile: result.profile }, { headers: noStoreHeaders })
  } catch {
    return unavailableResponse()
  } finally {
    await connection?.client.end()
  }
}
