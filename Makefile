.PHONY: install format lint types test check dev build

install:
	npm ci

format:
	npx prettier --write .

lint:
	npx eslint .
	npx prettier --check .

types:
	npx tsc -b

test:
	npx vitest run

check: lint types test

dev:
	npm run dev --workspace site

build:
	npm run build --workspace site
