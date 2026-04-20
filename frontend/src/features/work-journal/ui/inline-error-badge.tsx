type InlineErrorBadgeProps = {
  message?: string
}

export function InlineErrorBadge({ message }: InlineErrorBadgeProps) {
  if (!message) {
    return null
  }

  return (
    <span className="bg-app-danger-soft text-app-danger pointer-events-none absolute top-1/2 right-2 max-w-48 -translate-y-1/2 truncate rounded-full px-2 py-0.5 text-xs font-medium">
      {message}
    </span>
  )
}
