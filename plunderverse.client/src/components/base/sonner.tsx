'use client'

import {
  CircleCheckIcon,
  InfoIcon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react'
import { Toaster as Sonner } from 'sonner'
import type { ToasterProps } from 'sonner'
import { Spinner } from '#/components/base/spinner'
import { useIsMobile } from '#/hooks/use-mobile'

function Toaster({
  toastOptions,
  icons,
  style,
  ...props
}: Omit<ToasterProps, 'theme'>) {
  const isMobile = useIsMobile()

  return (
    <Sonner
      position={isMobile ? 'top-center' : 'bottom-right'}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon aria-hidden className="size-4 text-success" />
        ),
        info: <InfoIcon aria-hidden className="size-4 text-info" />,
        warning: <TriangleAlertIcon aria-hidden className="size-4" />,
        error: <OctagonXIcon aria-hidden className="size-4" />,
        loading: <Spinner aria-hidden className="size-4" />,
        ...icons,
      }}
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast:
            'px-3! py-2! font-sans shadow-none! focus-visible:outline-2! focus-visible:outline-ring!',
          success: 'border-success/50!',
          warning: 'border-warning/60! text-warning!',
          error: 'border-destructive/60! text-destructive!',
          info: 'text-muted-foreground!',
          description: 'text-muted-foreground!',
          ...toastOptions?.classNames,
        },
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
          ...style,
        } as React.CSSProperties
      }
      {...props}
      theme="dark"
    />
  )
}

export { Toaster }
