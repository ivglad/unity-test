import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { asc, eq } from 'drizzle-orm'
import { DbService } from '../db/db.service.js'
import { workTypes } from '../db/schema.js'
import { WORK_JOURNAL_MESSAGES } from './work-journal.messages.js'
import { mapWorkJournalDbError } from './work-journal.pg-error.js'
import type { WorkTypeView } from './work-journal.types.js'
import type { CreateWorkTypePayload, PatchWorkTypePayload } from './work-journal.validation.js'

const workTypeView = {
  id: workTypes.id,
  name: workTypes.name,
  unit: workTypes.unit,
}

@Injectable()
export class WorkJournalWorkTypesService {
  constructor(@Inject(DbService) private readonly dbService: DbService) {}

  async listWorkTypes(): Promise<WorkTypeView[]> {
    return this.dbService.db.select(workTypeView).from(workTypes).orderBy(asc(workTypes.name))
  }

  async createWorkType(payload: CreateWorkTypePayload): Promise<WorkTypeView> {
    try {
      const inserted = await this.dbService.db
        .insert(workTypes)
        .values({ name: payload.name, unit: payload.unit })
        .returning(workTypeView)

      const [row] = inserted
      if (!row) {
        throw new NotFoundException(WORK_JOURNAL_MESSAGES.workTypeWasNotCreated)
      }

      return row
    } catch (error) {
      const mapped = mapWorkJournalDbError('createWorkType', error)
      if (mapped) {
        throw mapped
      }

      throw error
    }
  }

  async updateWorkType(id: string, payload: PatchWorkTypePayload): Promise<WorkTypeView | null> {
    try {
      const updated = await this.dbService.db
        .update(workTypes)
        .set({ name: payload.name, unit: payload.unit })
        .where(eq(workTypes.id, id))
        .returning(workTypeView)

      return updated[0] ?? null
    } catch (error) {
      const mapped = mapWorkJournalDbError('updateWorkType', error)
      if (mapped) {
        throw mapped
      }

      throw error
    }
  }

  async deleteWorkType(id: string): Promise<boolean> {
    try {
      const deleted = await this.dbService.db
        .delete(workTypes)
        .where(eq(workTypes.id, id))
        .returning({ id: workTypes.id })

      return deleted.length > 0
    } catch (error) {
      const mapped = mapWorkJournalDbError('deleteWorkType', error)
      if (mapped) {
        throw mapped
      }

      throw error
    }
  }
}
