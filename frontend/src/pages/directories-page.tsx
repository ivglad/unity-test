import { UI_TEXT } from '@/features/work-journal/ui-content'
import type { DirectorySortColumn } from '@/features/work-journal/view-types'
import { useWorkJournal } from '@/features/work-journal/context'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { SortButton } from '@/shared/ui/sort-button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'

type DirectorySortHeadProps = {
  column: DirectorySortColumn
  label: string
}

function DirectorySortHead({ column, label }: DirectorySortHeadProps) {
  const state = useWorkJournal()

  return (
    <SortButton
      active={state.directorySort.column === column}
      direction={state.directorySort.direction}
      onClick={() => state.toggleDirectorySort(column)}
    >
      {label}
    </SortButton>
  )
}

export function DirectoriesPage() {
  const state = useWorkJournal()

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <CardTitle>Справочник видов работ</CardTitle>
          <CardDescription>
            Значения используются в форме журнала работ. Всего: {state.sortedWorkTypes.length}
          </CardDescription>
        </div>
        <Button onClick={state.openCreateWorkTypeDialog}>{UI_TEXT.addWorkType}</Button>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {state.isWorkTypesError ? (
          <p className="text-app-danger text-sm">
            {state.workTypesError instanceof Error ? state.workTypesError.message : UI_TEXT.loadDirectoriesFailed}
          </p>
        ) : null}

        {!state.isWorkTypesLoading && !state.isWorkTypesError && state.sortedWorkTypes.length === 0 ? (
          <div className="rounded-app-md border-app bg-app-surface-muted border p-6 text-sm">{UI_TEXT.noWorkTypes}</div>
        ) : null}

        {state.sortedWorkTypes.length > 0 ? (
          <Table className="w-max min-w-full table-auto border-collapse text-sm">
            <TableHeader>
              <TableRow>
                <TableHead>
                  <DirectorySortHead column="name" label="Вид работ" />
                </TableHead>
                <TableHead>
                  <DirectorySortHead column="unit" label="Единица" />
                </TableHead>
                <TableHead className="text-right">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {state.sortedWorkTypes.map((workType) => (
                <TableRow key={workType.id}>
                  <TableCell>{workType.name}</TableCell>
                  <TableCell className="whitespace-nowrap">{workType.unit}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="table" variant="ghost" onClick={() => state.openEditWorkTypeDialog(workType)}>
                        Редактировать
                      </Button>
                      <Button size="table" variant="dangerOutline" onClick={() => state.setWorkTypeToDelete(workType)}>
                        Удалить
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : null}
      </CardContent>
    </Card>
  )
}
