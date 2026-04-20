import { PAGE_CONTENT } from '../ui-content'
import { useEntryDeleteDialog } from './use-entry-delete-dialog'
import { useEntryEditor } from './use-entry-editor'
import { useWorkJournalData } from './use-work-journal-data'
import { useWorkJournalFilters } from './use-work-journal-filters'
import { useWorkJournalNavigation } from './use-work-journal-navigation'
import { useWorkTypeDeleteDialog } from './use-work-type-delete-dialog'
import { useWorkTypeEditor } from './use-work-type-editor'

export function useWorkJournalModel() {
  const navigation = useWorkJournalNavigation()
  const filters = useWorkJournalFilters()

  const data = useWorkJournalData({
    journalSort: navigation.journalSort,
    directorySort: navigation.directorySort,
    filtersApplied: filters.filtersApplied,
  })

  const entryEditor = useEntryEditor({
    defaultWorkTypeId: data.defaultWorkTypeId,
    isSavingEntry: data.isSavingEntry,
    workTypes: data.workTypes,
    createEntry: data.createEntry,
    updateEntry: data.updateEntry,
  })

  const workTypeEditor = useWorkTypeEditor({
    isSavingWorkType: data.isSavingWorkType,
    createWorkType: data.createWorkType,
    updateWorkType: data.updateWorkType,
  })

  const entryDeleteDialog = useEntryDeleteDialog({
    isDeletingEntry: data.isDeletingEntry,
    deleteEntry: data.deleteEntry,
  })

  const workTypeDeleteDialog = useWorkTypeDeleteDialog({
    isDeletingWorkType: data.isDeletingWorkType,
    deleteWorkType: data.deleteWorkType,
  })

  return {
    ...navigation,
    ...filters,
    ...data,
    ...entryEditor,
    ...workTypeEditor,
    ...entryDeleteDialog,
    ...workTypeDeleteDialog,
    pageContent: PAGE_CONTENT[navigation.page],
  }
}
