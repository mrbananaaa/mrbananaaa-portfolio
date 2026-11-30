# Made with 💖 by mrbananaaa

### Configuration Note.

#### Tailwind related

Configuration inside .nvim.lua are used to override tailwind css config finding for v4 so the lsp know where to find the correct style.css or  the one that do the @import "tailwindcss", without this the tailwindcss lsp (configured via native nvim lsp) failed to find the correct root marker and all of tooling that related to tailwind like autocomplete, sorting, etc. are unuseable. Nothing about build, compiling, or linking are configured or modyfied here, it's just for the IntelleSense to work properly.

You need to enable `exrc` on your neovim config so you can use `.nvim.lua`, here's how to enable it:
`vim.o.exrc = true` - put it somewhere on your neovim config. For the first time load this you'll be warn to view and trust this file using :trust

TODO: configure this for vscode too

### Catalog
`pnpm add -w <package>@<version> --save-catalog`

- Deps
    - react: cms:19.2.6, web:^19.2.0
    - react-dom: cms:19.2.6, web:^19.2.0
    - zod: cms:-, web:^4.3.6
    - tailwindcss: cms:^4.3.3, web:^4.1.18

- Dev-deps
    - typescript: cms:5.7.3, web:^6.0.2
    - @types/node: cms:22.19.9, web: ^22.10.2
    - @types/react: cms:19.2.14, web: ^19.2.0
    - @types/react-dom: cms:19.2.13, web: ^19.2.0
    - biome: 2.6.3
    - vite: ^8.0.0
    - shadcn: ^4.23.0

### environment variable notes - DELETE LATER
- landing
    - need to know where the cms for the api fetching

- cms
    - need to know where the landing for live preview

## Testing guide

### Philosophy

Test behavior at the boundary where it can regress: web data/relationship
helpers and user-visible showcase interactions, plus CMS access rules and
Payload-backed reads. Prefer focused semantic assertions over snapshots,
implementation details, or generated Payload types. Use typecheck, lint, and
build as contract checks for packages and generated artifacts that do not have
meaningful runtime behavior.

### Web tests

`apps/web` uses Vitest with a jsdom environment and React Testing Library for
component interactions. Tests live beside the source as
`*.test.ts` or `*.test.tsx` files and run with:

```text
pnpm --filter web test
```

The current suite covers social-link filtering, populated CMS relationships,
and the showcase gallery's live-preview/image selection behavior. Use semantic
roles, labels, and titles when adding UI coverage; do not assert Tailwind
class lists unless the class itself is the behavior under test.

### CMS tests

`apps/cms` keeps Vitest integration tests under `tests/int` and Playwright
browser tests under `tests/e2e`:

```text
pnpm --filter cms test:int
pnpm --filter cms test:e2e
pnpm test
```

`pnpm test` runs the repository's web unit/component suite and CMS integration
suite. Playwright starts the CMS dev server through its configured
`webServer`; run `test:e2e` separately when browser coverage is needed.

CMS integration tests use the local SQLite database. Vitest supplies safe test
defaults for the Payload secret, admin seed credentials, and
`DATABASE_URL=file:./.db`; do not put real credentials in test fixtures.
Admin E2E tests use `tests/helpers/seedUser.ts` and remove the seeded user in
cleanup. Keep created records and files isolated and restore any fixtures that
are intentionally modified by a test.

### What belongs in a test

- Access-control decisions, public/private API behavior, not-found handling,
  relationship mapping, and interactive state transitions.
- A small browser smoke test for a critical route or authenticated admin flow.
- Build/type contracts for generated route trees, Payload types, and shared
  packages.

Avoid tests for static constants, generated type declarations, incidental
markup, or placeholder/development-only routes unless they become production
dependencies.

### CI and troubleshooting

Run `pnpm test`, then the relevant typecheck/build commands before merging.
For browser coverage, run `pnpm --filter cms test:e2e` with CI configured so
Playwright uses its single-worker/retry settings.

- If CMS tests fail during environment validation, confirm the Vitest setup is
  loading and that the local SQLite URL is available.
- If Payload reports a missing secret, set `PAYLOAD_SECRET` for the process;
  the test setup provides a non-production default for local runs.
- If the web build rejects environment variables, provide valid
  `UPSTREAM_DEV_URL`, `CMS_INTERNAL_URL`, `UPSTREAM_URL`, and
  `VITE_SITE_PUBLIC_URL` values before running `pnpm --filter web build`.
