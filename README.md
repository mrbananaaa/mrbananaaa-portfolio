# mrbananaaa — Developer Portfolio

A personal developer portfolio built to showcase my work, technical experience, and selected projects. More than a static portfolio, this project explores a content-driven architecture with a dedicated CMS, reusable UI packages, and a modern full-stack React application.

- **Live Website:** [mrbananaaa.vercel.app](https://mrbananaaa.vercel.app)  
- **Repository:** [github.com/mrbananaaa/mrbananaaa-portfolio](https://github.com/mrbananaaa/mrbananaaa-portfolio)
- **Instagram (hehe):** [https://www.instagram.com/mr.bananaaa69](https://www.instagram.com/mr.bananaaa69/)
- **Email:** [Mail me](mailto:mailme.mrbananaaaid@gmail.com)

## Overview

This repository contains my personal portfolio and its content management system.

I built it with the intention of having full control over the presentation, content structure, and underlying architecture rather than relying on a prebuilt portfolio template or third-party website builder.

The application is organized as a pnpm workspace monorepo, separating the public-facing website, CMS, and shared packages into independent applications and modules.

The frontend uses TanStack Start and React, while Payload CMS handles content management and provides the API consumed by the website.

The project also serves as a practical exploration of modern full-stack development, including server-side rendering, typed environment configuration, reusable component systems, CMS integration, and containerized development.

## Applications

| Application | Description |
| --- | --- |
| `apps/web` | Public-facing portfolio built with TanStack Start and React. |
| `apps/cms` | Headless CMS powered by Payload CMS for managing portfolio content. |

## Architecture

The repository follows a straightforward monorepo structure without introducing an additional monorepo orchestration tool.

```text
mrbananaaa-portfolio/
├── apps/
│   ├── web/                 # Portfolio website
│   └── cms/                 # Payload CMS
│
├── packages/
│   ├── ui/                  # Shared UI components and styles
│   ├── config/              # Shared configuration
│   ├── constants/           # Shared application constants
│   └── types/               # Shared TypeScript types
│
├── docker/
│   ├── compose.yaml
│   ├── compose.dev.yaml
│   ├── compose.staging.yaml
│   ├── web.Dockerfile
│   └── cms.Dockerfile
│
├── infra/
│   └── caddy/               # Reverse proxy configuration
│
├── package.json
├── pnpm-workspace.yaml
└── pnpm-lock.yaml
```

### Technology Stack

**Frontend**
- [React 19](https://react.dev/)
- [TanStack Start](https://tanstack.com/start/latest)
- [TanStack Router](https://tanstack.com/router/latest)
- [TanStack Query](https://tanstack.com/query/latest)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)

**Content Management**
- [Payload CMS 3](https://payloadcms.com/)
- [Lexical](https://lexical.dev/) rich-text editor
- Payload Live Preview
- [PostgreSQL](https://www.postgresql.org/)

**UI & Animation**
- [Base UI](https://base-ui.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [GSAP](https://gsap.com/)
- [Motion](https://motion.dev/)
- [Lenis](https://lenis.darkroom.engineering/)

**Developer Experience & Infrastructure**
- TypeScript
- pnpm workspaces
- Zod
- Envin
- Biome
- Vitest
- React Testing Library
- Playwright
- Docker
- Caddy

**External Services**
- S3-compatible object storage for media
- Resend for email delivery

## Key Implementation Details

### 1. Monorepo Architecture

I use pnpm workspaces to organize multiple applications and shared packages within a single repository.

This keeps application boundaries explicit while allowing reusable components, configuration, constants, and types to be maintained centrally.

Shared packages use workspace dependencies and direct subpath exports rather than relying on large barrel exports.

### 2. Headless CMS Integration

Payload CMS acts as the content management layer rather than coupling content directly to frontend components.

The CMS includes collections for:

- Projects
- Categories
- Technologies
- Images
- Documents
- Users

It also provides a landing page global for managing homepage content.

The website consumes CMS data through its own integration layer, keeping content retrieval separate from presentation.

### 3. Live Preview

The project integrates Payload Live Preview with the React frontend.

This provides a content editing workflow where changes can be previewed on the website without treating the CMS admin interface as the final presentation layer.

### 4. Shared UI System

The `packages/ui` workspace contains reusable UI components, hooks, utilities, and global styles.

Both applications can consume shared UI resources without duplicating their implementations.

### 5. Environment Configuration

Environment variables are validated using Envin and Zod.

The configuration distinguishes shared, server-only, and client-exposed variables, helping prevent accidental exposure of server configuration in client bundles.

### 6. Testing

Testing focuses on behavior that matters at application boundaries.

The web application uses Vitest, jsdom, and React Testing Library for component and interaction tests.

The CMS uses Vitest integration tests and Playwright for browser-level testing.

## Getting Started

You can run the applications locally without Docker. The following instructions cover the development setup.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) 24 or newer
- [pnpm](https://pnpm.io/) 12.15.0
- PostgreSQL
- An S3-compatible storage service for CMS media functionality
- A Resend account/API key for email functionality

### 1. Clone the repository

```bash
git clone https://github.com/mrbananaaa/mrbananaaa-portfolio.git

cd mrbananaaa-portfolio
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Both applications require their own environment configuration.

Copy the example files:

```bash
cp apps/web/.env.example apps/web/.env.development.local

cp apps/cms/.env.example apps/cms/.env.development.local
```

Update the values according to your local environment.

**Web — `apps/web/.env.development.local`**

```env
NODE_ENV=development
PORT=3000
HOST=0.0.0.0

PAYLOAD_UPSTREAM_URL=http://localhost:3001
UPSTREAM_DEV_URL=http://localhost:3000

VITE_UPSTREAM_URL=http://localhost:3001
VITE_SITE_URL=http://localhost:3000
```

**CMS — `apps/cms/.env.development.local`**

```env
NODE_ENV=development
PORT=3001
HOST=0.0.0.0

PAYLOAD_SECRET=YOUR_BASE64_SECRET

PAYLOAD_ADMIN_EMAIL=admin@example.com
PAYLOAD_ADMIN_USERNAME=admin
PAYLOAD_ADMIN_PASSWORD=YOUR_LOCAL_PASSWORD

POSTGRESS_CONNECTION_STRING=YOUR_POSTGRESQL_CONNECTION_STRING

UPSTREAM_DEV_URL=http://localhost:3001
LANDING_UPSTREAM_URL=http://localhost:3000
SITE_UPSTREAM_URL=http://localhost:3000

S3_ACCESS_KEY_ID=YOUR_BASE64_ACCESS_KEY
S3_SECRET=YOUR_BASE64_SECRET_KEY
S3_BUCKET=YOUR_BUCKET_NAME
S3_ENDPOINT=YOUR_S3_ENDPOINT
S3_PUBLIC_DOMAIN_URL=YOUR_PUBLIC_STORAGE_URL
S3_PUBLIC_DEV_URL=YOUR_DEV_STORAGE_URL

EMAIL_FROM_ADDRESS=admin@example.com
EMAIL_FROM_NAME=Portfolio CMS
RESEND_API_KEY=YOUR_RESEND_API_KEY

SEED_DB=false
STANDALONE_BUILD=false
```

Generate a Payload secret using:

```bash
openssl rand -base64 32
```

The CMS environment schema validates the S3 credentials as Base64 strings. Supply properly encoded credentials and valid service endpoints.

The CMS currently uses its PostgreSQL adapter for application data. Configure a reachable PostgreSQL instance and the required external service credentials before starting the CMS.

**Note:** The example environment files contain placeholders, not production-ready credentials. Never commit your local environment files or real secrets.

### 4. Start the applications

Open two terminal sessions from the repository root.

**Terminal 1 — CMS**

```bash
pnpm --filter cms dev -- --port 3001
```

**Terminal 2 — Portfolio website**

```bash
pnpm --filter web dev
```

The applications should now be accessible at:

| Application | URL |
| --- | --- |
| Portfolio | http://localhost:3000 |
| Payload Admin | http://localhost:3001/admin |

You can use the Payload admin interface to manage content consumed by the portfolio website.

> The applications are started separately because both development servers have their own default port configuration. The root `pnpm dev` script starts workspace applications in parallel without automatically assigning distinct ports.

## Available Scripts

### Root-level commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start workspace development scripts in parallel. |
| `pnpm build` | Build all applications. |
| `pnpm typecheck` | Run TypeScript checks across the workspace. |
| `pnpm lint` | Run Biome linting. |
| `pnpm test` | Run web tests and CMS integration tests. |
| `pnpm format` | Format repository files using Biome. |

### Application-specific commands

**Web**

```bash
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web start
pnpm --filter web test
pnpm --filter web typecheck
```

**CMS**

```bash
pnpm --filter cms dev
pnpm --filter cms build
pnpm --filter cms start
pnpm --filter cms test:int
pnpm --filter cms test:e2e
pnpm --filter cms typecheck
```

For browser-based CMS testing, run:

```bash
pnpm --filter cms test:e2e
```

Playwright manages its configured CMS development server through the test configuration.

## Docker Development

The repository also includes Docker configurations for running the applications behind Caddy.

The development Compose configuration starts:

- Portfolio web application
- Payload CMS
- Caddy reverse proxy

To build the development images:

```bash
pnpm dev:build
```

Start the services:

```bash
pnpm dev:up
```

View logs:

```bash
pnpm dev:logs
```

Stop the services:

```bash
pnpm dev:down
```

Docker development uses the environment files configured in `docker/compose.dev.yaml`.

Refer to the Docker configuration and individual Dockerfiles for additional deployment details.

## Development Philosophy

A few principles guide how I approach this project:

- **Keep things simple:** Prefer straightforward solutions over unnecessary abstractions.
- **Clear boundaries:** Separate applications and responsibilities without making the architecture unnecessarily complex.
- **Type safety:** Use TypeScript and runtime validation to make application contracts more predictable.
- **Reusable components:** Share UI and configuration where reuse provides actual value.
- **Maintainability:** Keep dependencies, tooling, and development workflows manageable.
- **Incremental development:** Build features around real requirements instead of implementing infrastructure without a practical need.

## Current Status

This repository is an actively developed personal portfolio project.

The core architecture, frontend, CMS integration, and development infrastructure are in place. Some functionality and improvements may still evolve as the portfolio grows.

The repository represents an ongoing effort to build and maintain a production-oriented application while exploring modern full-stack web development practices.

## Links

- **Live Portfolio:** https://mrbananaaa.vercel.app
- **GitHub:** https://github.com/mrbananaaa
- **Repository:** https://github.com/mrbananaaa/mrbananaaa-portfolio

---

Made with 💛 by [mrbananaaa](https://github.com/mrbananaaa).
