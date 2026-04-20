export const UI_TEXT = {
  pageJournal: 'Журнал работ',
  pageDirectories: 'Справочники',
  addEntry: 'Добавить запись',
  addWorkType: 'Добавить вид работ',
  saveFailedEntry: 'Не удалось сохранить запись',
  deleteFailedEntry: 'Не удалось удалить запись',
  saveFailedWorkType: 'Не удалось сохранить вид работ',
  deleteFailedWorkType: 'Не удалось удалить вид работ',
  loadEntriesFailed: 'Не удалось загрузить записи',
  loadDirectoriesFailed: 'Не удалось загрузить справочник',
  noEntries: 'Записей еще нет',
  noWorkTypes: 'Записей еще нет',
  datePlaceholder: 'дд.мм.гггг',
} as const

export const PAGE_CONTENT = {
  journal: {
    title: 'Журнал работ',
    subtitle: 'Учёт выполненных работ с фильтрацией и редактированием записей',
  },
  directories: {
    title: 'Справочники',
    subtitle: 'Управление видами работ и единицами измерения',
  },
} as const
