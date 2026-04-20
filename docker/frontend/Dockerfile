FROM node:24-alpine AS base

WORKDIR /workspace

COPY package.json package-lock.json* ./
COPY frontend/package.json frontend/package.json
COPY backend/package.json backend/package.json

RUN npm ci

COPY . .

FROM base AS development

CMD ["npm", "run", "dev", "--workspace", "frontend"]

FROM base AS build

RUN npm run build --workspace frontend

FROM nginx:1.29-alpine AS production

COPY docker/frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /workspace/frontend/dist /usr/share/nginx/html
