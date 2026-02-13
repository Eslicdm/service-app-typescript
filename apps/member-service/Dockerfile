# Image size 481mb
# Stage 1: Install dependencies
FROM oven/bun:1-alpine AS deps
WORKDIR /app
COPY package.json bun.lockb* ./
RUN bun install --frozen-lockfile

# Stage 2: Build the application
FROM oven/bun:1-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build member-service

# Stage 3: Production runner
FROM oven/bun:1-alpine AS runner
WORKDIR /app

# Install curl for healthcheck (required by docker-compose.yml)
RUN apk add --no-cache curl

ENV NODE_ENV=production

# Install production dependencies only to keep image small
COPY package.json bun.lockb* ./
RUN bun install --frozen-lockfile --production

COPY --from=builder /app/dist/apps/member-service ./dist

USER bun
EXPOSE 8090

CMD ["bun", "dist/main.js"]