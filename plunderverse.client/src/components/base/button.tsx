import type * as React from 'react'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'

import { Spinner } from '#/components/base/spinner'

const secondary =
  'border-border bg-surface text-foreground hover:border-primary hover:bg-surface-high focus-visible:border-primary active:bg-surface-highest'

const buttonVariants = cva(
  "button-label inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded border border-transparent text-center wrap-anywhere transition-colors duration-90 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 data-loading:pointer-events-none data-loading:opacity-80 data-loading:[&>svg:not([data-slot=spinner])]:hidden aria-invalid:border-destructive aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-hover motion-safe:active:scale-[0.98]',
        destructive:
          'border-destructive/50 bg-destructive/15 text-destructive hover:bg-destructive hover:text-destructive-foreground focus-visible:ring-destructive active:bg-destructive active:text-destructive-foreground motion-safe:active:scale-[0.98]',
        outline: secondary,
        secondary,
        ghost:
          'text-muted-foreground hover:bg-surface hover:text-foreground focus-visible:text-foreground active:bg-surface-high',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'px-4 py-[7px]',
        xs: "gap-1 px-2 py-[3px] text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: 'gap-1.5 px-3 py-[5px]',
        lg: 'px-6 py-[11px]',
        icon: 'size-9 shrink-0',
        'icon-xs': "size-6 shrink-0 [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-8 shrink-0',
        'icon-lg': 'size-11 shrink-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    loading?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'
  const unavailable = loading || disabled

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={unavailable}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
      aria-disabled={asChild && unavailable ? true : props['aria-disabled']}
      onClickCapture={
        asChild && unavailable ? blockActivation : props.onClickCapture
      }
    >
      {loading && <Spinner aria-hidden className="size-4 text-current" />}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  )
}

// A slotted link does not honor the native button's disabled attribute.
function blockActivation(event: React.MouseEvent) {
  event.preventDefault()
  event.stopPropagation()
}

export { Button, buttonVariants }
