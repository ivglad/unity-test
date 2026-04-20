.ONESHELL:
default: help

DOCKER_COMPOSE = docker compose
COLOR_INFO = \033[36m
COLOR_SUCCESS = \033[32m
COLOR_ERROR = \033[31m
COLOR_RESET = \033[0m

.PHONY: help
help: ## Список команд
	@egrep -h '\s##\s' Makefile | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "$(COLOR_INFO)%-20s$(COLOR_RESET) %s\n", $$1, $$2}'

.PHONY: env
env: ## Создание .env из шаблона
	@if [ ! -f .env ]; then cp .env.example .env; echo "Создан .env"; else echo ".env уже существует"; fi

.PHONY: build
build: ## Сборка dev-образов
	@$(DOCKER_COMPOSE) build

.PHONY: init
init: ## Первичная инициализация (.env, сборка, запуск)
	@if [ ! -f .env ]; then cp .env.example .env; echo "Создан .env"; else echo ".env уже существует"; fi
	@$(MAKE) init-deps
	@$(DOCKER_COMPOSE) up -d --build

.PHONY: init-deps
init-deps: ## Установка зависимостей на хосте для IDE/линтеров
	@npm ci

.PHONY: up
up: ## Запуск dev-контура
	@if [ ! -f .env ]; then echo "$(COLOR_ERROR).env не найден. Выполните make init$(COLOR_RESET)"; exit 1; fi
	@$(DOCKER_COMPOSE) up -d

.PHONY: down
down: ## Остановка dev-контура
	@$(DOCKER_COMPOSE) down

.PHONY: restart
restart: ## Пересоздание dev-контура
	@$(DOCKER_COMPOSE) up -d --force-recreate

.PHONY: logs
logs: ## Логи dev-контура
	@$(DOCKER_COMPOSE) logs -f

.PHONY: ps
ps: ## Статус контейнеров
	@$(DOCKER_COMPOSE) ps

.PHONY: backend-migrate
backend-migrate: ## Прогон миграций backend
	@$(DOCKER_COMPOSE) up -d db
	@ATTEMPTS=60; \
	until $(DOCKER_COMPOSE) exec -T db sh -lc 'pg_isready -U "$${POSTGRES_USER}" -d "$${POSTGRES_DB}" >/dev/null 2>&1'; do \
	  ATTEMPTS=$$((ATTEMPTS-1)); \
	  if [ $$ATTEMPTS -le 0 ]; then \
	    echo "$(COLOR_ERROR)PostgreSQL не готова$(COLOR_RESET)"; \
	    exit 1; \
	  fi; \
	  sleep 1; \
	done
	@$(DOCKER_COMPOSE) run --rm --no-deps backend npm run db:migrate --workspace backend

.PHONY: lint
lint: ## Линт и policy-проверки
	@npm run lint

.PHONY: typecheck
typecheck: ## Проверка типов
	@npm run typecheck
