import { ArrowDown, ArrowUp, Layers } from 'lucide-react'
import {
  BadgeExample,
  ButtonExample,
  SpinnerExample,
  TooltipExample,
} from './control-examples'
import {
  AvatarExample,
  CardExample,
  ProgressExample,
  SeparatorExample,
} from './surface-examples'
import {
  AlertExample,
  EmptyExample,
  SkeletonExample,
  ToasterExample,
} from './feedback-examples'
import {
  FieldExample,
  InputExample,
  LabelExample,
  TextareaExample,
} from './field-examples'
import {
  CheckboxExample,
  DropdownMenuExample,
  RadioGroupExample,
  TabsExample,
} from './choice-examples'
import {
  AlertDialogExample,
  DialogExample,
  SheetExample,
} from './overlay-examples'
import './component-catalog.css'

const phases = [
  {
    title: 'Base controls',
    examples: {
      Button: ButtonExample,
      Spinner: SpinnerExample,
      Badge: BadgeExample,
      Card: CardExample,
      Separator: SeparatorExample,
      Avatar: AvatarExample,
      Progress: ProgressExample,
      Tooltip: TooltipExample,
      Alert: AlertExample,
      Empty: EmptyExample,
      Skeleton: SkeletonExample,
      Toaster: ToasterExample,
    },
  },
  {
    title: 'Fields and overlays',
    examples: {
      Label: LabelExample,
      Input: InputExample,
      Textarea: TextareaExample,
      Field: FieldExample,
      Checkbox: CheckboxExample,
      RadioGroup: RadioGroupExample,
      Tabs: TabsExample,
      DropdownMenu: DropdownMenuExample,
      Dialog: DialogExample,
      AlertDialog: AlertDialogExample,
      Sheet: SheetExample,
    },
  },
]

const plannedGroups = [
  {
    title: 'Shared compositions',
    folder: 'shared',
    names: [
      'Brand',
      'PageHeader',
      'SetupSteps',
      'Modal',
      'ConfirmDialog',
      'PasswordField',
      'RequestError',
    ],
  },
  {
    title: 'Captain and inventory',
    folder: 'character',
    names: [
      'AttributeLabel',
      'AttributeSummary',
      'AttributeAllocator',
      'ResourceSummary',
      'InventoryItem',
      'InventoryList',
      'StartingItemPicker',
      'PortraitPicker',
    ],
  },
  {
    title: 'Adventure setup',
    folder: 'setup',
    names: [
      'TemplateActions',
      'CaptainOption',
      'StoryOption',
      'SelectionList',
      'CaptainPreview',
      'StoryPreview',
      'LaunchPanel',
      'CharacterForm',
      'StoryForm',
    ],
  },
  {
    title: 'Home and account',
    folder: 'home',
    names: [
      'GuestIntro',
      'AccountMenu',
      'WelcomePanel',
      'CampaignCard',
      'CampaignList',
      'AuthDialog',
      'AccountSettingsDialog',
    ],
  },
  {
    title: 'Gameplay and turns',
    folder: 'gameplay',
    names: [
      'SaveStatus',
      'LoanStatus',
      'PlayerHud',
      'SceneArt',
      'TurnNavigation',
      'TurnOutcome',
      'NarrativePanel',
      'ActionChoice',
      'CustomAction',
      'ActionPanel',
      'CampaignFinished',
    ],
  },
  {
    title: 'Gameplay overlays',
    folder: 'gameplay',
    names: [
      'CharacterTab',
      'CampaignTab',
      'CharacterDetailsDrawer',
      'DiceResult',
      'DiceRollDialog',
    ],
  },
]

