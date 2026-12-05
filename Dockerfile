# Storefront (frontend/) image for servers, built by .github/workflows/docker-images.yml. Build context = repo root.
# NEXT_PUBLIC_* values and the admin origin (frame-ancestors header) are fixed at build time; API_PROXY_TARGET is
# read at run time (where the server reaches the AgainERP API, e.g. http://api:8000 on the Docker network).
FROM node:22-alpine AS builder

WORKDIR /app

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY frontend ./

ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_ADMIN_ORIGIN
ARG API_PROXY_TARGET
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_ADMIN_ORIGIN=$NEXT_PUBLIC_ADMIN_ORIGIN \
    API_PROXY_TARGET=$API_PROXY_TARGET \
    NEXT_TELEMETRY_DISABLED=1

RUN npm run build

FROM node:22-alpine AS runner

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000

WORKDIR /app

COPY --from=builder --chown=node:node /app ./

USER node

EXPOSE 3000

CMD ["node_modules/.bin/next", "start", "-H", "0.0.0.0", "-p", "3000"]
