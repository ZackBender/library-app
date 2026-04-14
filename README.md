# Library App

Веб-приложение для просмотра библиотеки книг с возможностью чтения фрагментов.

## Стек

- **Vue 3** + TypeScript
- **Pinia** — управление состоянием
- **Vue Router** — маршрутизация
- **Vite** — сборка
- **json-server** — REST API на основе `db.json`

## Запуск

```sh
npm install
```

Запустить бэкенд (json-server на порту 3000) и фронтенд одновременно в двух терминалах:

```sh
# Терминал 1 — API сервер
npm run server

# Терминал 2 — фронтенд
npm run dev
```

Приложение откроется на [http://localhost:5173](http://localhost:5173)

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm run dev` | Фронтенд с hot-reload |
| `npm run server` | json-server API (`db.json`) |
| `npm run build` | Продакшн-сборка |
| `npm run lint` | Линтинг (oxlint + eslint) |
| `npm run format` | Форматирование (prettier) |

## Структура

```
src/
├── components/     # BookCard, BookReader, SimilarBooks
├── views/          # BookListView, BookDetailView
├── stores/         # Pinia store (bookStore)
├── services/       # bookService — запросы к API
├── router/         # Vue Router
└── types/          # TypeScript типы
```
