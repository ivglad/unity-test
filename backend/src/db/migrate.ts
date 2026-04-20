import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { createDatabase } from './client.js'

async function runMigrations() {
  const { client, db } = createDatabase()
  try {
    await migrate(db, { migrationsFolder: 'drizzle' })
  } finally {
    await client.end()
  }
}

void runMigrations()
