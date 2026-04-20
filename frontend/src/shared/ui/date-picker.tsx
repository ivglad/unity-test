import { CalendarDays } from 'lucide-react'
import { useMemo } from 'react'
import { formatRuDateLocal, parseRuDateLocal } from '@/shared/lib/date'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/button'
import { Calendar } from '@/shared/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'

type DatePickerProps = {
  className?: string
  disabled?: boolean
  id?: string
  invalid?: boolean
  onChange: (value: string) => void
  onFocus?: () => void
  placeholder: string
  value: string
  clearable?: boolean
}

export function DatePicker({
  className,
  disabled,
  id,
  invalid = false,
  onChange,
  onFocus,
  placeholder,
  value,
  clearable = false,
}: DatePickerProps) {
  const selectedDate = useMemo(() => parseRuDateLocal(value), [value])

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          aria-invalid={invalid}
          className={cn(
            'border-app bg-app-surface text-app-foreground rounded-app-md flex h-10 w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-sm transition-[border-color,box-shadow,background-color,opacity] outline-none hover:border-[var(--app-color-border-strong)] focus-visible:border-[var(--app-color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--app-color-primary)] disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-[var(--app-color-danger)] aria-invalid:ring-2 aria-invalid:ring-[var(--app-color-danger)]',
            className,
          )}
          disabled={disabled}
          id={id}
          type="button"
          onFocus={onFocus}
        >
          <span className={cn('truncate text-left', !value && 'text-app-muted')}>{value || placeholder}</span>
          <CalendarDays className="text-app-muted h-4 w-4 shrink-0" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            if (!date) {
              return
            }

            onChange(formatRuDateLocal(date))
          }}
        />
        {clearable ? (
          <div className="pt-1">
            <Button
              className="w-full"
              type="button"
              variant="outline"
              onClick={() => {
                onChange('')
              }}
            >
              Очистить дату
            </Button>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}
