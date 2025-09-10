# ---------------------------
# Base stage (dependencies only)
# ---------------------------
FROM node:20-alpine AS base
WORKDIR /app

# Install dependencies (dev included)
COPY package.json tsconfig.base.json ./
COPY shared/package.json shared/
COPY services/auth/package.json services/auth/
RUN npm install --no-audit --no-fund

# Copy source code
COPY shared/ shared/
COPY services/auth/ services/auth/

# ---------------------------
# Dev stage (hot reload)
# ---------------------------
FROM base AS dev
WORKDIR /app/services/auth
ENV NODE_ENV=development
CMD ["npm", "run", "dev"]

# ---------------------------
# Build stage (production build only)
# ---------------------------
FROM base AS build
WORKDIR /app/shared
RUN npm run build

WORKDIR /app/services/auth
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
COPY services/auth/package.json services/auth/

# Install only production deps
RUN npm install --omit=dev --no-audit --no-fund

# Copy compiled artifacts
COPY --from=build /app/shared/dist shared/dist
COPY --from=build /app/services/auth/dist services/auth/dist

WORKDIR /app/services/auth
CMD ["npm", "run", "start"]
