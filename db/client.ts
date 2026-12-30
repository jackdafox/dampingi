import 'dotenv/config'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

export function createDatabase(databaseUrl = process.env.DATABASE_URL) {
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to connect to PostgreSQL')
  }

  const client = postgres(databaseUrl, { prepare: false })
  return { client, db: drizzle(client, { schema }) }
}
