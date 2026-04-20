import { UI_TEXT } from '../ui-content'
import { InlineErrorBadge } from './inline-error-badge'
import { useWorkJournal } from '@/features/work-journal/context'
import { Button } from '@/shared/ui/button'
import { DatePicker } from '@/shared/ui/date-picker'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'

function EntryDateField() {
  const state = useWorkJournal()

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="entry-work-date">Дата выполнения</Label>
      <div className="relative">
        <DatePicker
          className={state.entryFormErrors.workDate ? 'pr-28' : ''}
          id="entry-work-date"
          invalid={Boolean(state.entryFormErrors.workDate)}
          placeholder={UI_TEXT.datePlaceholder}
          value={state.entryForm.workDate}
          onChange={(value) => state.setEntryField('workDate', value)}
          onFocus={() => state.clearEntryFieldError('workDate')}
        />
        <InlineErrorBadge message={state.entryFormErrors.workDate} />
      </div>
    </div>
  )
}

function EntryWorkTypeField() {
  const state = useWorkJournal()

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="entry-work-type">Вид работ</Label>
      <Select
        disabled={state.isWorkTypesLoading || state.workTypes.length === 0}
        value={state.entryForm.workTypeId || state.defaultWorkTypeId}
        onValueChange={(value) => state.setEntryField('workTypeId', value)}
      >
        <div className="relative">
          <SelectTrigger
            aria-invalid={Boolean(state.entryFormErrors.workTypeId)}
            className={state.entryFormErrors.workTypeId ? 'pr-28' : ''}
            id="entry-work-type"
            onFocus={() => state.clearEntryFieldError('workTypeId')}
          >
            <SelectValue placeholder="Выберите вид работ" />
          </SelectTrigger>
          <InlineErrorBadge message={state.entryFormErrors.workTypeId} />
        </div>
        <SelectContent>
          {state.workTypes.map((workType) => (
            <SelectItem key={workType.id} value={workType.id}>
              {workType.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function EntryVolumeField() {
  const state = useWorkJournal()

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="entry-volume">Объём</Label>
      <div className="relative">
        <Input
          aria-invalid={Boolean(state.entryFormErrors.volume)}
          className={state.entryFormErrors.volume ? 'pr-28' : ''}
          id="entry-volume"
          inputMode="decimal"
          placeholder="Например, 24.5"
          value={state.entryForm.volume}
          onChange={(event) => state.setEntryField('volume', event.target.value)}
          onFocus={() => state.clearEntryFieldError('volume')}
        />
        <InlineErrorBadge message={state.entryFormErrors.volume} />
      </div>
      <p className="text-app-muted text-xs">Единица: {state.selectedWorkType?.unit ?? '—'}</p>
    </div>
  )
}

function EntryPerformerField() {
  const state = useWorkJournal()

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="entry-performer">Исполнитель</Label>
      <div className="relative">
        <Input
          aria-invalid={Boolean(state.entryFormErrors.performerFullName)}
          className={state.entryFormErrors.performerFullName ? 'pr-28' : ''}
          id="entry-performer"
          maxLength={160}
          placeholder="ФИО исполнителя"
          value={state.entryForm.performerFullName}
          onChange={(event) => state.setEntryField('performerFullName', event.target.value)}
          onFocus={() => state.clearEntryFieldError('performerFullName')}
        />
        <InlineErrorBadge message={state.entryFormErrors.performerFullName} />
      </div>
    </div>
  )
}

function EntryEditorForm() {
  const state = useWorkJournal()

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        void state.submitEntryForm(event)
      }}
    >
      <EntryDateField />
      <EntryWorkTypeField />
      <EntryVolumeField />
      <EntryPerformerField />

      {state.entryFormErrors.root ? <p className="text-app-danger text-sm">{state.entryFormErrors.root}</p> : null}

      <DialogFooter>
        <Button type="button" variant="outline" onClick={() => state.closeEntryDialog(false)}>
          Отменить
        </Button>
        <Button loading={state.isSavingEntry} type="submit">
          {state.isSavingEntry ? 'Сохранение...' : state.editingEntryId ? 'Сохранить изменения' : 'Добавить запись'}
        </Button>
      </DialogFooter>
    </form>
  )
}

export function EntryEditorDialog() {
  const state = useWorkJournal()

  return (
    <Dialog open={state.isEntryEditorOpen} onOpenChange={state.closeEntryDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{state.editingEntryId ? 'Редактировать запись' : 'Добавить запись'}</DialogTitle>
          <DialogDescription>Все поля обязательны, формат даты ДД.ММ.ГГГГ</DialogDescription>
        </DialogHeader>

        <EntryEditorForm />
      </DialogContent>
    </Dialog>
  )
}
