import { cn } from 'cn'
import { Loader2Icon } from 'lucide-react'

function Spinner({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn(
        'size-4.5 shrink-0 text-primary motion-safe:animate-spin',
        className,
      )}
      {...props}
    />
  )
}

export { Spinner }
