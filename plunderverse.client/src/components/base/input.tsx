import type * as React from 'react'
import { cn } from 'cn'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-10 w-full min-w-0 rounded border border-input bg-surface-lowest px-3 font-sans text-base text-foreground transition-colors duration-90 outline-none placeholder:text-muted-foreground max-md:data-[slot=input]:h-11 md:text-body-md data-[slot=input-group-control]:h-full',
        'file:inline-flex file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground',
        'read-only:cursor-default read-only:border-input/60 read-only:bg-surface read-only:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
