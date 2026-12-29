import { useState } from 'react'
import {
  ArrowRight,
  CircleCheck,
  CircleHelp,
  Pencil,
  Timer,
  Trash2,
  X,
} from 'lucide-react'

import { Badge } from '#/components/base/badge'
import { Button } from '#/components/base/button'
import { Spinner } from '#/components/base/spinner'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '#/components/base/tooltip'

const sizes = [
  ['xs', 'icon-xs', 'Extra small'],
  ['sm', 'icon-sm', 'Small'],
  ['default', 'icon', 'Default'],
  ['lg', 'icon-lg', 'Large'],
] as const

export function ButtonExample() {
  const [state, setState] = useState('Ready')
  const [lastAction, setLastAction] = useState('')
  const preview = {
    type: 'button',
    loading: state === 'Loading',
    disabled: state === 'Disabled',
  } as const

  return (
    <div className="space-y-5">
      <fieldset className="flex flex-wrap gap-x-5 gap-y-2">
        <legend className="sr-only">Button state</legend>
        {['Ready', 'Disabled', 'Loading'].map((value) => (
          <label
            key={value}
            className="flex cursor-pointer items-center gap-2 text-label-lg"
          >
            <input
              type="radio"
              name="button-preview-state"
              value={value}
              checked={state === value}
              onChange={() => {
                setState(value)
                setLastAction('')
              }}
              className="size-4 accent-primary"
            />
            {value}
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap items-center gap-3">
        <Button {...preview} onClick={() => setLastAction('Continue')}>
          Continue <ArrowRight aria-hidden />
        </Button>
        <Button
          {...preview}
          variant="secondary"
          onClick={() => setLastAction('Edit captain')}
        >
          <Pencil aria-hidden /> Edit captain
        </Button>
        <Button
          {...preview}
          variant="ghost"
          onClick={() => setLastAction('Sign in')}
        >
          Sign in
        </Button>
        <Button
          {...preview}
          variant="destructive"
          onClick={() => setLastAction('Delete')}
        >
          <Trash2 aria-hidden /> Delete
        </Button>
        <Button
          {...preview}
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={() => setLastAction('Close')}
        >
          <X aria-hidden />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t pt-4">
        {sizes.map(([size, iconSize, label]) => (
          <div key={size} className="flex items-center gap-1">
            <Button
              {...preview}
              variant="outline"
              size={size}
              onClick={() => setLastAction(label)}
            >
              {label}
            </Button>
            <Button
              {...preview}
              variant="ghost"
              size={iconSize}
              aria-label={`Help (${label})`}
              onClick={() => setLastAction(`Help (${label})`)}
            >
              <CircleHelp aria-hidden />
            </Button>
          </div>
        ))}
      </div>
      <Button
        asChild
        variant="link"
        loading={preview.loading}
        disabled={preview.disabled}
      >
        <a href="#control-toaster">
          Jump to notification examples <ArrowRight aria-hidden />
        </a>
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {lastAction
          ? `Previewed “${lastAction}”.`
          : 'Choose a state to preview the controls.'}
      </p>
    </div>
  )
}

export function SpinnerExample() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Spinner aria-label="Loading campaign" />
      <div
        className="flex items-center gap-2 text-muted-foreground"
        role="status"
      >
        <Spinner aria-hidden className="size-5" />
        Updating scene art…
      </div>
      <Button loading>Saving</Button>
    </div>
  )
}

export function BadgeExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>
        <CircleCheck aria-hidden /> Active
      </Badge>
      <Badge variant="secondary">Finished</Badge>
      <Badge variant="warning">
        <Timer aria-hidden /> Loan due
      </Badge>
      <Badge variant="destructive">Overdue</Badge>
      <Badge variant="outline">Personal</Badge>
      <span className="inline-flex items-center gap-2 text-sm">
        Level up <Badge variant="count">+1</Badge>
      </span>
    </div>
  )
}

export function TooltipExample() {
  const [open, setOpen] = useState(false)

  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-3">
        <Tooltip open={open} onOpenChange={setOpen}>
          <TooltipTrigger
            asChild
            onClick={(event) => {
              event.preventDefault()
              setOpen(true)
            }}
          >
            <Button variant="secondary" type="button">
              Dexterity <CircleHelp aria-hidden />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            Dexterity helps with agility and piloting.
          </TooltipContent>
        </Tooltip>
        <p className="text-sm text-muted-foreground">
          Hover, focus or tap for details.
        </p>
      </div>
    </TooltipProvider>
  )
}
