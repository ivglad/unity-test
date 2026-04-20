import { useState } from 'react'
import { UI_TEXT } from '../ui-content'
import type { WorkType } from '../types'

type UseWorkTypeDeleteDialogParams = {
  isDeletingWorkType: boolean
  deleteWorkType: (id: string) => Promise<unknown>
}

export function useWorkTypeDeleteDialog({ isDeletingWorkType, deleteWorkType }: UseWorkTypeDeleteDialogParams) {
  const [workTypeToDelete, setWorkTypeToDelete] = useState<WorkType | null>(null)
  const [workTypeDeleteError, setWorkTypeDeleteError] = useState<string | null>(null)

  const confirmDeleteWorkType = async () => {
    if (!workTypeToDelete) {
      return
    }

    setWorkTypeDeleteError(null)

    try {
      await deleteWorkType(workTypeToDelete.id)
      setWorkTypeToDelete(null)
    } catch (error) {
      setWorkTypeDeleteError(error instanceof Error ? error.message : UI_TEXT.deleteFailedWorkType)
    }
  }

  const handleWorkTypeDeleteDialogOpenChange = (open: boolean) => {
    if (!open && !isDeletingWorkType) {
      setWorkTypeToDelete(null)
      setWorkTypeDeleteError(null)
    }
  }

  return {
    workTypeToDelete,
    workTypeDeleteError,
    setWorkTypeToDelete,
    confirmDeleteWorkType,
    handleWorkTypeDeleteDialogOpenChange,
  }
}
