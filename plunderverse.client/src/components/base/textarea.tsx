import type * as React from 'react'
import { cn } from 'cn'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'block min-h-16 w-full min-w-0 resize-y rounded border border-input bg-surface-lowest px-3 py-2 font-sans text-base wrap-anywhere text-foreground transition-colors duration-90 outline-none placeholder:text-muted-foreground md:text-body-md',
        'read-only:cursor-default read-only:border-input/60 read-only:bg-surface read-only:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
