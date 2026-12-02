# LuckyPlans landing page

The public LuckyPlans site is a standalone React and Vite app.

## Local development

Use Node.js 22.13 or newer and pnpm 11.5.3.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:5173. To point the landing links at other services, set
`VITE_APP_URL` and `VITE_DOCS_URL` in `.env.local` before starting Vite or
building. The defaults are `/login` and `/docs`.

```sh
pnpm lint
pnpm type-check
pnpm test
pnpm build
```

## Docker and deployment

```sh
docker build -t luckyplans/landing:latest .
docker run --rm -p 8080:8080 luckyplans/landing:latest
```

Set `VITE_APP_URL` and `VITE_DOCS_URL` with Docker build arguments to bake
different destinations into the static bundle.

The GitHub workflow publishes `ghcr.io/takeshi-su57/landing:sha-<commit>` from
`main`. It builds with the production app and docs URLs. After the workflow
passes, set `landing.image.tag` in
`infrastructure/helm/luckyplans/values.prod.yaml` in the LuckyPlans monorepo to
the new SHA tag. ArgoCD deploys that pinned image. The existing GHCR package
needs write access for this repository's GitHub Actions workflow.
