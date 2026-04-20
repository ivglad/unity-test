import { ru } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ComponentProps } from 'react'
import { DayPicker } from 'react-day-picker'
import { cn } from '@/shared/lib/cn'

type CalendarProps = ComponentProps<typeof DayPicker>

export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      className={cn('text-app-foreground p-1', className)}
      classNames={{
        months: 'relative flex flex-col gap-0',
        month: 'space-y-0',
        month_caption:
          'pointer-events-none relative z-0 flex h-9 items-center justify-center whitespace-nowrap px-10 text-sm leading-none font-semibold',
        caption_label: 'text-sm leading-none font-semibold',
        nav: 'absolute inset-x-0 top-0 z-10 flex h-9 items-center justify-between',
        button_previous:
          'rounded-app-md inline-flex h-9 w-9 origin-center cursor-pointer items-center justify-center p-0 text-sm font-medium outline-none transition-[background-color,border-color,color,box-shadow,transform,opacity] hover:bg-[var(--app-color-surface-subtle)] focus-visible:ring-2 focus-visible:ring-[var(--app-color-primary)] active:scale-[0.98]',
        button_next:
          'rounded-app-md inline-flex h-9 w-9 origin-center cursor-pointer items-center justify-center p-0 text-sm font-medium outline-none transition-[background-color,border-color,color,box-shadow,transform,opacity] hover:bg-[var(--app-color-surface-subtle)] focus-visible:ring-2 focus-visible:ring-[var(--app-color-primary)] active:scale-[0.98]',
        month_grid: 'mt-3 w-full border-collapse',
        weekdays: 'grid grid-cols-7 gap-1',
        weekday: 'text-app-muted flex h-8 items-center justify-center text-xs font-medium',
        week: 'mt-1 grid grid-cols-7 gap-1',
        day: 'flex h-8 w-8 items-center justify-center p-0',
        day_button:
          'rounded-app-md inline-flex h-8 w-8 origin-center cursor-pointer items-center justify-center p-0 text-sm font-normal outline-none transition-[background-color,border-color,color,box-shadow,transform,opacity] hover:bg-[var(--app-color-surface-subtle)] focus-visible:ring-2 focus-visible:ring-[var(--app-color-primary)] active:scale-[0.98]',
        selected:
          'bg-app-primary text-app-primary-foreground hover:bg-app-primary-hover focus:bg-app-primary-hover rounded-app-md',
        today: 'border-app-strong rounded-app-md border',
        outside: 'text-app-muted opacity-50',
        disabled: 'text-app-muted opacity-35',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ className, orientation, ...componentProps }) => {
          if (orientation === 'left') {
            return <ChevronLeft className={cn('h-4 w-4', className)} {...componentProps} />
          }

          return <ChevronRight className={cn('h-4 w-4', className)} {...componentProps} />
        },
      }}
      locale={ru}
      showOutsideDays={showOutsideDays}
      {...props}
    />
  )
}
