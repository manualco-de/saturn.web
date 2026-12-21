.PHONY: install format lint types api-types test check dev storybook build

install:
	npm ci

format:
	npx prettier --write .

lint:
	npx eslint .
	npx prettier --check .

types:
	npx tsc -b

api-types:
	npm run api:types:check --workspace site

test:
	npx vitest run

check: lint api-types types test

dev:
	npm run dev --workspace site

storybook:
	npm run storybook --workspace @saturn/ui

build:
	npm run build --workspace site
	npm run build-storybook --workspace @saturn/ui
