import { X } from 'lucide-react'
import type { ComponentProps } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cn } from '@/shared/lib/cn'

export function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

export function DialogTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

export function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

export function DialogContent({ className, children, ...props }: ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="bg-app-overlay fixed inset-0 z-40 backdrop-blur-[2px] transition-[opacity] duration-[var(--app-motion-base)] ease-[var(--app-motion-ease)] data-[state=closed]:opacity-0 data-[state=open]:opacity-100"
        data-slot="dialog-overlay"
      />
      <DialogPrimitive.Content
        className={cn(
          'bg-app-surface-elevated border-app fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 gap-4 border p-5 shadow-2xl transition-[opacity,transform] duration-[var(--app-motion-base)] ease-[var(--app-motion-ease)] outline-none data-[state=closed]:translate-y-[-48%] data-[state=closed]:scale-[0.98] data-[state=closed]:opacity-0 data-[state=open]:translate-y-[-50%] data-[state=open]:scale-100 data-[state=open]:opacity-100 md:p-6',
          'rounded-app-lg',
          className,
        )}
        data-slot="dialog-content"
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="text-app-muted border-app hover:bg-app-surface-subtle rounded-app-lg absolute top-3 right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center border transition-colors focus-visible:ring-2 focus-visible:ring-[var(--app-color-primary)] focus-visible:outline-none">
          <X className="h-4 w-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-1.5', className)} data-slot="dialog-header" {...props} />
}

export function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      data-slot="dialog-footer"
      {...props}
    />
  )
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title className={cn('text-xl font-semibold', className)} data-slot="dialog-title" {...props} />
  )
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={cn('text-app-muted text-sm', className)}
      data-slot="dialog-description"
      {...props}
    />
  )
}
