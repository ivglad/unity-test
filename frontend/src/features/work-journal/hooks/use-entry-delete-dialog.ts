import { useState } from 'react'
import { UI_TEXT } from '../ui-content'
import type { WorkEntry } from '../types'

type UseEntryDeleteDialogParams = {
  isDeletingEntry: boolean
  deleteEntry: (id: string) => Promise<unknown>
}

export function useEntryDeleteDialog({ isDeletingEntry, deleteEntry }: UseEntryDeleteDialogParams) {
  const [entryToDelete, setEntryToDelete] = useState<WorkEntry | null>(null)
  const [entryDeleteError, setEntryDeleteError] = useState<string | null>(null)

  const confirmDeleteEntry = async () => {
    if (!entryToDelete) {
      return
    }

    setEntryDeleteError(null)

    try {
      await deleteEntry(entryToDelete.id)
      setEntryToDelete(null)
    } catch (error) {
      setEntryDeleteError(error instanceof Error ? error.message : UI_TEXT.deleteFailedEntry)
    }
  }

  const handleEntryDeleteDialogOpenChange = (open: boolean) => {
    if (!open && !isDeletingEntry) {
      setEntryToDelete(null)
      setEntryDeleteError(null)
    }
  }

  return {
    entryToDelete,
    entryDeleteError,
    setEntryToDelete,
    confirmDeleteEntry,
    handleEntryDeleteDialogOpenChange,
  }
}
