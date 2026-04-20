import { Injectable, OnModuleDestroy } from '@nestjs/common'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import type { Sql } from 'postgres'
import { createDatabase } from './client.js'

@Injectable()
export class DbService implements OnModuleDestroy {
  readonly client: Sql
  readonly db: PostgresJsDatabase

  constructor() {
    const { client, db } = createDatabase()
    this.client = client
    this.db = db
  }

  async onModuleDestroy() {
    await this.client.end()
  }
}
