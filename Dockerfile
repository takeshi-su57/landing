FROM node:26-alpine AS builder
RUN apk add --no-cache libc6-compat
RUN npm install -g pnpm@11.5.3
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .

ARG VITE_APP_URL=/login
ARG VITE_DOCS_URL=/docs
ENV VITE_APP_URL=${VITE_APP_URL}
ENV VITE_DOCS_URL=${VITE_DOCS_URL}
RUN pnpm build

FROM nginxinc/nginx-unprivileged:1.27-alpine AS runner
USER root
ARG SECURITY_UPGRADE_CACHE_BUST=manual
RUN echo "security upgrade cache bust: ${SECURITY_UPGRADE_CACHE_BUST}" \
    && apk upgrade --no-cache
COPY --from=builder /app/dist /usr/share/nginx/html

USER 101
EXPOSE 8080
