import { useState } from 'react'
import {
  Backpack,
  Bolt,
  FileText,
  Radio,
  Shield,
  Trash2,
  TriangleAlert,
  Wrench,
} from 'lucide-react'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '#/components/base/alert-dialog'
import { Button } from '#/components/base/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/base/dialog'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#/components/base/sheet'

export function DialogExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">
            <Radio aria-hidden /> Standard dialog
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Incoming transmission</DialogTitle>
            <DialogDescription>Kestrel-9 · Emergency channel</DialogDescription>
          </DialogHeader>
          <p>
            “If you can hear us, keep your engines running. The docking clamps
            have a mind of their own.”
          </p>
          <DialogFooter>
            <DialogClose asChild>
              <Button>Acknowledge</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">
            <FileText aria-hidden /> Large dialog
          </Button>
        </DialogTrigger>
        <DialogContent size="lg">
          <DialogHeader>
            <DialogTitle>Recovered flight log</DialogTitle>
            <DialogDescription>
              Kestrel-9 · Final three entries
            </DialogDescription>
          </DialogHeader>
          <dl className="space-y-4">
            <div>
              <dt className="font-mono text-label-sm text-primary">13:20</dt>
              <dd>
                The freighter has been drifting for six years. Someone on board
                just requested permission to dock with us.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-label-sm text-primary">13:41</dt>
              <dd>
                We declined. The docking clamps closed anyway. The chief
                engineer has gone outside to negotiate with them.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-label-sm text-primary">14:05</dt>
              <dd>
                The clamps released us the moment we switched off the engines.
                Now the freighter is sending a bill for six years of parking.
              </dd>
            </div>
          </dl>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function AlertDialogExample() {
  const [result, setResult] = useState('')

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" onClick={() => setResult('')}>
            <Trash2 aria-hidden /> Delete campaign
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="border-destructive">
          <AlertDialogHeader>
            <AlertDialogMedia className="text-destructive">
              <TriangleAlert aria-hidden />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete campaign?</AlertDialogTitle>
            <AlertDialogDescription>
              Deleting Outer Rim Debt permanently removes its saved progress and
              turn history.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setResult('Cancelled.')}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() =>
                setResult('Confirmed in preview. No data was deleted.')
              }
            >
              Delete campaign
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p role="status" className="text-sm text-muted-foreground">
        {result || 'Preview only. No campaign will be deleted.'}
      </p>
    </div>
  )
}

const items = [
  {
    icon: Shield,
    name: 'Reinforced jacket',
    detail: 'A salvager’s jacket lined with flexible armor.',
  },
  {
    icon: Bolt,
    name: 'Power cell',
    detail: 'Enough charge to wake a dormant console.',
  },
  {
    icon: Wrench,
    name: 'Emergency toolkit',
    detail: 'Includes one very persuasive wrench.',
  },
]

export function SheetExample() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">
          <Backpack aria-hidden /> View inventory
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Inventory</SheetTitle>
          <SheetDescription>Vex Vance · {items.length} items</SheetDescription>
        </SheetHeader>
        <ul className="space-y-4 px-4">
          {items.map(({ icon: Icon, name, detail }) => (
            <li key={name} className="flex items-start gap-3">
              <Icon
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-primary"
              />
              <div>
                <p className="font-display text-title-md">{name}</p>
                <p className="text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="secondary">Close inventory</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
