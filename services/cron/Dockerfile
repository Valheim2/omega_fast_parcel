# Multi-stage build similar to auth service
FROM node:20-alpine AS base
WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY shared/package.json shared/
COPY services/cron/package.json services/cron/
RUN npm install --no-audit --no-fund

COPY shared/ shared/
COPY services/cron/ services/cron/

FROM base AS dev
WORKDIR /app/services/cron
ENV NODE_ENV=development
CMD ["npm", "run", "dev"]

FROM base AS build
WORKDIR /app/shared
RUN npm run build

WORKDIR /app/services/cron
RUN npm run build

FROM node:20-alpine AS production
WORKDIR /app
ENV NODE_ENV=production

COPY package.json ./ 
COPY shared/package.json shared/
COPY services/cron/package.json services/cron/

RUN npm install --omit=dev --no-audit --no-fund

COPY --from=build /app/shared/dist shared/dist
COPY --from=build /app/services/cron/dist services/cron/dist

WORKDIR /app/services/cron
CMD ["npm", "run", "start"]


