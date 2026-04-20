import { useState } from 'react'
import type { DirectorySortState, JournalSortState, Page } from '../view-types'

export function useWorkJournalNavigation() {
  const [page, setPage] = useState<Page>('journal')

  const [journalSort, setJournalSort] = useState<JournalSortState>({
    column: 'workDate',
    direction: 'desc',
  })

  const [directorySort, setDirectorySort] = useState<DirectorySortState>({
    column: 'name',
    direction: 'asc',
  })

  const toggleJournalSort = (column: JournalSortState['column']) => {
    setJournalSort((previous) => {
      if (previous.column === column) {
        return { column, direction: previous.direction === 'asc' ? 'desc' : 'asc' }
      }

      return { column, direction: column === 'workDate' ? 'desc' : 'asc' }
    })
  }

  const toggleDirectorySort = (column: DirectorySortState['column']) => {
    setDirectorySort((previous) => {
      if (previous.column === column) {
        return { column, direction: previous.direction === 'asc' ? 'desc' : 'asc' }
      }

      return { column, direction: 'asc' }
    })
  }

  return {
    page,
    setPage,
    journalSort,
    directorySort,
    toggleJournalSort,
    toggleDirectorySort,
  }
}
