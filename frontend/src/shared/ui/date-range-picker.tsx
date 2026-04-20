import { CalendarDays } from 'lucide-react'
import { useMemo } from 'react'
import type { DateRange } from 'react-day-picker'
import { formatRuDateLocal, parseRuDateLocal } from '@/shared/lib/date'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/button'
import { Calendar } from '@/shared/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'

type DateRangePickerValue = {
  from: string
  to: string
}

type DateRangePickerProps = {
  className?: string
  disabled?: boolean
  id?: string
  invalid?: boolean
  onChange: (value: DateRangePickerValue) => void
  onFocus?: () => void
  placeholder: string
  value: DateRangePickerValue
  clearable?: boolean
}

const formatRangeLabel = (value: DateRangePickerValue): string => {
  const from = value.from.trim()
  const to = value.to.trim()

  if (from && to) {
    return `${from} — ${to}`
  }

  if (from) {
    return `${from} — ...`
  }

  if (to) {
    return `... — ${to}`
  }

  return ''
}

export function DateRangePicker({
  className,
  disabled,
  id,
  invalid = false,
  onChange,
  onFocus,
  placeholder,
  value,
  clearable = false,
}: DateRangePickerProps) {
  const selectedRange = useMemo<DateRange | undefined>(() => {
    const from = parseRuDateLocal(value.from)
    const to = parseRuDateLocal(value.to)
    if (!from && !to) {
      return undefined
    }

    return {
      from,
      to,
    }
  }, [value.from, value.to])

  const label = formatRangeLabel(value)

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
          <span className={cn('truncate text-left', !label && 'text-app-muted')}>{label || placeholder}</span>
          <CalendarDays className="text-app-muted h-4 w-4 shrink-0" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2">
        <Calendar
          defaultMonth={selectedRange?.from}
          mode="range"
          selected={selectedRange}
          onSelect={(nextRange) => {
            onChange({
              from: nextRange?.from ? formatRuDateLocal(nextRange.from) : '',
              to: nextRange?.to ? formatRuDateLocal(nextRange.to) : '',
            })
          }}
        />
        {clearable ? (
          <div className="pt-1">
            <Button
              className="w-full"
              type="button"
              variant="outline"
              onClick={() => {
                onChange({ from: '', to: '' })
              }}
            >
              Очистить период
            </Button>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}
