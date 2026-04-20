import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { QueryClient } from '@tanstack/react-query'
import { useMemo } from 'react'
import {
  createWorkEntry,
  createWorkType,
  getWorkEntries,
  getWorkTypes,
  patchWorkEntry,
  patchWorkType,
  removeWorkEntry,
  removeWorkType,
} from '../api'
import { workJournalQueryKeys } from '../query-keys'
import type { ListEntriesParams, SortParam, WorkEntry, WorkType } from '../types'
import type { AppliedFilterState } from '../validation'
import type { DirectorySortState, JournalSortState } from '../view-types'

const EMPTY_ENTRIES: WorkEntry[] = []
const EMPTY_WORK_TYPES: WorkType[] = []

type UseWorkJournalDataParams = {
  journalSort: JournalSortState
  directorySort: DirectorySortState
  filtersApplied: AppliedFilterState
}

type EntryMutationPayload = { id: string; payload: Parameters<typeof patchWorkEntry>[1] }
type WorkTypeMutationPayload = { id: string; payload: Parameters<typeof patchWorkType>[1] }

const formatVolume = (value: number): string => {
  if (!Number.isFinite(value)) {
    return '-'
  }

  return value.toFixed(3).replace(/\.?0+$/, '')
}

export function useWorkJournalData({ journalSort, directorySort, filtersApplied }: UseWorkJournalDataParams) {
  const queryClient = useQueryClient()
  const entryMutations = useEntryMutations(queryClient)
  const workTypeMutations = useWorkTypeMutations(queryClient)

  const apiSort = resolveApiSort(journalSort)

  const listParams = useMemo<ListEntriesParams>(
    () => ({
      dateFrom: filtersApplied.dateFrom,
      dateTo: filtersApplied.dateTo,
      sort: apiSort,
    }),
    [apiSort, filtersApplied.dateFrom, filtersApplied.dateTo],
  )

  const workTypesQuery = useQuery({
    queryKey: workJournalQueryKeys.workTypes,
    queryFn: getWorkTypes,
  })

  const entriesQuery = useQuery({
    queryKey: workJournalQueryKeys.workEntries(listParams),
    queryFn: () => getWorkEntries(listParams),
  })

  const entries = entriesQuery.data ?? EMPTY_ENTRIES
  const workTypes = workTypesQuery.data ?? EMPTY_WORK_TYPES

  const sortedEntries = useMemo(() => sortEntries(entries, journalSort), [entries, journalSort])
  const sortedWorkTypes = useMemo(() => sortWorkTypes(workTypes, directorySort), [workTypes, directorySort])

  return {
    entries,
    sortedEntries,
    workTypes,
    sortedWorkTypes,

    defaultWorkTypeId: workTypes[0]?.id ?? '',
    formatVolume,

    isEntriesLoading: entriesQuery.isLoading,
    isEntriesError: entriesQuery.isError,
    entriesError: entriesQuery.error,

    isWorkTypesLoading: workTypesQuery.isLoading,
    isWorkTypesError: workTypesQuery.isError,
    workTypesError: workTypesQuery.error,

    isSavingEntry: entryMutations.createEntry.isPending || entryMutations.updateEntry.isPending,
    isDeletingEntry: entryMutations.deleteEntry.isPending,
    isSavingWorkType: workTypeMutations.createWorkType.isPending || workTypeMutations.updateWorkType.isPending,
    isDeletingWorkType: workTypeMutations.deleteWorkType.isPending,

    createEntry: entryMutations.createEntry.mutateAsync,
    updateEntry: entryMutations.updateEntry.mutateAsync,
    deleteEntry: entryMutations.deleteEntry.mutateAsync,

    createWorkType: workTypeMutations.createWorkType.mutateAsync,
    updateWorkType: workTypeMutations.updateWorkType.mutateAsync,
    deleteWorkType: workTypeMutations.deleteWorkType.mutateAsync,
  }
}

function resolveApiSort(journalSort: JournalSortState): SortParam {
  if (journalSort.column !== 'workDate') {
    return 'workDate:desc'
  }

  return `workDate:${journalSort.direction}`
}

function useEntryMutations(queryClient: QueryClient) {
  const invalidateEntries = async () => {
    await queryClient.invalidateQueries({ queryKey: workJournalQueryKeys.workEntriesBase })
  }

  const createEntry = useMutation({
    mutationFn: createWorkEntry,
    onSuccess: invalidateEntries,
  })

  const updateEntry = useMutation({
    mutationFn: ({ id, payload }: EntryMutationPayload) => patchWorkEntry(id, payload),
    onSuccess: invalidateEntries,
  })

  const deleteEntry = useMutation({
    mutationFn: removeWorkEntry,
    onSuccess: invalidateEntries,
  })

  return {
    createEntry,
    updateEntry,
    deleteEntry,
  }
}

function useWorkTypeMutations(queryClient: QueryClient) {
  const invalidateWorkTypesAndEntries = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: workJournalQueryKeys.workTypes }),
      queryClient.invalidateQueries({ queryKey: workJournalQueryKeys.workEntriesBase }),
    ])
  }

  const createWorkTypeMutation = useMutation({
    mutationFn: createWorkType,
    onSuccess: invalidateWorkTypesAndEntries,
  })

  const updateWorkTypeMutation = useMutation({
    mutationFn: ({ id, payload }: WorkTypeMutationPayload) => patchWorkType(id, payload),
    onSuccess: invalidateWorkTypesAndEntries,
  })

  const deleteWorkTypeMutation = useMutation({
    mutationFn: removeWorkType,
    onSuccess: invalidateWorkTypesAndEntries,
  })

  return {
    createWorkType: createWorkTypeMutation,
    updateWorkType: updateWorkTypeMutation,
    deleteWorkType: deleteWorkTypeMutation,
  }
}

function sortEntries(entries: Awaited<ReturnType<typeof getWorkEntries>>, journalSort: JournalSortState) {
  const items = [...entries]

  items.sort((left, right) => {
    const direction = journalSort.direction === 'asc' ? 1 : -1
    let result = 0

    if (journalSort.column === 'workDate') {
      result = left.workDate.localeCompare(right.workDate)
    }

    if (journalSort.column === 'workTypeName') {
      result = left.workType.name.localeCompare(right.workType.name, 'ru')
    }

    if (journalSort.column === 'volume') {
      result = left.volume - right.volume
    }

    if (journalSort.column === 'performerFullName') {
      result = left.performerFullName.localeCompare(right.performerFullName, 'ru')
    }

    if (result === 0) {
      result = left.createdAt.localeCompare(right.createdAt)
    }

    return result * direction
  })

  return items
}

function sortWorkTypes(workTypes: Awaited<ReturnType<typeof getWorkTypes>>, directorySort: DirectorySortState) {
  const items = [...workTypes]

  items.sort((left, right) => {
    const direction = directorySort.direction === 'asc' ? 1 : -1
    const valueLeft = directorySort.column === 'name' ? left.name : left.unit
    const valueRight = directorySort.column === 'name' ? right.name : right.unit
    return valueLeft.localeCompare(valueRight, 'ru') * direction
  })

  return items
}
