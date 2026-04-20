import type { InputHTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'border-app bg-app-surface text-app-foreground rounded-app-md w-full border px-3 py-2 text-sm transition-[border-color,box-shadow,background-color,opacity] outline-none placeholder:text-[var(--app-color-muted)] hover:border-[var(--app-color-border-strong)] focus-visible:border-[var(--app-color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--app-color-primary)] disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-[var(--app-color-danger)] aria-invalid:ring-2 aria-invalid:ring-[var(--app-color-danger)]',
        className,
      )}
      {...props}
    />
  )
}
