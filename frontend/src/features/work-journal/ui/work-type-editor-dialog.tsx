import { InlineErrorBadge } from './inline-error-badge'
import { useWorkJournal } from '@/features/work-journal/context'
import { Button } from '@/shared/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'

export function WorkTypeEditorDialog() {
  const state = useWorkJournal()

  return (
    <Dialog open={state.isWorkTypeEditorOpen} onOpenChange={state.closeWorkTypeDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{state.editingWorkType ? 'Редактировать вид работ' : 'Добавить вид работ'}</DialogTitle>
          <DialogDescription>Значения будут доступны в форме журнала</DialogDescription>
        </DialogHeader>

        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            void state.submitWorkTypeForm(event)
          }}
        >
          <div className="flex flex-col gap-1">
            <Label htmlFor="work-type-name">Название</Label>
            <div className="relative">
              <Input
                aria-invalid={Boolean(state.workTypeFormErrors.name)}
                className={state.workTypeFormErrors.name ? 'pr-28' : ''}
                id="work-type-name"
                maxLength={120}
                placeholder="Например, Армирование"
                value={state.workTypeForm.name}
                onChange={(event) => state.setWorkTypeField('name', event.target.value)}
                onFocus={() => state.clearWorkTypeFieldError('name')}
              />
              <InlineErrorBadge message={state.workTypeFormErrors.name} />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="work-type-unit">Единица</Label>
            <div className="relative">
              <Input
                aria-invalid={Boolean(state.workTypeFormErrors.unit)}
                className={state.workTypeFormErrors.unit ? 'pr-28' : ''}
                id="work-type-unit"
                maxLength={24}
                placeholder="Например, т"
                value={state.workTypeForm.unit}
                onChange={(event) => state.setWorkTypeField('unit', event.target.value)}
                onFocus={() => state.clearWorkTypeFieldError('unit')}
              />
              <InlineErrorBadge message={state.workTypeFormErrors.unit} />
            </div>
          </div>

          {state.workTypeFormErrors.root ? (
            <p className="text-app-danger text-sm">{state.workTypeFormErrors.root}</p>
          ) : null}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => state.closeWorkTypeDialog(false)}>
              Отменить
            </Button>
            <Button loading={state.isSavingWorkType} type="submit">
              {state.isSavingWorkType ? 'Сохранение...' : state.editingWorkType ? 'Сохранить изменения' : 'Добавить'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
