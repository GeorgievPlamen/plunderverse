'use client'

import type * as React from 'react'
import { cn } from 'cn'
import { Progress as ProgressPrimitive } from 'radix-ui'

function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100
  const current =
    value != null && Number.isFinite(value)
      ? Math.min(limit, Math.max(0, value))
      : null

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={current}
      max={limit}
      getValueLabel={(amount, total) => `${amount} of ${total}`}
      className={cn(
        'relative h-2 w-full overflow-hidden rounded-full bg-surface-highest text-primary',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full rounded-full bg-current motion-safe:transition-[width] motion-safe:duration-180 data-[state=indeterminate]:bg-current/40 motion-safe:data-[state=indeterminate]:animate-pulse"
        style={{
          width: current === null ? '100%' : `${(current / limit) * 100}%`,
        }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