- If Playwright cannot connect, ensure the configured CMS dev server port is
  free and that the `webServer` command can start from `apps/cms`.

## Project showcase

The static example at `apps/web/src/routes/showcase/static.tsx` demonstrates the
shape of a reusable project detail page. It is intentionally an example, not a
claim about every project in the portfolio.

### Content structure

Use this order when writing a project case study:

1. **Hero** — project title, one-sentence summary, status, and primary link.
2. **Context** — what the project is and who it serves.
3. **Goals** — the outcome the project was intended to support.
4. **Constraints** — technical, time, product, or content limits.
5. **Role** — what you personally designed, built, or maintained.
6. **Deep dive** — repeat `Problem → Decision → Implementation → Result` for
   important decisions.
7. **Selected features** — two to four concrete capabilities.
8. **Outcome** — evidence, current status, or an honest statement that it is
   still in progress.
9. **Lessons and next steps** — what changed your thinking and what remains.
10. **Links and media** — live URL, repository, screenshots, recordings, or
    diagrams.

### AI-assisted writing workflow

Start with rough facts rather than polished prose. For each section, provide
the project name, audience, problem, your role, decisions, implementation
details, evidence, and links. Ask AI to organize those notes into the
structure above, keep the tone concise, and identify missing information.

AI must not invent clients, users, dates, metrics, technologies, outcomes, or
responsibilities. If a fact is not available, write `[NEEDS INPUT]` and keep
the sentence neutral until it can be verified. Treat generated copy as a draft:
review it against the repository, project assets, and your own experience
before publishing it.

## i18n and SEO implementation plan

This plan describes the next phase after the static showcase prototype. The
current web app is primarily an English, static TypeScript site with a single
landing route, a placeholder showcase index, and root-level SEO metadata. Keep
the first implementation small and reversible; do not introduce CMS coupling
until the content model and route behavior are stable.

### 1. Locale strategy and route shape

- Start with `en` as the default locale and add one additional locale only
  when there is real translated content to review.
- Use explicit locale prefixes for translated pages:
  `/en/`, `/id/`, `/en/showcase/<slug>`, and `/id/showcase/<slug>`.
- Redirect the unprefixed landing route to the default locale, or keep it as
  the canonical default only if the router and hosting setup make that clearer.
- Store the supported locale list and default locale in one typed web config.
- Avoid browser-language redirects until a stable preference/cookie strategy
  exists; automatic redirects can make sharing and indexing unpredictable.

### 2. Locale-ready content model

Keep content separate from components and give every translatable record a
stable key:

- `slug`, `locale`, `title`, `summary`, `context`, `goals`, `constraints`,
  `role`, `deepDive`, `features`, `outcome`, `lessons`, `links`, and `media`.
- Keep technology names, URLs, image paths, and other proper nouns outside
  translated prose where possible.
- Use typed message dictionaries for interface labels and typed project records
  for case-study content.
- Treat missing translations as explicit `[NEEDS INPUT]` during development,
  not as silently copied or empty content in production.

### 3. Translation workflow and review

1. Write and fact-check the source locale first.
2. Extract repeated interface labels into locale dictionaries.
3. Translate project content while preserving headings, links, code terms, and
   evidence.
4. Have a human review meaning, tone, names, technical terms, and
   right-to-left or longer-text layout where applicable.
5. Add a locale only after its content, metadata, navigation, and links are
   complete.

AI may organize or translate supplied facts, but must not invent clients,
metrics, dates, responsibilities, technologies, or outcomes. Mark missing
facts as `[NEEDS INPUT]` and block publication until they are reviewed.

### 4. Per-route and per-project metadata

Create a route metadata helper that receives the locale and project record.
Every index, landing, and project route should define its own:

- localized title and description;
- canonical URL;
- Open Graph and Twitter title, description, URL, image, and image dimensions;
- `og:locale` plus alternate locale values;
- robots behavior for draft, placeholder, or unpublished content.

Use the configured public site origin for absolute URLs. Keep metadata
generation deterministic on the server and avoid using browser-only state.

### 5. Sitemap, robots, canonical, and hreflang

- Generate `sitemap.xml` from the supported locales and published project
  slugs only.
- Exclude drafts, placeholder pages, duplicate aliases, and CMS previews.
- Add `robots.txt` with the public sitemap URL and explicit rules for private
  or development paths.
- Emit one canonical URL per localized page.
- Emit reciprocal `hreflang` links for every translated equivalent, including
  `x-default` where the default route is known.
