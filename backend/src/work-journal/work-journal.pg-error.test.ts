import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { BadRequestException, NotFoundException } from '@nestjs/common'
import { mapWorkJournalDbError } from './work-journal.pg-error.js'
import { WORK_JOURNAL_MESSAGES } from './work-journal.messages.js'

void describe('mapWorkJournalDbError', () => {
  void it('maps unique violation on work type create to bad request', () => {
    const mapped = mapWorkJournalDbError('createWorkType', { code: '23505' })
    assert.ok(mapped instanceof BadRequestException)
    assert.equal(mapped.message, WORK_JOURNAL_MESSAGES.workTypeNameExists)
  })

  void it('maps foreign key violation on work type delete to bad request', () => {
    const mapped = mapWorkJournalDbError('deleteWorkType', { code: '23503' })
    assert.ok(mapped instanceof BadRequestException)
    assert.equal(mapped.message, WORK_JOURNAL_MESSAGES.cannotDeleteUsedWorkType)
  })

  void it('maps foreign key violation on entry create to not found', () => {
    const mapped = mapWorkJournalDbError('createEntry', { code: '23503' })
    assert.ok(mapped instanceof NotFoundException)
    assert.equal(mapped.message, WORK_JOURNAL_MESSAGES.workTypeNotFound)
  })

  void it('returns null for unknown error', () => {
    const mapped = mapWorkJournalDbError('updateEntry', new Error('x'))
    assert.equal(mapped, null)
  })

  void it('extracts code from wrapped drizzle error via cause chain', () => {
    const wrapped = { name: 'DrizzleQueryError', cause: { code: '23505' } }
    const mapped = mapWorkJournalDbError('createWorkType', wrapped)
    assert.ok(mapped instanceof BadRequestException)
    assert.equal(mapped.message, WORK_JOURNAL_MESSAGES.workTypeNameExists)
  })
})
