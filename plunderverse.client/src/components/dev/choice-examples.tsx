import { useState } from 'react'
import { ChevronDown, LogOut, UserRoundCog } from 'lucide-react'

import { Avatar, AvatarFallback } from '#/components/base/avatar'
import { Button } from '#/components/base/button'
import { Checkbox } from '#/components/base/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#/components/base/dropdown-menu'
import { Label } from '#/components/base/label'
import { RadioGroup, RadioGroupItem } from '#/components/base/radio-group'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '#/components/base/tabs'

const supplies = ['Reinforced jacket', 'Medical kit']

export function CheckboxExample() {
  const [picked, setPicked] = useState(() => supplies.map((_, i) => i === 0))
  const allPicked = picked.every(Boolean)
  const mixed = !allPicked && picked.some(Boolean)

  return (
    <fieldset className="max-w-sm">
      <legend className="sr-only">Starting supplies</legend>
      <Label className="min-h-10 cursor-pointer text-sm border-b pb-2">
        <Checkbox
          checked={mixed ? 'indeterminate' : allPicked}
          onCheckedChange={(checked) =>
            setPicked(supplies.map(() => checked === true))
          }
        />
        All available supplies
      </Label>
      <div className="mt-1 pl-4">
        {supplies.map((name, index) => (
          <Label key={name} className="min-h-10 cursor-pointer text-sm">
            <Checkbox
              checked={picked[index] ?? false}
              onCheckedChange={(checked) =>
                setPicked(
                  picked.map((selected, i) =>
                    i === index ? checked === true : selected,
                  ),
                )
              }
            />
            {name}
          </Label>
        ))}
        <Label className="min-h-10 text-sm text-muted-foreground">
          <Checkbox disabled />
          Repair drone (unavailable)
        </Label>
      </div>
    </fieldset>
  )
}

export function RadioGroupExample() {
  return (
    <RadioGroup
      defaultValue="vex"
      aria-label="Choose a captain"
      className="max-w-sm gap-1"
    >
      <Label className="min-h-10 cursor-pointer text-sm">
        <RadioGroupItem value="vex" />
        Vex Vance
      </Label>
      <Label className="min-h-10 cursor-pointer text-sm">
        <RadioGroupItem value="mira" />
        Mira Sol
      </Label>
      <Label className="min-h-10 text-sm text-muted-foreground">
        <RadioGroupItem value="orion" disabled />
        Orion Thorne (unavailable)
      </Label>
    </RadioGroup>
  )
}

export function TabsExample() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Tabs defaultValue="all">
        <TabsList aria-label="Campaigns" className="w-full">
          <TabsTrigger value="all">All (3)</TabsTrigger>
          <TabsTrigger value="active">Active (2)</TabsTrigger>
          <TabsTrigger value="finished">Finished (1)</TabsTrigger>
        </TabsList>
        <TabsContent value="all">Three campaigns in your log.</TabsContent>
        <TabsContent value="active">
          Kestrel-9 and The Lost Colony are in progress.
        </TabsContent>
        <TabsContent value="finished">
          Kepler Drift is available in history.
        </TabsContent>
      </Tabs>
      <Tabs defaultValue="character">
        <TabsList
          aria-label="Character details"
          variant="line"
          className="w-full"
        >
          <TabsTrigger value="character">Character</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="campaign">Campaign</TabsTrigger>
        </TabsList>
        <TabsContent value="character">Elias Vance · Level 3</TabsContent>
        <TabsContent value="inventory">
          Reinforced jacket and medical kit
        </TabsContent>
        <TabsContent value="campaign">Kestrel-9 · Turn 47</TabsContent>
      </Tabs>
    </div>
  )
}

export function DropdownMenuExample() {
  const [action, setAction] = useState('')

  return (
    <div className="flex flex-wrap items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="secondary">
            <Avatar size="sm" aria-hidden>
              <AvatarFallback>EV</AvatarFallback>
            </Avatar>
            Elias Vance
            <ChevronDown aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={() => setAction('Account settings')}>
            <UserRoundCog aria-hidden className="text-primary" />
            Account settings
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setAction('Sign out')}
          >
            <LogOut aria-hidden />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status" className="text-sm text-muted-foreground">
        {action
          ? `Previewed “${action}”.`
          : 'Select an account action to preview it.'}
      </p>
    </div>
  )
}
