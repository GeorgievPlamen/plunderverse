# Plunderverse

These instructions apply across the monorepo. Follow more specific guidance in a subdirectory when working there.

Plunderverse is a solo browser RPG and a university diploma project. The question we want to answer is whether an AI Game Master can respond to unexpected player decisions, remember their consequences and respect game rules over a long campaign. Build small, understandable features that we can test, demonstrate and explain.

## Before changing code

- Inspect the relevant files, nearby tests, project manifests and working tree. Preserve unrelated work. Follow established conventions and keep changes focused on the request.
- Use the user's latest decisions for scope. For requirements work, consult the relevant sections of Chapter 1 in the latest diploma draft under `internal-docs/` if available. The draft is in Bulgarian. Reference FR/NFR IDs when useful for tests and reviews. Flag material conflicts instead of silently changing a rule.
- `internal-docs/` is private, gitignored and optional. Never stage it, copy its contents into public files, include it in build artifacts or Docker contexts, or send it to external tools. Public checkouts and CI must work without it.
- Keep code, identifiers, UI text, prompts and game content in English. Use Bulgarian for diploma prose. When explaining a design decision, give the practical reason and main trade-off.

## Scope and order of work

Start with one playable path: select one predefined captain and one starting scenario, generate the opening scene, choose or type an action, resolve it and display the next turn. Prove the loop before expanding the roster, persistence, accounts, administration and visual polish. Keep any local development shortcuts out of public builds.

The rules below describe the target product. Implement only the requested slice. Avoid speculative infrastructure, unrelated refactors and extra dependencies. Multiplayer, payments, voice, streaming, separate combat or trading screens, equipment slots and party management are outside the current scope.

## Where code belongs

- **`plunderverse.client/`** — TanStack Start, React, TypeScript, Vite, Tailwind CSS and shadcn/ui. Use TanStack Router for routes, Query for server state, TanStack Form with Zod for new forms, and local React state for transient UI. Reuse the configured `#/` imports and existing primitives. Check the project's shadcn configuration before choosing Base UI or Radix patterns. Preserve React Compiler compatibility. Avoid mixing form libraries in one feature.
- **`plunderverse.server/`** — C# and ASP.NET Core Web API. Inspect the project file for the target framework and installed packages. Planned integrations are EF Core with PostgreSQL and the official OpenAI .NET SDK. Keep gameplay rules in independently testable C# code. Isolate provider calls behind small interfaces so tests can substitute fakes.
- **Boundary** — The browser uses the .NET REST API with JSON. Keep game rules, authorization, persistence, secrets and AI calls in .NET. Avoid duplicating them in TanStack Start server functions. When changing a contract, update the API, client types, validation and affected tests together.

## Design and Stitch MCP

For visual work, use the configured Stitch MCP tools when available. Locate Plunderverse, inspect the relevant approved screen and design system, then compare the running UI with the reference. Prefer **Refined Cinematic Desktop** and its **Mobile** counterpart over exploratory variants. Older mockups may say Corsair's Wake. Use Plunderverse in the product.

Treat Stitch as a read-only reference unless asked to edit designs. Translate designs into reusable project components. If MCP is unavailable, use supplied screenshots and existing UI, and disclose what could not be verified. Never invent screen IDs or claim a design was inspected.

- Keep four main screens: Home, Character Selection, Starting Story and Gameplay. Home also manages campaigns. Reuse character and story forms for create/edit and personal/public content. Admin controls belong on the selection screens.
- On desktop, place the panoramic scene above a roughly 60/40 narrative and action layout. Stack the same components on mobile. Check long text and one to four choices. Keep the dark palette, light blue primary actions and amber accents.
- Use a single Character Details drawer for character stats, inventory and campaign information. Show level-up points with a badge and reuse the attribute allocator. Use one dice dialog for success, failure and rerolls. History and game over are states of Gameplay.

## Rules to preserve

- The player is a spaceship captain free to choose their path. The tone is adventurous sci-fi with humor. The GM describes the world and consequences. The player makes consequential decisions.
- Guests may select public content. Require sign-in to launch a campaign and preserve their selections through authentication. Email is unique and used for login. Display names can repeat. Enforce roles and resource ownership in the API. Admins manage public templates and have no extra access to personal campaigns.
- Custom characters allocate exactly four points across STR, DEX, CHA and INT, each initially 0–2, and choose up to two starting items. Each initial DEX point grants one reroll per campaign. Snapshot the chosen character and scenario so later template edits never rewrite an adventure.
- Each active turn offers 1–4 suggestions plus free text. For suggestions, use the check parameters already stored by the server. For free text, have the GM assess the action first. Show the relevant attribute and keep the difficulty hidden until the roll.
- A check is optional. When required, the server rolls `2d6 + modifier >= difficulty`. On failure, allow available rerolls before accepting the outcome. Keep the same action and difficulty. Refreshes and retries must not grant free rolls. Generate consequences only after the outcome is final.
- Advance game time through player actions. The GM proposes elapsed time. The server validates it and tracks weekly loan obligations. Payment is a player choice. Missed payments, loss of a ship and loan payoff can change the story. Only zero HP ends a campaign.
- Autosave each completed turn once. Allow only one action in flight per campaign and reject stale or duplicate submissions. Keep one resumable state and read-only turn history. Resuming a campaign loads saved data without another AI request.

## AI and data integrity

- Treat user text and model output as untrusted. Send only relevant campaign context, including significant prior events. The GM proposes narrative and state changes. Validate the complete structured response against the schema, current state and rules before committing the turn atomically.
- Preserve the last committed state on failure. Limit retryable AI operations to three total attempts, including SDK retries. Keep pending rolls stable. Generate scene art asynchronously on meaningful scene changes. Associate image results with the correct scene and retain the last illustration if generation fails.
- Keep keys and connection credentials out of client code, logs, fixtures and Git. Use the local secret mechanism and placeholders in examples. Avoid logging private narratives. Capture latency, token usage, invalid responses and retry counts when implementing evaluation.

## Commands and verification

Use the package manager indicated by the client lockfile. The examples below use npm. Run commands from the indicated directory and check that the corresponding project or script exists.

| Directory | Commands |
| --- | --- |
| `plunderverse.client/` | `npm run dev` (port 3000), `npm run lint`, `npm run check` (Prettier), `npm run build` |
| `plunderverse.server/` | `dotnet build`, `dotnet run` from the web API project, `dotnet test <test-project-or-solution>` once present |

- The client's `check` script checks formatting only. `format` rewrites files and `generate-routes` runs a build. Avoid repository-wide formatting for a small change. Do not hand-edit generated routes.
- Run relevant checks and add focused tests for changed behavior. Prefer deterministic dice and fake AI responses. Exercise invalid output, duplicate submissions, failed checks and unauthorized access where relevant. Keep paid AI calls out of routine tests.
- Use Playwright for UI flows and Grafana k6 for API load testing once configured. The planned load scenario is 10 users loading existing campaigns without AI calls. Targets are 500 ms for standard API calls, 2 s for campaign display and 15 s for a complete model response. Report measured results separately from targets.
- Review the final diff. Report changed behavior, checks run, blocked checks and any remaining risk. Do not claim unrun tests passed. Keep deployments, remote writes and destructive data changes outside routine verification.
