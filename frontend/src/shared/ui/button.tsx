import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

const buttonVariants = cva(
  'rounded-app-md inline-flex origin-center cursor-pointer items-center justify-center gap-2 border text-sm font-medium transition-[background-color,border-color,color,box-shadow,transform,opacity] outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--app-color-canvas)] active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55',
  {
    variants: {
      variant: {
        primary:
          'bg-app-primary text-app-primary-foreground hover:bg-app-primary-hover border-transparent focus-visible:ring-[var(--app-color-primary)] active:bg-[color-mix(in_srgb,var(--app-color-primary-hover)_84%,black)]',
        secondary:
          'border-app bg-app-surface-elevated text-app-foreground hover:bg-app-surface-subtle focus-visible:ring-[var(--app-color-primary)] active:bg-[color-mix(in_srgb,var(--app-color-surface-subtle)_84%,black)]',
        ghost:
          'text-app-foreground hover:bg-app-surface-subtle border-transparent bg-transparent focus-visible:ring-[var(--app-color-primary)] active:bg-[color-mix(in_srgb,var(--app-color-surface-subtle)_84%,black)]',
        danger:
          'bg-app-danger text-app-primary-foreground hover:bg-app-danger-hover border-transparent focus-visible:ring-[var(--app-color-danger)] active:bg-[color-mix(in_srgb,var(--app-color-danger-hover)_84%,black)]',
        dangerOutline:
          'text-app-danger border-[var(--app-color-danger)] bg-transparent hover:bg-[var(--app-color-danger-soft)] focus-visible:ring-[var(--app-color-danger)] active:bg-[color-mix(in_srgb,var(--app-color-danger-soft)_70%,black)]',
        outline:
          'border-app text-app-foreground hover:bg-app-surface-subtle bg-transparent focus-visible:ring-[var(--app-color-primary)] active:bg-[color-mix(in_srgb,var(--app-color-surface-subtle)_84%,black)]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3 py-2 text-xs',
        xs: 'h-8 px-2.5 py-1.5 text-xs',
        table: 'h-7 px-2 text-[11px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    loading?: boolean
  }

export function Button({
  asChild = false,
  className,
  loading = false,
  size,
  variant,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      aria-busy={loading}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      {...props}
    >
      {children}
    </Comp>
  )
}
