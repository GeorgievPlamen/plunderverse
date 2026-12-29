import { createFileRoute } from '@tanstack/react-router'
import { BookOpen, Compass, Dices, Image, Rocket } from 'lucide-react'
import { lazy, Suspense } from 'react'
import type { ReactElement } from 'react'

import bridge from '#/assets/bridge.webp'
import { Button } from '#/components/base/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '#/components/base/dialog'

export const Route = createFileRoute('/')({ component: Home })

const ComponentCatalog = import.meta.env.DEV
  ? lazy(async () => {
      const catalog = await import('#/components/dev/component-catalog')
      return { default: catalog.ComponentCatalog }
    })
  : null

const features = [
  { icon: Dices, label: '2d6 Skill Checks' },
  { icon: Image, label: 'Dynamic Scene Art' },
  { icon: BookOpen, label: 'Open Narrative' },
]
2
function Home() {
  return (
    <>
      <HomeMockup />
      {ComponentCatalog && (
        <Suspense fallback={null}>
          <ComponentCatalog />
        </Suspense>
      )}
    </>
  )
}

function HomeMockup() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col gap-6 p-4 sm:gap-8 sm:px-page-margin sm:py-6">
      <header className="flex items-center justify-between gap-2 border-b pb-3 sm:pb-4">
        <div className="flex items-center gap-2 sm:gap-4">
          <Rocket aria-hidden className="size-5 text-primary sm:size-6" />
          <div className="font-display">
            <p className="text-title-md sm:text-headline-md">Plunderverse</p>
            <p className="hidden text-label-sm text-muted-foreground uppercase sm:block">
              AI-powered sci-fi RPG
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Preview
            title="Sign In"
            description="Sign in to pick up a saved campaign."
          >
            <Button variant="outline" className="h-10 px-2 sm:px-4">
              Sign In
            </Button>
          </Preview>
          <Preview
            title="Register"
            description="Create an account to save your captain and campaign progress."
          >
            <Button className="h-10 px-2 sm:px-4">Register</Button>
          </Preview>
        </div>
      </header>

      <main className="grid gap-6 lg:my-auto lg:grid-cols-12 lg:gap-8">
        <section className="flex flex-col gap-4 lg:col-span-7 lg:gap-6">
          <img
            src={bridge}
            alt="A captain looks through the cracked bridge window at an asteroid field and a golden nebula."
            width={1376}
            height={768}
            className="aspect-video w-full rounded-md border object-cover lg:h-[clamp(20rem,48vh,32rem)]"
          />
          <div className="space-y-2">
            <h1 className="text-display-lg-mobile text-balance sm:text-display-lg">
              Your ship. Your choices. An endless frontier.
            </h1>
            <p className="max-w-prose text-pretty text-muted-foreground sm:text-body-lg">
              Command a spaceship, explore unknown systems and shape your own
              adventure in a universe guided by an AI Game Master.
            </p>
          </div>
        </section>

        <aside
          aria-labelledby="launch-title"
          className="flex flex-col justify-between gap-6 rounded-md border bg-card p-4 sm:p-6 lg:col-span-5"
        >
          <div className="space-y-6">
            <div className="space-y-1">
              <p className="font-display text-label-sm text-primary uppercase">
                Bridge Terminal
              </p>
              <h2 id="launch-title" className="text-headline-lg">
                Begin your voyage
              </h2>
              <p className="text-pretty text-muted-foreground">
                Browse predefined captains and starting stories right away. Sign
                in or register before launching your campaign.
              </p>
            </div>
            <Preview
              title="Start New Adventure"
              description="Next, you’ll choose a captain and a starting story. You can explore both before signing in."
            >
              <Button className="h-13 w-full">
                <Compass aria-hidden />
                Start New Adventure
              </Button>
            </Preview>
          </div>
          <ul className="grid grid-cols-3 gap-2 border-t pt-4 font-display text-label-sm text-muted-foreground">
            {features.map(({ icon: Icon, label }) => (
              <li key={label} className="space-y-1 text-balance">
                <Icon aria-hidden className="size-5 text-primary" />
                <span className="block">{label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </div>
  )
}

function Preview({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactElement
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="bg-popover shadow-none sm:max-w-sm">
        <p className="font-mono text-label-sm text-warning uppercase">
          Home preview
        </p>
        <DialogTitle className="text-xl">{title}</DialogTitle>
        <DialogDescription>
          {description} This feature isn’t available in the mockup.
        </DialogDescription>
      </DialogContent>
    </Dialog>
  )
}
