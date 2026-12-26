# syntax=docker/dockerfile:1

# Stage 1: production dependencies only
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Stage 2: what actually runs
FROM node:24-slim
ENV NODE_ENV=production
WORKDIR /app

# package.json is needed at run time: "type": "module" makes the .js files ES modules
COPY --chown=node:node package.json ./
COPY --chown=node:node --from=deps /app/node_modules ./node_modules
COPY --chown=node:node src ./src

USER node
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 4000) + '/api/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"

# Run node directly (not through npm) so SIGTERM reaches the app
CMD ["node", "src/server.js"]
