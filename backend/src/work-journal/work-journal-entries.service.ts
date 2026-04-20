import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { and, asc, desc, eq, gte, lte } from 'drizzle-orm'
import type { SQL } from 'drizzle-orm'
import { DbService } from '../db/db.service.js'
import { workEntries, workTypes } from '../db/schema.js'
import { WORK_JOURNAL_MESSAGES } from './work-journal.messages.js'
import { mapWorkJournalDbError } from './work-journal.pg-error.js'
import type { WorkEntryView } from './work-journal.types.js'
import type { CreateEntryPayload, ListEntriesQuery, PatchEntryPayload } from './work-journal.validation.js'

type RawEntryRow = {
  id: string
  workDate: string
  volume: string
  performerFullName: string
  createdAt: Date
  updatedAt: Date
  workTypeId: string
  workTypeName: string
  workTypeUnit: string
}

const entrySelect = {
  id: workEntries.id,
  workDate: workEntries.workDate,
  volume: workEntries.volume,
  performerFullName: workEntries.performerFullName,
  createdAt: workEntries.createdAt,
  updatedAt: workEntries.updatedAt,
  workTypeId: workTypes.id,
  workTypeName: workTypes.name,
  workTypeUnit: workTypes.unit,
}

const mapEntry = (row: RawEntryRow): WorkEntryView => ({
  id: row.id,
  workDate: row.workDate,
  volume: Number(row.volume),
  performerFullName: row.performerFullName,
  createdAt: row.createdAt.toISOString(),
  updatedAt: row.updatedAt.toISOString(),
  workType: {
    id: row.workTypeId,
    name: row.workTypeName,
    unit: row.workTypeUnit,
  },
})

@Injectable()
export class WorkJournalEntriesService {
  constructor(@Inject(DbService) private readonly dbService: DbService) {}

  async listEntries(query: ListEntriesQuery): Promise<WorkEntryView[]> {
    const whereConditions: SQL[] = []

    if (query.dateFrom) {
      whereConditions.push(gte(workEntries.workDate, query.dateFrom))
    }

    if (query.dateTo) {
      whereConditions.push(lte(workEntries.workDate, query.dateTo))
    }

    const rows = await this.dbService.db
      .select(entrySelect)
      .from(workEntries)
      .innerJoin(workTypes, eq(workEntries.workTypeId, workTypes.id))
      .where(whereConditions.length === 0 ? undefined : and(...whereConditions))
      .orderBy(
        query.sortDirection === 'asc' ? asc(workEntries.workDate) : desc(workEntries.workDate),
        desc(workEntries.createdAt),
      )

    return rows.map(mapEntry)
  }

  async createEntry(payload: CreateEntryPayload): Promise<WorkEntryView> {
    try {
      const inserted = await this.dbService.db
        .insert(workEntries)
        .values({
          workDate: payload.workDate,
          workTypeId: payload.workTypeId,
          volume: payload.volume.toFixed(3),
          performerFullName: payload.performerFullName,
        })
        .returning({ id: workEntries.id })

      const [row] = inserted
      if (!row) {
        throw new NotFoundException(WORK_JOURNAL_MESSAGES.workEntryWasNotCreated)
      }

      return this.findEntryByIdOrThrow(row.id)
    } catch (error) {
      const mapped = mapWorkJournalDbError('createEntry', error)
      if (mapped) {
        throw mapped
      }

      throw error
    }
  }

  async updateEntry(id: string, payload: PatchEntryPayload): Promise<WorkEntryView | null> {
    try {
      const updatedRows = await this.dbService.db
        .update(workEntries)
        .set({
          workDate: payload.workDate,
          workTypeId: payload.workTypeId,
          volume: payload.volume === undefined ? undefined : payload.volume.toFixed(3),
          performerFullName: payload.performerFullName,
          updatedAt: new Date(),
        })
        .where(eq(workEntries.id, id))
        .returning({ id: workEntries.id })

      if (updatedRows.length === 0) {
        return null
      }

      return this.findEntryByIdOrThrow(id)
    } catch (error) {
      const mapped = mapWorkJournalDbError('updateEntry', error)
      if (mapped) {
        throw mapped
      }

      throw error
    }
  }

  async deleteEntry(id: string): Promise<boolean> {
    const deletedRows = await this.dbService.db
      .delete(workEntries)
      .where(eq(workEntries.id, id))
      .returning({ id: workEntries.id })

    return deletedRows.length > 0
  }

  private async findEntryByIdOrThrow(id: string): Promise<WorkEntryView> {
    const rows = await this.dbService.db
      .select(entrySelect)
      .from(workEntries)
      .innerJoin(workTypes, eq(workEntries.workTypeId, workTypes.id))
      .where(eq(workEntries.id, id))
      .limit(1)

    const row = rows[0]
    if (!row) {
      throw new NotFoundException(WORK_JOURNAL_MESSAGES.workEntryNotFound)
    }

    return mapEntry(row)
  }
}
