import { useCallback, useState } from 'react'
import type { FormEvent } from 'react'
import { UI_TEXT } from '../ui-content'
import type { CreateWorkTypePayload, WorkType } from '../types'
import type { WorkTypeFormErrors, WorkTypeFormState } from '../validation'
import { validateWorkTypeForm } from '../validation'

type UseWorkTypeEditorParams = {
  isSavingWorkType: boolean
  createWorkType: (payload: CreateWorkTypePayload) => Promise<unknown>
  updateWorkType: (input: { id: string; payload: CreateWorkTypePayload }) => Promise<unknown>
}

const createInitialWorkTypeForm = (): WorkTypeFormState => ({
  name: '',
  unit: '',
})

export function useWorkTypeEditor({ isSavingWorkType, createWorkType, updateWorkType }: UseWorkTypeEditorParams) {
  const [isWorkTypeEditorOpen, setWorkTypeEditorOpen] = useState(false)
  const [editingWorkType, setEditingWorkType] = useState<WorkType | null>(null)
  const [workTypeForm, setWorkTypeForm] = useState<WorkTypeFormState>(() => createInitialWorkTypeForm())
  const [workTypeFormErrors, setWorkTypeFormErrors] = useState<WorkTypeFormErrors>({})

  const setWorkTypeField = useCallback((field: keyof WorkTypeFormState, value: string) => {
    setWorkTypeForm((previous) => ({ ...previous, [field]: value }))
  }, [])

  const clearWorkTypeFieldError = useCallback((field: keyof WorkTypeFormErrors) => {
    setWorkTypeFormErrors((previous) => ({ ...previous, [field]: undefined, root: undefined }))
  }, [])

  const openCreateWorkTypeDialog = useCallback(() => {
    setEditingWorkType(null)
    setWorkTypeForm(createInitialWorkTypeForm())
    setWorkTypeFormErrors({})
    setWorkTypeEditorOpen(true)
  }, [])

  const openEditWorkTypeDialog = useCallback((workType: WorkType) => {
    setEditingWorkType(workType)
    setWorkTypeForm({ name: workType.name, unit: workType.unit })
    setWorkTypeFormErrors({})
    setWorkTypeEditorOpen(true)
  }, [])

  const closeWorkTypeDialog = useCallback(
    (open: boolean) => {
      if (!open && isSavingWorkType) {
        return
      }

      setWorkTypeEditorOpen(open)

      if (!open) {
        setWorkTypeFormErrors({})
      }
    },
    [isSavingWorkType],
  )

  const submitWorkTypeForm = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()

      const validated = validateWorkTypeForm(workTypeForm)

      if (!validated.success) {
        setWorkTypeFormErrors(validated.errors)
        return
      }

      try {
        if (editingWorkType) {
          await updateWorkType({ id: editingWorkType.id, payload: validated.payload })
        } else {
          await createWorkType(validated.payload)
        }

        setWorkTypeEditorOpen(false)
        setEditingWorkType(null)
        setWorkTypeForm(createInitialWorkTypeForm())
        setWorkTypeFormErrors({})
      } catch (error) {
        setWorkTypeFormErrors({
          root: error instanceof Error ? error.message : UI_TEXT.saveFailedWorkType,
        })
      }
    },
    [createWorkType, editingWorkType, updateWorkType, workTypeForm],
  )

  return {
    isWorkTypeEditorOpen,
    editingWorkType,
    workTypeForm,
    workTypeFormErrors,
    setWorkTypeField,
    clearWorkTypeFieldError,
    openCreateWorkTypeDialog,
    openEditWorkTypeDialog,
    closeWorkTypeDialog,
    submitWorkTypeForm,
  }
}
