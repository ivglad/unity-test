import { WorkJournalProvider, useWorkJournal } from '@/features/work-journal/context'
import { EntryDeleteDialog } from '@/features/work-journal/ui/entry-delete-dialog'
import { EntryEditorDialog } from '@/features/work-journal/ui/entry-editor-dialog'
import { PageTabs } from '@/features/work-journal/ui/page-tabs'
import { WorkTypeDeleteDialog } from '@/features/work-journal/ui/work-type-delete-dialog'
import { WorkTypeEditorDialog } from '@/features/work-journal/ui/work-type-editor-dialog'
import { DirectoriesPage } from '@/pages/directories-page'
import { JournalPage } from '@/pages/journal-page'

function WorkJournalLayout() {
  const state = useWorkJournal()

  return (
    <main className="bg-app-canvas text-app-foreground min-h-screen">
      <header className="bg-app-surface sticky top-0 z-40 w-full backdrop-blur-xl">
        <div className="mx-auto w-full max-w-7xl px-4 py-3 md:px-8">
          <PageTabs page={state.page} onPageChange={state.setPage} />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 md:px-8 md:py-8">
        <div className="rounded-app-lg py-5">
          <h1 className="mb-1 text-xl font-semibold md:text-2xl">{state.pageContent.title}</h1>
          <p className="text-app-muted text-sm md:text-base">{state.pageContent.subtitle}</p>
        </div>

        {state.page === 'journal' ? <JournalPage /> : <DirectoriesPage />}
      </div>

      <EntryEditorDialog />
      <WorkTypeEditorDialog />
      <EntryDeleteDialog />
      <WorkTypeDeleteDialog />
    </main>
  )
}

export function App() {
  return (
    <WorkJournalProvider>
      <WorkJournalLayout />
    </WorkJournalProvider>
  )
}
