import { useState } from 'react'
import type { AppliedFilterState, FilterFormErrors, FilterFormState } from '../validation'
import { validateFilters } from '../validation'

export function useWorkJournalFilters() {
  const [filtersDraft, setFiltersDraft] = useState<FilterFormState>({ dateFrom: '', dateTo: '' })
  const [filtersApplied, setFiltersApplied] = useState<AppliedFilterState>({})
  const [filterErrors, setFilterErrors] = useState<FilterFormErrors>({})

  const clearFilterErrors = () => {
    setFilterErrors({})
  }

  const setFilterDateRange = (value: { from: string; to: string }) => {
    setFiltersDraft((previous) => ({
      ...previous,
      dateFrom: value.from,
      dateTo: value.to,
    }))
  }

  const applyFilters = () => {
    const validation = validateFilters(filtersDraft)

    if (!validation.success) {
      setFilterErrors(validation.errors)
      return
    }

    setFilterErrors({})
    setFiltersApplied(validation.normalized)
  }

  const resetFilters = () => {
    setFilterErrors({})
    setFiltersDraft({ dateFrom: '', dateTo: '' })
    setFiltersApplied({})
  }

  return {
    filtersDraft,
    filtersApplied,
    filterErrors,
    setFilterDateRange,
    clearFilterErrors,
    applyFilters,
    resetFilters,
  }
}
