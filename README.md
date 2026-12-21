# saturn.web

Part of Project Saturn. See the workspace `brain/` folder for the design.

## Setup

Requires Node 24 (`nvm use`).

```
make install
```

## Make targets

| Target         | What it does                          |
| -------------- | ------------------------------------- |
| `make install` | `npm ci`                              |
| `make format`  | Format every file with Prettier       |
| `make lint`    | ESLint and `prettier --check`         |
| `make types`   | `tsc -b` across all packages          |
| `make test`    | Vitest for all packages               |
| `make check`   | lint, types, test                     |
| `make dev`     | Start the Vite dev server             |
| `make build`   | Build `apps/site` to `apps/site/dist` |

## Storybook

Run these from the repo root:

```
npm run storybook        # dev server on http://localhost:6006
npm run build-storybook  # static build
```

They run the scripts of the same name in `packages/ui`.

## Layout

- `packages/ui` (`@saturn/ui`): the design system; presentational components only.
- `apps/site`: the Vite + React site.

## Docker image

The site is static files, so the image is a one-shot copier, not a running service.

```
docker build -t saturn-web .
```

The build stage runs `npm ci` and builds `apps/site` on Node 24. The final Alpine stage holds only the built files. Its command empties `/srv/web` and copies the build into it, then exits. Mount the volume Caddy serves at `/srv/web`:

```
docker run --rm -v web_dist:/srv/web saturn-web
```
