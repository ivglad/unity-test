import type { ListEntriesParams } from './types'

export const workJournalQueryKeys = {
  workTypes: ['workTypes'] as const,
  workEntriesBase: ['workEntries'] as const,
  workEntries: (params: ListEntriesParams) => ['workEntries', params] as const,
}
