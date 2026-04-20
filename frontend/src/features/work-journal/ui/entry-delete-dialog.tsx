import { useWorkJournal } from '@/features/work-journal/context'
import { isoDateToRuDate } from '@/features/work-journal/validation'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/ui/alert-dialog'
import { Button } from '@/shared/ui/button'

export function EntryDeleteDialog() {
  const state = useWorkJournal()

  return (
    <AlertDialog open={Boolean(state.entryToDelete)} onOpenChange={state.handleEntryDeleteDialogOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Удалить запись?</AlertDialogTitle>
          <AlertDialogDescription>
            {state.entryToDelete
              ? `Запись за ${isoDateToRuDate(state.entryToDelete.workDate)} будет удалена без возможности восстановления`
              : ''}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {state.entryDeleteError ? <p className="text-app-danger text-sm">{state.entryDeleteError}</p> : null}

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button disabled={state.isDeletingEntry} variant="outline">
              Отмена
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction
            asChild
            onClick={(event) => {
              event.preventDefault()
              void state.confirmDeleteEntry()
            }}
          >
            <Button loading={state.isDeletingEntry} variant="dangerOutline">
              {state.isDeletingEntry ? 'Удаление...' : 'Удалить'}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
