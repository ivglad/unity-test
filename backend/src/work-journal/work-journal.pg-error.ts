import { BadRequestException, NotFoundException } from '@nestjs/common'
import { WORK_JOURNAL_MESSAGES } from './work-journal.messages.js'

type WorkJournalDbErrorContext = 'createWorkType' | 'updateWorkType' | 'deleteWorkType' | 'createEntry' | 'updateEntry'

const MAX_CAUSE_DEPTH = 5

const getErrorCode = (error: unknown, depth = 0): string | null => {
  if (!error || typeof error !== 'object' || depth > MAX_CAUSE_DEPTH) {
    return null
  }

  const candidate = (error as Record<string, unknown>).code
  if (typeof candidate === 'string') {
    return candidate
  }

  return getErrorCode((error as Record<string, unknown>).cause, depth + 1)
}

export const mapWorkJournalDbError = (context: WorkJournalDbErrorContext, error: unknown): Error | null => {
  const code = getErrorCode(error)
  if (!code) {
    return null
  }

  if ((context === 'createWorkType' || context === 'updateWorkType') && code === '23505') {
    return new BadRequestException(WORK_JOURNAL_MESSAGES.workTypeNameExists)
  }

  if (context === 'deleteWorkType' && code === '23503') {
    return new BadRequestException(WORK_JOURNAL_MESSAGES.cannotDeleteUsedWorkType)
  }

  if ((context === 'createEntry' || context === 'updateEntry') && code === '23503') {
    return new NotFoundException(WORK_JOURNAL_MESSAGES.workTypeNotFound)
  }

  return null
}
