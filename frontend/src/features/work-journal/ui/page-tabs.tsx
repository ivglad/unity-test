import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/button'
import { UI_TEXT } from '../ui-content'
import type { Page } from '../view-types'

type PageTabsProps = {
  page: Page
  onPageChange: (page: Page) => void
}

export function PageTabs({ page, onPageChange }: PageTabsProps) {
  return (
    <div className="flex w-full flex-wrap gap-1 rounded-full p-1.5 sm:w-fit sm:flex-nowrap">
      <Button
        className={cn('h-10 rounded-full px-4 text-sm max-sm:px-3', page !== 'journal' ? 'text-app-muted' : '')}
        variant={page === 'journal' ? 'primary' : 'ghost'}
        onClick={() => onPageChange('journal')}
      >
        {UI_TEXT.pageJournal}
      </Button>
      <Button
        className={cn('h-10 rounded-full px-4 text-sm max-sm:px-3', page !== 'directories' ? 'text-app-muted' : '')}
        variant={page === 'directories' ? 'primary' : 'ghost'}
        onClick={() => onPageChange('directories')}
      >
        {UI_TEXT.pageDirectories}
      </Button>
    </div>
  )
}
