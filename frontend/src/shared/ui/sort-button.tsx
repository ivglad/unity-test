import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

export type SortDirection = 'asc' | 'desc'

type SortButtonProps = {
  active: boolean
  direction: SortDirection
  children: ReactNode
  onClick: () => void
  className?: string
}

export function SortButton({ active, direction, children, onClick, className }: SortButtonProps) {
  const Icon = !active ? ArrowUpDown : direction === 'asc' ? ChevronUp : ChevronDown

  return (
    <button
      className={cn('text-app-muted inline-flex cursor-pointer items-center gap-1.5 font-medium', className)}
      type="button"
      onClick={onClick}
    >
      {children}
      <Icon className="h-3.5 w-3.5" />
    </button>
  )
}
