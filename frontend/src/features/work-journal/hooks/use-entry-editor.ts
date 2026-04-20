import { useCallback, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { UI_TEXT } from '../ui-content'
import type { CreateWorkEntryPayload, WorkEntry, WorkType } from '../types'
import type { EntryFormErrors, EntryFormState } from '../validation'
import { isoDateToRuDate, validateEntryForm } from '../validation'
import { getTodayIsoDateLocal } from '@/shared/lib/date'

type UseEntryEditorParams = {
  defaultWorkTypeId: string
  isSavingEntry: boolean
  workTypes: WorkType[]
  createEntry: (payload: CreateWorkEntryPayload) => Promise<unknown>
  updateEntry: (input: { id: string; payload: CreateWorkEntryPayload }) => Promise<unknown>
}

const createInitialEntryForm = (workTypeId = ''): EntryFormState => ({
  workDate: isoDateToRuDate(getTodayIsoDateLocal()),
  workTypeId,
  volume: '',
  performerFullName: '',
})

const formatVolume = (value: number): string => {
  if (!Number.isFinite(value)) {
    return '-'
  }

  return value.toFixed(3).replace(/\.?0+$/, '')
}

export function useEntryEditor({
  defaultWorkTypeId,
  isSavingEntry,
  workTypes,
  createEntry,
  updateEntry,
}: UseEntryEditorParams) {
  const [isEntryEditorOpen, setEntryEditorOpen] = useState(false)
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null)
  const [entryForm, setEntryForm] = useState<EntryFormState>(() => createInitialEntryForm())
  const [entryFormErrors, setEntryFormErrors] = useState<EntryFormErrors>({})

  const selectedWorkType = useMemo(
    () => workTypes.find((item) => item.id === entryForm.workTypeId) ?? null,
    [entryForm.workTypeId, workTypes],
  )

  const setEntryField = useCallback((field: keyof EntryFormState, value: string) => {
    setEntryForm((previous) => ({ ...previous, [field]: value }))
  }, [])

  const clearEntryFieldError = useCallback((field: keyof EntryFormErrors) => {
    setEntryFormErrors((previous) => ({ ...previous, [field]: undefined, root: undefined }))
  }, [])

  const openCreateEntryDialog = useCallback(() => {
    setEditingEntryId(null)
    setEntryFormErrors({})
    setEntryForm(createInitialEntryForm(defaultWorkTypeId))
    setEntryEditorOpen(true)
  }, [defaultWorkTypeId])

  const openEditEntryDialog = useCallback((entry: WorkEntry) => {
    setEditingEntryId(entry.id)
    setEntryFormErrors({})
    setEntryForm({
      workDate: isoDateToRuDate(entry.workDate),
      workTypeId: entry.workType.id,
      volume: formatVolume(entry.volume),
      performerFullName: entry.performerFullName,
    })
    setEntryEditorOpen(true)
  }, [])

  const closeEntryDialog = useCallback(
    (open: boolean) => {
      if (!open && isSavingEntry) {
        return
      }

      setEntryEditorOpen(open)

      if (!open) {
        setEntryFormErrors({})
      }
    },
    [isSavingEntry],
  )

  const submitEntryForm = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()

      const resolvedForm: EntryFormState = {
        ...entryForm,
        workTypeId: entryForm.workTypeId || defaultWorkTypeId,
      }

      const validated = validateEntryForm(resolvedForm)

      if (!validated.success) {
        setEntryFormErrors(validated.errors)
        return
      }

      try {
        if (editingEntryId) {
          await updateEntry({ id: editingEntryId, payload: validated.payload })
        } else {
          await createEntry(validated.payload)
        }

        setEntryEditorOpen(false)
        setEditingEntryId(null)
        setEntryForm(createInitialEntryForm(defaultWorkTypeId))
        setEntryFormErrors({})
      } catch (error) {
        setEntryFormErrors({
          root: error instanceof Error ? error.message : UI_TEXT.saveFailedEntry,
        })
      }
    },
    [createEntry, defaultWorkTypeId, editingEntryId, entryForm, updateEntry],
  )

  return {
    isEntryEditorOpen,
    editingEntryId,
    entryForm,
    entryFormErrors,
    selectedWorkType,
    setEntryField,
    clearEntryFieldError,
    openCreateEntryDialog,
    openEditEntryDialog,
    closeEntryDialog,
    submitEntryForm,
  }
}
