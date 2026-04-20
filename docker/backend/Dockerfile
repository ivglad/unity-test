FROM node:24-alpine AS base

WORKDIR /workspace

COPY package.json package-lock.json* ./
COPY frontend/package.json frontend/package.json
COPY backend/package.json backend/package.json

RUN npm ci

COPY . .

FROM base AS development

CMD ["npm", "run", "dev", "--workspace", "backend"]

FROM base AS build

RUN npm run build --workspace backend

FROM node:24-alpine AS production

WORKDIR /workspace

COPY package.json package-lock.json* ./
COPY backend/package.json backend/package.json
COPY --from=base /workspace/node_modules ./node_modules
COPY --from=base /workspace/backend/node_modules ./backend/node_modules
COPY --from=build /workspace/backend/dist ./backend/dist
COPY --from=build /workspace/backend/drizzle.config.ts ./backend/drizzle.config.ts
COPY --from=build /workspace/backend/drizzle ./backend/drizzle

CMD ["npm", "run", "start", "--workspace", "backend"]
