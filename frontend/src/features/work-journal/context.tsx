import { createContext, useContext } from 'react'
import type { PropsWithChildren } from 'react'
import { useWorkJournalModel } from './hooks/use-work-journal-model'

export type WorkJournalModel = ReturnType<typeof useWorkJournalModel>

const WorkJournalContext = createContext<WorkJournalModel | null>(null)

export function useWorkJournal() {
  const context = useContext(WorkJournalContext)

  if (!context) {
    throw new Error('useWorkJournal must be used within WorkJournalProvider')
  }

  return context
}

export function WorkJournalProvider({ children }: PropsWithChildren) {
  const model = useWorkJournalModel()

  return <WorkJournalContext.Provider value={model}>{children}</WorkJournalContext.Provider>
}