function PhaseExamples({
  phase,
  number,
}: {
  phase: (typeof phases)[number]
  number: number
}) {
  const { title } = phase
  const examples = Object.entries(phase.examples)
  const next = phases[number]
  const phaseId = `phase-${number}`

  return (
    <div
      id={phaseId}
      className="mt-8 scroll-mt-6 grid items-start gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8"
    >
      <nav
        aria-label={`${title} examples`}
        className="min-w-0 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto"
      >
        <p className="font-mono text-label-sm text-primary uppercase">
          Phase {String(number).padStart(2, '0')}
        </p>
        <h3 className="mt-1 text-headline-md">{title}</h3>
        <ol className="mt-4 flex flex-wrap gap-2 lg:block">
          {examples.map(([name]) => (
            <li key={name}>
              <a
                className="block rounded bg-surface px-3 py-2 font-display text-label-lg text-muted-foreground hover:bg-surface-high hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary lg:bg-transparent"
                href={`#control-${name.toLowerCase()}`}
              >
                {name}
              </a>
            </li>
          ))}
        </ol>
        <a
          className="mt-4 flex items-center gap-2 border-t py-3 font-display text-label-lg text-primary hover:underline"
          href={next ? `#phase-${number + 1}` : '#planned'}
        >
          {next?.title ?? 'Upcoming phases'}{' '}
          <ArrowDown aria-hidden className="size-4" />
        </a>
      </nav>
      <div className="min-w-0 space-y-8">
        {examples.map(([name, Example], index) => (
          <section
            key={name}
            id={`control-${name.toLowerCase()}`}
            className="scroll-mt-6 space-y-4 rounded-lg border bg-card p-4 target:border-primary sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b pb-3">
              <h4 className="flex items-center gap-3 text-headline-md">
                <span className="font-mono text-label-sm text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {name}
              </h4>
              <a
                href={`#${phaseId}`}
                aria-label={`Back to ${title} index`}
                className="rounded p-2 text-muted-foreground hover:bg-surface-high hover:text-primary"
              >
                <ArrowUp className="size-4" aria-hidden />
              </a>
            </div>
            <Example />
          </section>
        ))}
      </div>
    </div>
  )
}

export function ComponentCatalog() {
  const ready = phases.reduce(
    (count, phase) => count + Object.keys(phase.examples).length,
    0,
  )
  const total = plannedGroups.reduce(
    (count, group) => count + group.names.length,
    ready,
  )

  return (
    <section
      id="components"
      aria-labelledby="components-title"
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-page-margin"
    >
      <div className="space-y-2 border-t pt-section">
        <p className="flex items-center gap-2 font-mono text-label-sm text-secondary uppercase">
          <Layers aria-hidden className="size-4" />
          Development only
        </p>
        <h2
          id="components-title"
          className="text-headline-lg sm:text-display-lg"
        >
          Component library
        </h2>
        <p className="text-muted-foreground">
          {ready} of {total} components have live examples.
        </p>
      </div>
      <nav aria-label="Component phases" className="mt-4 flex flex-wrap gap-2">
        {phases.map(({ title }, index) => (
          <a
            key={title}
            className="rounded border bg-surface px-3 py-2 font-display text-label-lg hover:border-primary focus-visible:outline-primary"
            href={`#phase-${index + 1}`}
          >
            <span className="mr-2 font-mono text-primary">
              {String(index + 1).padStart(2, '0')}
            </span>
            {title}
          </a>
        ))}
      </nav>
      {phases.map((phase, index) => (
        <PhaseExamples key={phase.title} phase={phase} number={index + 1} />
      ))}
      <h3
        id="planned"
        className="mt-section scroll-mt-6 border-t pt-6 text-headline-lg"
      >
        Upcoming phases
      </h3>
      <ol start={phases.length + 1} className="mt-6 grid gap-4 md:grid-cols-2">
        {plannedGroups.map(({ title, folder, names }, index) => (
          <li key={title} className="rounded-md border bg-card p-4 sm:p-6">
            <h4 className="flex items-center gap-3 text-headline-md">
              <span className="font-mono text-label-lg text-primary">
                {String(index + phases.length + 1).padStart(2, '0')}
              </span>
              {title}
            </h4>
            <p className="mt-1 font-mono text-label-sm text-muted-foreground">
              components/{folder}/
            </p>
            <ul className="mt-4 flex flex-wrap gap-2 border-t pt-4">
              {names.map((name) => (
                <li
                  key={name}
                  className="rounded-sm bg-surface-high px-2 py-1 font-mono text-label-sm wrap-anywhere"
                >
                  {name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
