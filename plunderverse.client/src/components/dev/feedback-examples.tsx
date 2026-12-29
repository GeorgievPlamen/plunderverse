import {
  CircleCheck,
  Compass,
  Info,
  OctagonX,
  SearchX,
  TriangleAlert,
} from 'lucide-react'
import { toast } from 'sonner'

import { Alert, AlertDescription, AlertTitle } from '#/components/base/alert'
import { Button } from '#/components/base/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#/components/base/empty'
import { Skeleton } from '#/components/base/skeleton'
import { Toaster } from '#/components/base/sonner'

export function AlertExample() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Alert variant="info">
        <Info aria-hidden />
        <AlertTitle>Viewing an earlier turn</AlertTitle>
        <AlertDescription>
          Return to the latest turn to take an action.
        </AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheck aria-hidden />
        <AlertTitle>Campaign saved</AlertTitle>
        <AlertDescription>You can resume this turn from Home.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlert aria-hidden />
        <AlertTitle>Ship loan due tomorrow</AlertTitle>
        <AlertDescription>
          Your next installment is 500 credits.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <OctagonX aria-hidden />
        <AlertTitle>Connection lost</AlertTitle>
        <AlertDescription>
          Your last turn is safe. Reconnect to try again.
        </AlertDescription>
      </Alert>
    </div>
  )
}

export function EmptyExample() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Compass aria-hidden />
          </EmptyMedia>
          <EmptyTitle>No campaigns yet</EmptyTitle>
          <EmptyDescription>
            Choose a captain and a starting story to launch your first
            expedition.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            type="button"
            onClick={() => toast.info('Captain selection will open here.')}
          >
            Start New Adventure
          </Button>
        </EmptyContent>
      </Empty>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SearchX aria-hidden />
          </EmptyMedia>
          <EmptyTitle>No finished campaigns</EmptyTitle>
          <EmptyDescription>
            Completed adventures will appear here with their full turn history.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}

export function SkeletonExample() {
  return (
    <div
      role="status"
      className="flex items-center gap-4 rounded-md border bg-surface p-4"
    >
      <span className="sr-only">Loading campaign</span>
      <Skeleton className="size-14 shrink-0 rounded-full" />
      <div className="flex-1 space-y-3">
        <Skeleton className="h-4 w-3/4 max-w-64" />
        <Skeleton className="h-3 w-1/2 max-w-44 bg-surface-high" />
      </div>
      <Skeleton className="hidden h-9 w-24 sm:block" />
    </div>
  )
}

function previewSave() {
  toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
    loading: 'Saving campaign…',
    success: 'Campaign saved.',
  })
}

export function ToasterExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <Toaster />
      <Button
        type="button"
        variant="outline"
        onClick={() => toast.info('Viewing turn 12.')}
      >
        <Info aria-hidden className="text-info" /> Info
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => toast.success('Campaign saved.')}
      >
        <CircleCheck aria-hidden className="text-success" /> Success
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => toast.warning('Ship loan due tomorrow.')}
      >
        <TriangleAlert aria-hidden className="text-warning" /> Warning
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => toast.error('Connection lost.')}
      >
        <OctagonX aria-hidden className="text-destructive" /> Error
      </Button>
      <Button type="button" variant="outline" onClick={previewSave}>
        Loading to success
      </Button>
    </div>
  )
}
