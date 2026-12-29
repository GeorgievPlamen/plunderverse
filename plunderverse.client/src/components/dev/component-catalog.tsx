import { Layers } from 'lucide-react'

const groups = [
  {
    title: 'Base controls',
    folder: 'base',
    names: [
      'Button',
      'Spinner',
      'Badge',
      'Card',
      'Separator',
      'Avatar',
      'Progress',
      'Tooltip',
      'Alert',
      'Empty',
      'Skeleton',
      'Toaster',
    ],
  },
  {
    title: 'Fields and overlays',
    folder: 'base',
    names: [
      'Label',
      'Input',
      'Textarea',
      'Field',
      'Checkbox',
      'RadioGroup',
      'Tabs',
      'DropdownMenu',
      'Dialog',
      'AlertDialog',
      'Sheet',
    ],
  },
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

export function ComponentCatalog() {
  const total = groups.reduce((count, group) => count + group.names.length, 0)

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
          {total} components in review order. Live examples will appear here as
          we build them.
        </p>
      </div>
      <ol className="mt-6 grid gap-4 md:grid-cols-2">
        {groups.map(({ title, folder, names }, index) => (
          <li key={title} className="rounded-md border bg-card p-4 sm:p-6">
            <h3 className="flex items-center gap-3 text-headline-md">
              <span className="font-mono text-label-lg text-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              {title}
            </h3>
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
