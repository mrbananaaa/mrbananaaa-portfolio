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

CMD ["pnpm", "--filter", "cms", "dev", "--port", "3000", "-H", "0.0.0.0"]

# -----------------------------------------------
# Build
# -----------------------------------------------

FROM base AS builder

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
ENV DATABASE_URL=file:./.db
ENV PAYLOAD_SECRET=REDACTED_SECRET
ENV NEXT_OUTPUT_STANDALONE=true
# preview usage only
ENV PAYLOAD_ADMIN_EMAIL=mailme.mrbananaaaid@gmail.com
ENV PAYLOAD_ADMIN_USERNAME=mrbananaaa
ENV PAYLOAD_ADMIN_PASSWORD=REDACTED_SECRET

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

RUN mkdir -p apps/cms/public

RUN pnpm --filter cms build

# -----------------------------------------------
# Production
# -----------------------------------------------

FROM node:24-alpine AS runner
RUN apk add --no-cache libc6-compat

ENV NODE_ENV=production
ENV DATABASE_URL=file:./.db
ENV PAYLOAD_SECRET=REDACTED_SECRET
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
# preview usage only
ENV PAYLOAD_ADMIN_EMAIL=mailme.mrbananaaaid@gmail.com
ENV PAYLOAD_ADMIN_USERNAME=mrbananaaa
ENV PAYLOAD_ADMIN_PASSWORD=REDACTED_SECRET

WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs \
  /app/apps/cms/.next/standalone ./

# WARN: JUST FOR PREVIEW
COPY --from=builder --chown=nextjs:nodejs \
  /app/apps/cms/.db ./apps/cms

COPY --from=builder --chown=nextjs:nodejs \
  /app/apps/cms/.next/static ./apps/cms/.next/static

COPY --from=builder --chown=nextjs:nodejs \
  /app/apps/cms/public ./apps/cms/public

RUN mkdir -p /app/apps/cms/.next \
    && chown -R nextjs:nodejs /app/apps/cms/.next

USER nextjs

CMD ["node", "apps/cms/server.js"]
