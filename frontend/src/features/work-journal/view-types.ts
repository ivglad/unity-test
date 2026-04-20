export type Page = 'journal' | 'directories'
export type SortDirection = 'asc' | 'desc'
export type JournalSortColumn = 'workDate' | 'workTypeName' | 'volume' | 'performerFullName'
export type DirectorySortColumn = 'name' | 'unit'

export type JournalSortState = {
  column: JournalSortColumn
  direction: SortDirection
}

export type DirectorySortState = {
  column: DirectorySortColumn
  direction: SortDirection
}
