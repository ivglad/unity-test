import { useWorkJournal } from '@/features/work-journal/context'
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

export function WorkTypeDeleteDialog() {
  const state = useWorkJournal()

  return (
    <AlertDialog open={Boolean(state.workTypeToDelete)} onOpenChange={state.handleWorkTypeDeleteDialogOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Удалить вид работ?</AlertDialogTitle>
          <AlertDialogDescription>
            {state.workTypeToDelete
              ? `Вид работ «${state.workTypeToDelete.name}» будет удалён без возможности восстановления`
              : ''}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {state.workTypeDeleteError ? <p className="text-app-danger text-sm">{state.workTypeDeleteError}</p> : null}

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button disabled={state.isDeletingWorkType} variant="outline">
              Отмена
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction
            asChild
            onClick={(event) => {
              event.preventDefault()
              void state.confirmDeleteWorkType()
            }}
          >
            <Button loading={state.isDeletingWorkType} variant="dangerOutline">
              {state.isDeletingWorkType ? 'Удаление...' : 'Удалить'}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
