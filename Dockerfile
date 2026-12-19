FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/site/package.json apps/site/
COPY packages/ui/package.json packages/ui/
RUN npm ci
COPY . .
RUN npm run build --workspace site

FROM alpine:3.22
COPY --from=build /app/apps/site/dist /dist
CMD ["sh", "-c", "find /srv/web -mindepth 1 -delete && cp -a /dist/. /srv/web/"]
