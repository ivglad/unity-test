import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import type { ComponentProps } from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { cn } from '@/shared/lib/cn'

export function Select(props: ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

export function SelectValue(props: ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

export function SelectTrigger({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        'border-app bg-app-surface text-app-foreground rounded-app-md flex h-10 w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-sm transition-[border-color,box-shadow,background-color,opacity] outline-none hover:border-[var(--app-color-border-strong)] focus-visible:border-[var(--app-color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--app-color-primary)] disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-[var(--app-color-danger)] aria-invalid:ring-2 aria-invalid:ring-[var(--app-color-danger)] data-[placeholder]:text-[var(--app-color-muted)]',
        className,
      )}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="text-app-muted h-4 w-4" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  ...props
}: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        className={cn(
          'border-app bg-app-surface-elevated text-app-foreground shadow-app rounded-app-md z-50 max-h-72 min-w-[9rem] overflow-hidden border transition-[opacity,transform] duration-[var(--app-motion-fast)] ease-[var(--app-motion-ease)] data-[state=closed]:-translate-y-1 data-[state=closed]:scale-[0.98] data-[state=closed]:opacity-0 data-[state=open]:translate-y-0 data-[state=open]:scale-100 data-[state=open]:opacity-100',
          className,
        )}
        data-slot="select-content"
        position={position}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="text-app-muted flex items-center justify-center py-1">
          <ChevronUp className="h-4 w-4" />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport
          className={cn(
            'p-1',
            position === 'popper'
              ? 'w-[var(--radix-select-trigger-width)] min-w-[var(--radix-select-trigger-width)]'
              : '',
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="text-app-muted flex items-center justify-center py-1">
          <ChevronDown className="h-4 w-4" />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

export function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'focus:bg-app-surface-subtle hover:bg-app-surface-subtle data-[state=checked]:bg-app-primary-soft data-[state=checked]:text-app-foreground relative flex w-full cursor-pointer items-center rounded-md py-2 pr-8 pl-2 text-sm transition-[background-color,opacity] outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      data-slot="select-item"
      {...props}
    >
      <span className="absolute right-2 flex h-4 w-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="h-4 w-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

export function SelectLabel({ className, ...props }: ComponentProps<typeof SelectPrimitive.Label>) {
  return <SelectPrimitive.Label className={cn('text-app-muted px-2 py-1 text-xs', className)} {...props} />
}
