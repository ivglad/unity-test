# Журнал работ

Учёт выполненных работ на объекте - дата, вид работ, объём с единицей измерения и исполнитель. Есть фильтр по диапазону дат, сортировка, создание, редактирование и удаление записей, а также справочник видов работ отдельной таблицей.

## Стек и почему так

- **Фронтенд** - React + TypeScript + Vite, TanStack Query, Tailwind v4, shadcn/ui. React и строгие типы; TanStack Query для управления асинхронным состоянием сервера; Tailwind для стилей.
- **Бэкенд** - NestJS и Drizzle ORM. NestJS для модульной архитектуры, Drizzle - SQL-first миграции и типобезопасные запросы к PostgreSQL.
- **База** - PostgreSQL.
- **Запуск** - Docker Compose. Один контур: шлюз `nginx`, `frontend`, `backend`, `db`.

## Запуск

Нужен Docker c плагином Compose и `make`.

Первичный запуск (инициализация проекта):

```bash
make init
```

Команда создаст `.env` из шаблона (если его нет), соберёт образы и поднимет контейнеры. Миграции БД выполняются на старте backend.
Также в `init` включена установка хостовых зависимостей (`npm ci`) для IDE и локальных линтеров.
После инициализации в БД будут сиды: 6 видов работ и 3 стартовые записи журнала.

Повторный запуск уже инициализированного проекта:

```bash
make up
```

Отдельная установка зависимостей на хосте (`node_modules` для IDE и линтеров):

```bash
make init-deps
```

После старта доступно:

- Приложение и шлюз - `http://localhost:39080`
- Проверка состояния бэкенда - `http://localhost:39080/api/health`

Остановить всё: `make down`. Логи: `make logs`. Статус: `make ps`.

### Если порты заняты

Значения по умолчанию заданы в `.env.example`. При конфликте правьте `HOST_PORT` (шлюз) и `DB_PORT` (проброс БД на хост) в `.env` и пересоздайте контур: `make restart`.

## API

Все маршруты под префиксом `/api`:

- `GET /api/health`
- `GET /api/work-types`, `POST /api/work-types`, `PATCH /api/work-types/:id`, `DELETE /api/work-types/:id`
- `GET /api/work-entries?dateFrom=YYYY-MM-DD&dateTo=YYYY-MM-DD&sort=workDate:asc|workDate:desc`
- `POST /api/work-entries`, `PATCH /api/work-entries/:id`, `DELETE /api/work-entries/:id`

## Проверки

Линт, типы и тесты запускаются из корня:

```bash
npm install
npm run review:fix
npm run typecheck
npm run test --workspaces --if-present
```

## Структура

- `frontend/` - React-приложение (Vite dev-сервер внутри контейнера).
- `backend/` - NestJS + Drizzle, миграции в `backend/drizzle/`.
- `docker/` - Dockerfile-ы сервисов и конфиг nginx.
- `docker-compose.yml`, `Makefile`, `.env.example` - описание среды.
