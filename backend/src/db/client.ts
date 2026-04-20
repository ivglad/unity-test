import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'

export const createDatabase = () => {
  const url = process.env.DATABASE_URL ?? 'postgresql://unity_test:unity_test@localhost:5432/unity_test'
  const client = postgres(url)
  const db = drizzle(client)
  return { client, db }
}
