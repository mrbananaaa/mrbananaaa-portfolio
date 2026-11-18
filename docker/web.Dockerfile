# -----------------------------------------------
# Base
# -----------------------------------------------

FROM node:24-alpine AS base

COPY --from=ghcr.io/pnpm/pnpm:12-alpine /opt/pnpm /opt/pnpm
RUN ln -s /opt/pnpm/pnpm /usr/local/bin/pnpm

RUN apk add --no-cache libc6-compat
WORKDIR /app

# -----------------------------------------------
# Development
# -----------------------------------------------

FROM base AS dev

ENV NODE_ENV=development

COPY . .

RUN --mount=type=cache,id=pnpm-store,target=/var/cache/pnpm \
  pnpm install --store-dir /var/cache/pnpm --frozen-lockfile

EXPOSE 3000

CMD ["pnpm", "--filter", "web", "dev", "--port", "3000", "--host", "0.0.0.0"]

# -----------------------------------------------
# Build
# -----------------------------------------------

FROM base AS builder

ENV NODE_ENV=production
ENV VITE_SITE_PUBLIC_URL=https://dev.banana.com
ENV UPSTREAM_URL=https://dev.banana.com
ENV UPSTREAM_DEV_URL=https://dev.banana.com
ENV CMS_INTERNAL_URL=http://caddy:80/cms

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

COPY apps/web/package.json ./apps/web/package.json
COPY apps/cms/package.json ./apps/cms/package.json

COPY packages/ui/package.json ./packages/ui/package.json
COPY packages/config/package.json ./packages/config/package.json
COPY packages/constants/package.json ./packages/constants/package.json
COPY packages/types/package.json ./packages/types/package.json

RUN --mount=type=cache,id=shared-pnpm-store,target=/var/cache/pnpm,sharing=locked \
  pnpm install \
    --store-dir /var/cache/pnpm \
    --frozen-lockfile

COPY . .

RUN pnpm --filter web build

RUN --mount=type=cache,id=shared-pnpm-store,target=/var/cache/pnpm,sharing=locked \
  pnpm --filter web --prod deploy \
    --store-dir=/var/cache/pnpm \
    /prod/web

# -----------------------------------------------
# Production
# -----------------------------------------------

FROM node:24-alpine AS runner

RUN apk add --no-cache libc6-compat

ENV NODE_ENV=production
ENV VITE_SITE_URL=https://dev.banana.com
ENV UPSTREAM_URL=https://dev.banana.com
ENV UPSTREAM_DEV_URL=https://dev.banana.com
ENV CMS_INTERNAL_URL=http://entry-point:80/cms
ENV PORT=3000
ENV HOST=0.0.0.0

WORKDIR /app

COPY --from=builder --chown=node:node /prod/web/ ./
COPY --from=builder --chown=node:node \
    /app/apps/web/.output ./.output

USER node

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
