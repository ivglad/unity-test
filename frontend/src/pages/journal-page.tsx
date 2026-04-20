import { UI_TEXT } from '@/features/work-journal/ui-content'
import type { JournalSortColumn } from '@/features/work-journal/view-types'
import { InlineErrorBadge } from '@/features/work-journal/ui/inline-error-badge'
import { useWorkJournal } from '@/features/work-journal/context'
import { isoDateToRuDate } from '@/features/work-journal/validation'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { DateRangePicker } from '@/shared/ui/date-range-picker'
import { Label } from '@/shared/ui/label'
import { SortButton } from '@/shared/ui/sort-button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'

type JournalSortHeadProps = {
  column: JournalSortColumn
  label: string
}

function JournalSortHead({ column, label }: JournalSortHeadProps) {
  const state = useWorkJournal()

  return (
    <SortButton
      active={state.journalSort.column === column}
      direction={state.journalSort.direction}
      onClick={() => state.toggleJournalSort(column)}
    >
      {label}
    </SortButton>
  )
}

function JournalFilters() {
  const state = useWorkJournal()

  return (
    <div className="flex flex-col gap-2 md:flex-1 md:flex-row md:items-start md:justify-end">
      <Label className="sr-only" htmlFor="filter-date-range">
        Период
      </Label>
      <div className="relative max-md:w-full md:shrink-0">
        <DateRangePicker
          clearable
          className="min-w-60 max-md:w-full md:w-auto"
          id="filter-date-range"
          invalid={Boolean(state.filterErrors.dateFrom || state.filterErrors.dateTo)}
          placeholder="Фильтрация по датам"
          value={{ from: state.filtersDraft.dateFrom, to: state.filtersDraft.dateTo }}
          onChange={state.setFilterDateRange}
          onFocus={state.clearFilterErrors}
        />
        <InlineErrorBadge message={state.filterErrors.dateFrom || state.filterErrors.dateTo} />
      </div>
      <div className="flex gap-2 max-md:w-full md:shrink-0">
        <Button className="h-10 max-md:flex-1" variant="outline" onClick={state.resetFilters}>
          Сбросить
        </Button>
        <Button className="h-10 max-md:flex-1" variant="secondary" onClick={state.applyFilters}>
          Применить
        </Button>
      </div>
    </div>
  )
}

function JournalAddEntryButton() {
  const state = useWorkJournal()

  return (
    <Button className="h-10 max-md:w-full md:w-auto md:shrink-0" onClick={state.openCreateEntryDialog}>
      {UI_TEXT.addEntry}
    </Button>
  )
}

function JournalHeader() {
  const state = useWorkJournal()

  return (
    <CardHeader className="gap-4">
      <div className="flex flex-col gap-8 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <div className="space-y-2">
          <CardTitle>Записи журнала</CardTitle>
          <CardDescription>
            {state.isEntriesLoading ? 'Загрузка записей...' : `Найдено записей: ${state.entries.length}`}
          </CardDescription>
        </div>
        <JournalFilters />
        <JournalAddEntryButton />
      </div>
    </CardHeader>
  )
}

function JournalEntriesTable() {
  const state = useWorkJournal()

  if (state.sortedEntries.length === 0) {
    return null
  }

  return (
    <Table className="w-max min-w-full table-auto border-collapse text-sm">
      <TableHeader>
        <TableRow>
          <TableHead>
            <JournalSortHead column="workDate" label="Дата" />
          </TableHead>
          <TableHead>
            <JournalSortHead column="workTypeName" label="Вид работ" />
          </TableHead>
          <TableHead>
            <JournalSortHead column="volume" label="Объём" />
          </TableHead>
          <TableHead>
            <JournalSortHead column="performerFullName" label="Исполнитель" />
          </TableHead>
          <TableHead className="text-right">Действия</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {state.sortedEntries.map((entry) => (
          <TableRow key={entry.id}>
            <TableCell className="whitespace-nowrap">{isoDateToRuDate(entry.workDate)}</TableCell>
            <TableCell>{entry.workType.name}</TableCell>
            <TableCell className="whitespace-nowrap">
              {state.formatVolume(entry.volume)} {entry.workType.unit}
            </TableCell>
            <TableCell>{entry.performerFullName}</TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-2">
                <Button size="table" variant="ghost" onClick={() => state.openEditEntryDialog(entry)}>
                  Редактировать
                </Button>
                <Button size="table" variant="dangerOutline" onClick={() => state.setEntryToDelete(entry)}>
                  Удалить
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function JournalStatus() {
  const state = useWorkJournal()

  return (
    <>
      {state.filterErrors.root ? <p className="text-app-danger text-xs">{state.filterErrors.root}</p> : null}
      {state.isEntriesError ? (
        <p className="text-app-danger text-sm">
          {state.entriesError instanceof Error ? state.entriesError.message : UI_TEXT.loadEntriesFailed}
        </p>
      ) : null}
      {!state.isEntriesLoading && !state.isEntriesError && state.entries.length === 0 ? (
        <div className="rounded-app-md border-app bg-app-surface-muted border p-6 text-sm">{UI_TEXT.noEntries}</div>
      ) : null}
    </>
  )
}

export function JournalPage() {
  return (
    <Card className="min-w-0">
      <JournalHeader />
      <CardContent className="flex flex-col gap-4">
        <JournalStatus />
        <JournalEntriesTable />
      </CardContent>
    </Card>
  )
}
