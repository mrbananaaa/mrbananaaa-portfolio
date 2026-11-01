# Agent guide

## Collaboration contract

- Work on `dev` by default unless the user explicitly chooses another branch.
- Never commit, push, merge, or rebase without explicit user permission.
- Do not discard, reset, or overwrite existing user changes.
- Prefer minimal, root-cause fixes over workarounds or broad suppressions.
- Ask before adding dependencies or changing the package catalog.
- Run relevant validation after changes and report failures clearly.
- Ask before making major product or architecture decisions.
- Keep unrelated changes out of the current task.

## Repository scope

This repository is a pnpm workspace monorepo. The workspace contains:

- `apps/web`: public portfolio site.
- `apps/cms`: Payload CMS and admin/API application.
- `packages/ui`: reusable React components and shared CSS.
- `packages/config`: shared TypeScript and Biome presets.
- `packages/constants`: shared constants.

## Stack and runtime

- Node `>=24` and pnpm `12.15.0` are the root toolchain.
- `apps/web` uses React 19, TanStack Start/Router, Vite, Nitro, Tailwind CSS
  v4, GSAP, TanStack Query, and TypeScript.
- `apps/cms` uses Next.js 16, Payload CMS 3.92, React 19, SQLite,
  Lexical, Sharp, Vitest, and Playwright.
- Dependencies are managed through the root `pnpm-workspace.yaml` and
  `pnpm-lock.yaml`; reuse catalog entries where possible.

## Web architecture

The web app is a TanStack file-based router application:

- Routes live under `apps/web/src/routes`.
- The generated route tree is `apps/web/src/routeTree.gen.ts`; regenerate it
  with `pnpm --filter web generate-routes` rather than editing it manually.
- `apps/web/src/routes/index.tsx` is the landing page and composes
  `LandingLayout` with Hero, About, Stack, Showcase, and Contact sections.
- Landing-specific components belong under
  `apps/web/src/features/landing/components`.
- App-wide layout and providers belong under `apps/web/src/components`.
- Reusable primitives belong in `packages/ui`.
- Root metadata, fonts, theme initialization, providers, and devtools are
  wired in `apps/web/src/routes/__root.tsx`.

The landing page is primarily static TypeScript content:

- General constants: `apps/web/src/config/constants.ts`.
- Showcase data: `apps/web/src/features/landing/components/showcase/constants.ts`.
- Technology data: `apps/web/src/features/landing/components/stack/constants.ts`.

When adding a route, use `createFileRoute`, keep route composition in the route
file, and put substantial UI in a nearby feature/component module. Avoid new
global state when a loader, TanStack Query, or an existing provider is suitable.

## Styling and UI conventions

- Import shared global CSS through `apps/web/src/styles.css`.
- Shared style entry points and theme variables are in `packages/ui/src/styles`.
- Use Tailwind utilities and existing theme variables before bespoke CSS.
- Reuse `packages/ui` components and its `cn`/variant patterns.
- Preserve light/dark/auto theme behavior and avoid hydration regressions.
- Respect reduced-motion and keyboard behavior when extending animated controls.

## CMS architecture

`apps/cms` is the Payload admin/API app mounted under `/cms`.

- Payload configuration: `apps/cms/src/payload.config.ts`.
- Collections: `apps/cms/src/collections`.
- Admin routes: `apps/cms/src/app/(payload)/admin`.
- REST/GraphQL routes: `apps/cms/src/app/(payload)/api`.
- Frontend routes: `apps/cms/src/app/(frontend)`.
- Generated Payload types: `apps/cms/src/payload-types.ts`.

The configured adapter is SQLite. Legacy/template documentation and compose
settings still refer to MongoDB, so verify the actual Payload config before
changing persistence or deployment. The CMS currently has Users and Media; the
public web app is not yet connected to CMS content. For CMS-backed content,
define the collection schema, regenerate types/import maps, then add a typed
client boundary instead of scattering API calls through UI components.

## Commands

From the repository root:

```text
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm lint
pnpm dev:build
pnpm dev:up
pnpm dev:down
pnpm dev:logs
```

Focused commands:

```text
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web typecheck
pnpm --filter web lint
pnpm --filter web generate-routes
pnpm --filter cms dev
pnpm --filter cms typecheck
pnpm --filter cms test:int
pnpm --filter cms test:e2e
pnpm --filter cms generate:types
pnpm --filter cms generate:importmap
```

Run the smallest relevant check first, then expand to root commands for
cross-package or configuration changes. Formatting and linting use Biome;
the CMS also retains ESLint/Next and Vitest/Playwright configuration.

## Local development and deployment

- `docker/compose.dev.yaml` runs web, CMS, and the Caddy development proxy.
- `infra/caddy/Caddyfile.dev` routes `/cms` to Payload and other paths to web.
- The web Dockerfile has a Nitro production runner.
- The CMS Dockerfile does not yet provide a complete production pipeline.
- Keep secrets in environment files and never commit real credentials.

## Testing and quality

- CMS has starter integration and Playwright E2E tests under `apps/cms/tests`.
- The web app currently has no automated test suite.
- Do not treat template tests as proof that portfolio behavior is covered.
- Check route base paths carefully: CMS is configured under `/cms`, while some
  inherited tests/docs may still use `/` or `/admin`.

## Known gaps and caution areas

- `/about` and `/showcase/` include placeholder route content.
- Navigation is hard-coded to landing-section hashes; a TODO mentions CMS data.
- CMS docs/compose settings conflict with the SQLite Payload configuration.
- There is no documented production Caddy configuration or web-to-CMS API contract.
- Web SEO metadata must use the configured public site origin for absolute URLs.
- Development-only routes and constants must not become production dependencies.

## Change checklist

1. Confirm the current implementation is on `dev`, not a stale `main` checkout.
2. Search for an existing helper, component, constant, or shared style first.
3. Keep feature UI, shared primitives, CMS schema, and generated artifacts in
   their established locations.
4. Update generated routes/types/import maps with package scripts when sources
   change.
5. Run relevant typecheck, lint, build, and test commands; separate pre-existing
   failures from regressions caused by the change.
