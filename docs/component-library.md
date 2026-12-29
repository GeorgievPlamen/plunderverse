# Plunderverse component library plan

Review one phase at a time in the [development Home catalog](http://localhost:3000/#components). The first 23 entries are existing primitives to inspect and adapt. The remaining 47 are proposed compositions. Check an entry after design approval.

## How we will work

1. Open the relevant reference in [Plunderverse on Stitch](https://stitch.withgoogle.com/projects/17272021791568553008). Use the component library for shared styles and the individual screens for layout and behavior.
2. Write down the smallest set of displayed values, slots and events the example needs. Check for an existing primitive or composition first.
3. Build the component in isolation. Keep the current Home mockup intact. Add a live example under the corresponding catalog entry using local fixtures and callbacks. Keep the full list visible while examples accumulate. Keep fixtures, preview controls and the catalog out of production.
4. Review the normal state and relevant edge cases below. Check the entry here after approval and update the [catalog](../plunderverse.client/src/components/dev/component-catalog.tsx) in the same change if names or order change.
5. Assemble the four pages once their components are ready. Connect the first playable path with one predefined captain and story before expanding data or backend features.

## Component boundaries

Follow [Component-Based Architecture](https://www.geeksforgeeks.org/system-design/component-based-architecture-system-design/) through small, independently testable components with explicit interfaces. A shared component should work with sample props and no router, logged-in user, API client or game engine.

| Location under `plunderverse.client/src/` | Responsibility |
| --- | --- |
| `styles.css` | One fixed dark theme, shared tokens and typography. |
| `components/base/` | Adapt shadcn primitives in place. Keep Radix semantics, refs, keyboard behavior and existing consumer APIs. Check the actual import before editing a primitive. |
| `components/shared/` | Reusable compositions such as a modal that combines Dialog, a heading, body and footer buttons. |
| `components/character/`, `components/setup/`, `components/home/`, `components/gameplay/` | Compositions named for what they present. Reuse character pieces across selection, creation and gameplay. |
| `components/dev/` | Local catalog and examples only. |
| `routes/` and feature controllers | Compose pages, adapt API results, manage navigation, Query state, requests, form state and callbacks. The .NET API enforces authorization, ownership and game rules. |

Use named exports, kebab-case files and `#/` imports. Keep a one-use detail next to its parent until it needs an independent contract. Use ordinary HTML for layout. Avoid a wrapper per icon, heading or label.

- **Inputs flow down.** Pass display values, available actions and pending or error state. Use callbacks such as `onSelect(id)`, `onRetry()` or `onConfirm()`. Local state is appropriate for a password reveal or tooltip. Keep selection, entered text and pending actions controlled when they must survive a dialog or request.
- **Compose with children.** A `Modal` provides title, description, body and footer slots. A `CharacterForm` supplies fields. Its owner supplies submit and cancel actions. Keep deletion in `ConfirmDialog` and use the same component for campaigns, personal templates and public deactivation.
- **Keep forms reusable.** Use TanStack Form and Zod in the owning form adapter with the base Field parts. The existing `base/form.tsx` depends on React Hook Form. Keep new forms on the TanStack path. Pass mode, values, field errors and permitted actions into one character form and one story form.
- **Keep examples honest.** For example, `ActionChoice` receives an ID, text, optional attribute and modifier, availability and a selection callback. Difficulty is absent from its props. The page submits the ID. Only `DiceRollDialog` receives the revealed result and callbacks to accept or reroll.

## Design decisions

- Use Lucide throughout, including the header, HUD, dice and form controls. Use 16–20 px icons in buttons and the HUD. Hide decorative icons and label icon-only controls.
- Use Space Grotesk for headings and labels, Ubuntu for body and narrative, Space Mono for numbers and turns. Use the existing display, headline, title, body and label utilities. Desktop page headings are 38/44 px and mobile headings 28/34 px.
- Use tonal surfaces and 1 px borders without drop shadows. Keep 32 px desktop and 16 px mobile gutters, 24 or 16 px card padding, 16 px between fields and 4 px between label and control. Use 6 px control corners, 8–12 px panels and pill-shaped badges.
- **Button hierarchy.** Keep one solid primary per action group. Use blue `#8ED5FF` with `#38BDF8` hover. Use `secondary` for the bordered surface action. The existing `outline` variant keeps the same appearance for shadcn callers. Reserve amber `#FFB95F` for credits, warnings and point counts. Destructive actions use a tinted red surface and `#FFB4AB` text, becoming solid on hover. Check default, hover, pressed, focus-visible, disabled and loading, including icon-only controls and long labels. Preserve the accessible name and block repeated activation while busy.
- Use 384 px confirmations, 448 px account and auth dialogs, 672 px template forms and a 320 px right sheet as desktop targets. Fit overlays to the viewport, allow long forms to scroll and keep close and submit actions reachable with the mobile keyboard open.

## Build checklist

Follow the groups in order. Within a group, review the entries from top to bottom. Reuse an existing primitive as-is when it already passes review.

### 1. Base controls · `components/base/`

**Reviewed.** Start at [Button](http://localhost:3000/#control-button) and switch between Ready, Disabled and Loading. Compare both [Card](http://localhost:3000/#control-card) densities, open [Tooltip](http://localhost:3000/#control-tooltip) by keyboard or touch and trigger the loading-to-success sequence in [Toaster](http://localhost:3000/#control-toaster). All examples use local data.

- [x] **Button** — Primary, secondary, ghost, destructive and icon sizes. Verify all interaction states first.
- [x] **Spinner** — Pending actions and inline progress with an accessible label.
- [x] **Badge** — Tonal statuses, counts, level points and source labels.
- [x] **Card** — Low surface, compact or regular padding, header, body and footer.
- [x] **Separator** — Subtle boundaries between content groups.
- [x] **Avatar** — Portrait or initials with a fallback for missing art.
- [x] **Progress** — Labelled HP and XP meters with current and maximum values.
- [x] **Tooltip** — Short explanations available on hover and keyboard focus.
- [x] **Alert** — Inline information, success, warning and error messages.
- [x] **Empty** — No results or no campaigns, with an optional action.
- [x] **Skeleton** — Initial loading placeholder that reserves space.
- [x] **Toaster** — Transient feedback appears at the bottom right by default and at the top center below 768 px. Keep errors that require action visible inline.

### 2. Fields and overlays · `components/base/`

**Ready for design review.** Open [Phase 2](http://localhost:3000/#phase-2) below Home. Correct the invalid email and enter an opening scene. Use Space to toggle supplies, arrow keys to change captains and tabs, and Escape to dismiss the account menu. Compare both dialog sizes, cancel or confirm the sample action, and open the sheet at phone and desktop widths. The examples only change local preview state.

- [ ] **Label** — Connect a visible label to its control.
- [ ] **Input** — Text, email and password with focus, invalid, read-only and disabled states.
- [ ] **Textarea** — Background, story and free-text action with wrapping and inline validation.
- [ ] **Field** — Group a label, description, control and error using the existing field helpers.
- [ ] **Checkbox** — Multiple starting item selections.
- [ ] **RadioGroup** — Single selection with visible focus and selected state.
- [ ] **Tabs** — Auth modes, campaign filters and character details.
- [ ] **DropdownMenu** — Keyboard-accessible account actions.
- [ ] **Dialog** — Accessible title, description, dismiss control, focus trap and return.
- [ ] **AlertDialog** — Explicit cancellation or confirmation of a consequential action.
- [ ] **Sheet** — Right-side panel on desktop and a full-width overlay on phones.

### 3. Shared compositions · `components/shared/`

- [ ] **Brand** — Rocket mark, Plunderverse name and optional subtitle.
- [ ] **PageHeader** — Leading navigation, title or brand, and trailing actions via slots.
- [ ] **SetupSteps** — Captain and story progress with the current step identified.
- [ ] **Modal** — Dialog with standard or large width, title, optional description, body and footer slots.
- [ ] **ConfirmDialog** — AlertDialog with subject, consequence, cancel and busy confirm button.
- [ ] **PasswordField** — Input with a labelled visibility toggle that preserves focus and value.
- [ ] **RequestError** — Persistent alert with supplied error text and optional retry callback.

### 4. Captain and inventory · `components/character/`

- [ ] **AttributeLabel** — Lucide icon, attribute name or abbreviation, optional modifier and explanation.
- [ ] **AttributeSummary** — Read-only STR, DEX, CHA and INT with base and item bonuses distinguishable.
- [ ] **AttributeAllocator** — Controlled values, points left, per-stat limits and step buttons for creation and level-up.
- [ ] **ResourceSummary** — HP, XP, credits and rerolls in full or compact form using supplied values.
- [ ] **InventoryItem** — Icon, name, description, effect and quantity for previews, selection and the drawer.
- [ ] **InventoryList** — Read-only item rows and an empty state.
- [ ] **StartingItemPicker** — Selectable item rows with a count and accessible limit feedback.
- [ ] **PortraitPicker** — Existing portraits, current preview and AI generation with loading, failure and retry.

### 5. Adventure setup · `components/setup/`

- [ ] **TemplateActions** — Edit, delete or deactivate controls supplied per entry. Keep them separate from the selection target.
- [ ] **CaptainOption** — Portrait, name, source, short stats and selected state.
- [ ] **StoryOption** — Title, region or source and selected state.
- [ ] **SelectionList** — Public and personal groups, loading, empty and selected states with a slot for each option.
- [ ] **CaptainPreview** — Portrait, identity, background, attributes, resources and starting inventory.
- [ ] **StoryPreview** — Title, metadata, opening premise and predefined art or a neutral illustration placeholder.
- [ ] **LaunchPanel** — Launch button, guest sign-in hint, pending state and recoverable error.
- [ ] **CharacterForm** — Name, background, portrait, allocator, resource preview and starting items.
- [ ] **StoryForm** — Required title and description with field errors and a save action.

### 6. Home and account · `components/home/`

- [ ] **GuestIntro** — Bridge art, premise, feature list and start action.
- [ ] **AccountMenu** — Avatar, display name, settings and sign out.
- [ ] **WelcomePanel** — Returning player greeting, new adventure and optional continue action.
- [ ] **CampaignCard** — Captain, story, status, level, turn, last played, resume or history, and delete.
- [ ] **CampaignList** — All, active and finished filters with counts, empty states and campaign cards.
- [ ] **AuthDialog** — Sign-in and registration tabs, email, password, registration fields, pending and error states.
- [ ] **AccountSettingsDialog** — Display name, read-only email and optional current, new and confirmed password.

### 7. Gameplay and turns · `components/gameplay/`

- [ ] **SaveStatus** — Saving, saved or failed with readable status text.
- [ ] **LoanStatus** — Outstanding balance, installment, due time, overdue or paid state.
- [ ] **PlayerHud** — Captain, level, compact resources, save state, loan warning and badged details trigger.
- [ ] **SceneArt** — Panoramic art, first placeholder, non-blocking update indicator and previous-image fallback.
- [ ] **TurnNavigation** — Previous, current position, next and return to latest with endpoint states.
- [ ] **TurnOutcome** — Previous action and optional check result.
- [ ] **NarrativePanel** — Scene heading, turn number, history controls, previous outcome and readable paragraphs.
- [ ] **ActionChoice** — Suggested action with optional attribute hint, no-check or unavailable state.
- [ ] **CustomAction** — Controlled free text, labelled submit button, pending and invalid states.
- [ ] **ActionPanel** — One to four choices plus custom input, processing, retry and read-only history states.
- [ ] **CampaignFinished** — Final level and turn count with history, new adventure and home actions.

### 8. Gameplay overlays · `components/gameplay/`

- [ ] **CharacterTab** — Identity, level, resources, attributes and optional level-up allocator with confirmation.
- [ ] **CampaignTab** — Location, turn, game clock, credits and ship loan details.
- [ ] **CharacterDetailsDrawer** — One Sheet with Character, Inventory and Campaign tabs. Reuse InventoryList directly.
- [ ] **DiceResult** — Two accessible die faces, attribute modifier, total, revealed difficulty and result.
- [ ] **DiceRollDialog** — One dialog for success, failure, acceptance and optional reroll with remaining count.

## Screen coverage and integration checks

The review covers all 21 Stitch entries, including the **Plunderverse — Design System & UI Component Library** reference. The other 20 are grouped here. Comparison boards show alternative states of a single component.

| Stitch references | Assembly and checks |
| --- | --- |
| Guest Home, authenticated Home, Mobile Home | PageHeader with Brand and guest actions or AccountMenu. GuestIntro uses the bridge artwork. WelcomePanel and CampaignList cover returning players. Omit continue when no active campaign exists. Stack cards and actions on mobile. |
| Auth Modal, Updated Authentication Modal, CampaignCard / Account Settings / Confirmation | Follow the updated sign-in and registration states. Show invalid credentials and password mismatch, preserve setup selections through authentication, and restore focus on close. Check repeated display names and read-only account email. |
| Character Selection, Mobile Character Selection, Reusable Character Form | Desktop uses a 4/8 roster and dossier split. Mobile uses a compact captain selector above the dossier. Check guest, personal and admin actions. Create and edit reuse one form. Show the portrait picker and AI generation. Admin upload is deferred. |
| Starting Story Selection, Mobile Starting Story, Reusable Story Form | Reuse the selection layout with stacked story options on mobile. Show predefined artwork or a neutral personal-story placeholder. Keep both selections when launch prompts for authentication. |
| Refined Variant A desktop and mobile, Mobile Gameplay, Tablet Gameplay | PlayerHud above panoramic SceneArt, then about 60/40 narrative and action columns. At 768 px stack the narrative above a two-column choice grid. At 390 px use one flow, compact header and keyboard-safe input. Keep the same component instances across widths. |
| Character Details Drawer, 2d6 Dice Roll Dialog, Gameplay States, Mobile Drawer / Dice / Character Form | Check every tab, level-up, success, failure with and without rerolls, processing, art update, history, retry and finished campaign. Use one drawer and one dice dialog. The mobile drawer fills the width. |

## Where example data conflicts with game rules

| Stitch example | Behavior to implement |
| --- | --- |
| Some action samples show a difficulty before rolling. | Show the relevant attribute only. Suggested actions use stored parameters. Free text awaits assessment. A check is optional. Display server-supplied dice and difficulty only after the roll. Rerolls keep the same action and difficulty. Dismissing a dialog cannot resolve or reset a pending check. |
| Some starting previews show more rerolls than DEX. | Initial DEX grants one reroll per point. Character creation allocates exactly four points across STR, DEX, CHA and INT, each 0–2, plus up to two items. Reuse the allocator at level-up with supplied limits and available points. Never infer resource formulas from sample values. |
| Loan examples alternate between turns and elapsed days. | Display server-provided game time, weekly due dates and amounts. Payment is a player decision. Debt, ship loss and payoff can change the story. Only zero HP switches Gameplay to CampaignFinished. |
| Reference boards expose mode switches and multiple management actions. | Keep demo switches in examples. Guests browse public content, owners manage personal content and admins edit or deactivate public templates. Existing campaigns retain their snapshots. |

## Review before marking an entry complete

- Verify representative widths at 390, 768 and 1280–1440 px, plus a narrow 320 px check. Test long names, long narrative, wrapping labels, missing art, empty data and one through four choices where relevant.
- Check keyboard navigation, visible focus, accessible names, selection state, contrast, dialog focus return and announced errors. Provide a touch-accessible alternative to hover hints.
- Use deterministic examples. Check that events fire once, unavailable controls cannot submit, input survives a failed turn, history is read-only and loading art keeps the previous scene visible. Separate blocking turn processing from background art updates. No paid calls in previews.
- From `plunderverse.client/`, run `npm run build`, `npm run lint -- --max-warnings=0`, `npm run check` and `npm exec --no -- tsc --noEmit`. Verify the catalog is absent from production. Add focused interaction tests when the client test runner is in place.
