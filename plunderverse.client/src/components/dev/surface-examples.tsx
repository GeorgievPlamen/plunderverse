import { Orbit, Radio } from 'lucide-react'

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '#/components/base/avatar'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/base/card'
import { Progress } from '#/components/base/progress'
import { Separator } from '#/components/base/separator'
import vexPortrait from './vex.webp'

export function CardExample() {
  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      {(['default', 'compact'] as const).map((size) => (
        <div key={size} className="space-y-2">
          <p className="font-display text-label-sm text-muted-foreground">
            {size === 'default' ? 'Regular · 24 px' : 'Compact · 16 px'}
          </p>
          <Card size={size}>
            <CardHeader>
              <CardTitle>Derelict freighter</CardTitle>
              <CardDescription>Kestrel-9 · Outer Rim</CardDescription>
              <CardAction>
                <Radio aria-hidden className="size-5 text-primary" />
              </CardAction>
            </CardHeader>
            <CardContent>
              Three distress signals are coming from the hold. The ship’s log
              says the crew left six years ago.
            </CardContent>
            <CardFooter className="justify-between border-t font-mono text-label-sm text-muted-foreground">
              <span>Turn 47</span>
              <span>Day 12 · 14:30</span>
            </CardFooter>
          </Card>
        </div>
      ))}
    </div>
  )
}

export function SeparatorExample() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 font-display text-title-md">
        <Orbit aria-hidden className="size-5 text-primary" />
        Outer Rim
      </div>
      <Separator decorative={false} />
      <div className="flex flex-wrap items-center gap-2 font-mono text-label-sm sm:gap-3">
        <span>Sector 7G</span>
        <Separator orientation="vertical" />
        <span>Turn 47</span>
        <Separator orientation="vertical" />
        <span className="text-secondary">2,450 CR</span>
      </div>
    </div>
  )
}

export function AvatarExample() {
  return (
    <div className="flex flex-wrap items-end gap-x-10 gap-y-4 font-display text-label-sm text-muted-foreground">
      <div className="space-y-2">
        <Avatar shape="square" size="lg">
          <AvatarImage src={vexPortrait} alt="Vex Vance" />
          <AvatarFallback>VV</AvatarFallback>
        </Avatar>
        <p>Portrait</p>
      </div>
      <div className="space-y-2">
        <Avatar>
          <AvatarFallback>EV</AvatarFallback>
          <AvatarBadge className="ring-card" />
        </Avatar>
        <p>Initials with badge</p>
      </div>
      <div className="space-y-2">
        <AvatarGroup>
          <Avatar size="sm">
            <AvatarImage src={vexPortrait} alt="Vex Vance" />
            <AvatarFallback>VV</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>MS</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+2</AvatarGroupCount>
        </AvatarGroup>
        <p>Small group</p>
      </div>
    </div>
  )
}

const meters = [
  { label: 'HP', value: 18, max: 20 },
  { label: 'XP (Level 3)', value: 650, max: 1000, accent: true },
  { label: 'Empty', value: 0, max: 20 },
  { label: 'Full', value: 20, max: 20 },
]

export function ProgressExample() {
  return (
    <div className="grid gap-4 font-mono text-label-sm sm:grid-cols-2 sm:gap-x-8">
      {meters.map(({ label, value, max, accent }) => (
        <div key={label} className="space-y-1">
          <div className="flex justify-between gap-2">
            <span className="text-muted-foreground">{label}</span>
            <span className={accent ? 'text-secondary' : undefined}>
              {value} / {max}
            </span>
          </div>
          <Progress
            aria-label={label}
            value={value}
            max={max}
            className={accent ? 'text-secondary' : undefined}
          />
        </div>
      ))}
      <div className="space-y-1 sm:col-span-2">
        <span className="text-muted-foreground">Updating scene art…</span>
        <Progress aria-label="Updating scene art" value={null} />
      </div>
    </div>
  )
}
