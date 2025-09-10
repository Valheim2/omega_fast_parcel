# ---------------------------
# Base stage (dependencies only)
# ---------------------------
FROM node:20-alpine AS base
WORKDIR /app

# Install dependencies (dev included)
COPY package.json tsconfig.base.json ./
COPY shared/package.json shared/
COPY services/web/package.json services/web/
RUN npm install --no-audit --no-fund

# Copy source code
COPY shared/ shared/
COPY services/web/ services/web/

# ---------------------------
# Dev stage (hot reload)
# ---------------------------
FROM base AS dev
WORKDIR /app/services/web
ENV NODE_ENV=development
CMD ["npm", "run", "dev"]

# ---------------------------
# Build stage (production build only)
# ---------------------------
FROM base AS build
WORKDIR /app/shared
RUN npm run build

WORKDIR /app/services/web
RUN npm run build

# ---------------------------
# Production stage (compiled code + prod deps)
# ---------------------------
FROM node:20-alpine AS production
WORKDIR /app
ENV NODE_ENV=production

# Copy only package.json files
COPY package.json ./ 
COPY shared/package.json shared/
COPY services/web/package.json services/web/

# Install only production deps
RUN npm install --omit=dev --no-audit --no-fund

# Copy compiled artifacts
COPY --from=build /app/shared/dist shared/dist
COPY --from=build /app/services/web/.next services/web/.next

WORKDIR /app/services/web
CMD ["npm", "run", "start"]