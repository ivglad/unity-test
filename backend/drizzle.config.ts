import type { Config } from 'drizzle-kit'

const config: Config = {
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? 'postgresql://unity_test:unity_test@localhost:5432/unity_test',
  },
}

export default config
