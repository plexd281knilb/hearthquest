# syntax=docker/dockerfile:1
ARG BASE_IMAGE=node:24-alpine
FROM ${BASE_IMAGE}

WORKDIR /app

# Install curl for container healthchecks
RUN apk add --no-cache curl

ARG CONTAINER_ICON_URL=https://raw.githubusercontent.com/plexd281knilb/hearthquest/dev/assets/hearthquest-icon.png
LABEL maintainer="plexd281knilb" \
      net.unraid.docker.icon="${CONTAINER_ICON_URL}" \
      org.opencontainers.image.icon="${CONTAINER_ICON_URL}" \
      net.unraid.docker.webui="http://[IP]:[PORT:3000]"

# Install workspace dependencies first so source edits preserve npm layer cache
COPY package.json package-lock.json ./
COPY packages/shared-types/package.json ./packages/shared-types/package.json
COPY packages/srd-rules/package.json ./packages/srd-rules/package.json
COPY apps/quest-ai-bridge/package.json ./apps/quest-ai-bridge/package.json
COPY apps/quest-vtt/package.json ./apps/quest-vtt/package.json
COPY apps/quest-admin/package.json ./apps/quest-admin/package.json
RUN --mount=type=cache,target=/root/.npm \
    npm ci --prefer-offline --no-audit || npm install --prefer-offline --no-audit

COPY tsconfig.base.json version.json ATTRIBUTION.md ./
COPY packages ./packages
COPY apps ./apps
COPY scripts ./scripts
COPY assets ./assets

RUN mkdir -p /app/data && chown -R node:node /app/data

USER node

EXPOSE 3000 3001 8000

ENV NODE_ENV=production \
    PORT_VTT=3000 \
    PORT_ADMIN=3001 \
    PORT_AI=8000 \
    HEARTHQUEST_DATA_DIR=/app/data

VOLUME ["/app/data"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD curl -fsS http://127.0.0.1:${PORT_VTT:-3000}/api/health || exit 1

CMD ["npm", "run", "start:all"]