- Verify that canonical and alternate URLs use the same normalized origin,
  trailing-slash policy, and locale casing.

### 6. JSON-LD and social images

- Add `Person` and `WebSite` JSON-LD at the site level when the identity and
  public URLs are confirmed.
- Add `CreativeWork` or `Article` JSON-LD for project case studies only when
  the project facts, author, dates, and image are verified.
- Escape and serialize JSON-LD through the framework-safe head mechanism; do
  not concatenate untrusted content into script strings.
- Provide a default social image and allow each published project to override
  it with an approved image and meaningful alt/description metadata.

### 7. Accessibility and performance requirements

- Every locale must preserve heading order, link purpose, keyboard navigation,
  focus visibility, language metadata, and meaningful image alternatives.
- Test longer translations for overflow, clipping, wrapping, and responsive
  navigation before publishing.
- Keep above-the-fold content server-renderable and lazy-load below-the-fold
  media and external previews.
- Respect reduced motion in every locale and avoid making translation loading
  block the first meaningful content.
- Prefer optimized local images for SEO/social previews; treat live iframes as
  optional enhancements rather than the only project evidence.

### 8. Implementation order

1. Confirm the public origin, trailing-slash policy, supported locales, and
   translation ownership.
2. Add typed locale/config helpers and a small interface-message dictionary.
3. Add locale-aware route utilities and a localized landing route.
4. Convert showcase content into typed locale-aware project records.
5. Add localized project routes and route-specific metadata.
6. Add canonical/hreflang generation, sitemap, and robots.
7. Add reviewed JSON-LD and social-image handling.
8. Test accessibility, responsive layouts, long translations, builds, and
   production-like crawls.
9. Migrate the stable content model to Payload only if editorial workflows
   justify the added operational complexity.

### 9. Acceptance criteria

- Supported locale routes render directly, refresh correctly, and link only to
  the same locale unless an intentional language switch is used.
- Every published route has unique localized title/description metadata,
  absolute canonical URLs, correct hreflang alternates, and valid social data.
- Sitemap and robots include only public routes and use the configured origin.
- Project pages use verified facts, never silent fabricated fallbacks, and
  clearly identify missing input during development.
- Keyboard, screen-reader, reduced-motion, long-text, mobile, and slow-media
  checks pass for every supported locale.
- Web typecheck, lint, build, and the relevant route/SEO tests pass before
  release.

### Rewrite Env

The Problem (Why it crashed)

In TanStack Start / Vite, import.meta.env strips away variables that aren't prefixed with VITE_ on the client side. When you did { ...process.env, ...import.meta.env }, variables like UPSTREAM_URL became undefined in the browser. Because it was in sharedSchema, t3-env evaluated it on bootup, found undefined, and crashed—even though you weren't using it yet.

The Solution (The "Safe" Way)

1. Move server-only variables out of sharedSchema and into serverSchema.
2. Explicitly separate your runtime environments instead of spreading (...) objects blindly. This prevents secret leaks and ensures NODE_ENV doesn't fall back to defaults in production.

```ts
// ─── STEP 1: DEFINE CONFIG (env.config.ts) ───────────────────────────────────
import { z } from "zod";

export const sharedSchema = {
  NODE_ENV: z.enum(["production", "development", "testing"]).default("development"),
};

export const serverSchema = {
  UPSTREAM_URL: z.string().url(),     // 👈 Kept here so the client bundle completely ignores it
  UPSTREAM_DEV_URL: z.string().url(),
  CMS_INTERNAL_URL: z.string().url(),
};

export const clientSchema = {
  VITE_SITE_PUBLIC_URL: z.string().url(),
};

// ─── STEP 2: EXPLICIT RUNTIME MAPPING (env.ts) ───────────────────────────────
import { createEnv } from "@t3-oss/env-core";
import { serverSchema, clientSchema, sharedSchema } from "./env.config";

export const env = createEnv({
  server: serverSchema,
  client: clientSchema,
  shared: sharedSchema,
  clientPrefix: "VITE_",
  
  // 🛡️ Explicitly map runtimes to prevent undefined crashes and secret leaks
  runtimeEnv: typeof window === "undefined" 
    ? {
        ...process.env,
        NODE_ENV: process.env.NODE_ENV,
      }
    : {
        NODE_ENV: import.meta.env.MODE, // Uses Vite's optimized environment string
        VITE_SITE_PUBLIC_URL: import.meta.env.VITE_SITE_PUBLIC_URL,
      },
      
  emptyStringAsUndefined: true,
});
```
