# Personal Blogging Platform

A personal blog, called **Offcuts** in the UI, built with [Laravel for Go](https://laravel.com/go/docs), Inertia and React. You can write, read, edit, delete and search articles.

This is challenge 1 of my [Laravel for Go challenges](../README.md).

## The challenge

Build a Laravel for Go app that powers a personal blog.

- **Difficulty:** Easy
- **Skills:** CRUD for main operations, databases

| Requirement | Status | Where |
| --- | --- | --- |
| Return a list of articles, with filters such as publishing date or tags | Done, with text search and a date range; no tags | `Index` |
| Return a single article by ID | Done | `Show` |
| Create a new article | Done | `Create` |
| Update a single article by ID | Done | `Update` |
| Delete a single article by ID | Done | `Delete` |

## What I built

- **Home page** with the latest article as the hero and the list of articles below it
- **Search and filters** by title and publishing date, kept in the URL so a filtered view can be shared
- **Article page** with edit and delete actions
- **One form for writing and editing**, with server-side validation errors shown beside each field
- **Delete confirmation** dialog
- **Toasts** for successful and failed saves
- **Empty states** for when there are no articles

The static HTML designs I worked from are in [`design/`](design).

## Routes

| Method | Path | Handler | Purpose |
| --- | --- | --- | --- |
| `GET` | `/` | `Index` | List, search and filter articles |
| `GET` | `/write` | `Write` | Show the new article form |
| `POST` | `/write` | `Create` | Create an article |
| `GET` | `/article/{id}` | `Show` | Show one article |
| `GET` | `/article/{id}/edit` | `Edit` | Show the edit form |
| `PATCH` | `/article/{id}/edit` | `Update` | Update an article |
| `DELETE` | `/article/{id}` | `Delete` | Delete an article |

### Filters

`GET /` accepts these query parameters:

| Parameter | Example | Notes |
| --- | --- | --- |
| `q` | `side project` | Searches article titles |
| `from` | `2026-12-01` | Only applied together with `to` |
| `to` | `2026-12-31` | Only applied together with `from` |

### Article fields

| Form field | Rules |
| --- | --- |
| `title` | Required, at least 5 characters |
| `article` | Required, at least 20 characters; stored in the `excerpt` column |
| `author` | At least 3 characters when given |
| `published_at` | Required date |

## Tech stack

- **Backend:** Go 1.27, Laravel for Go 0.4, PostgreSQL
- **Frontend:** React 19, TypeScript, Inertia 3, Tailwind CSS 4, shadcn components on Base UI, nuqs for URL state
- **Tooling:** Vite Plus

## Running it locally

You need Go 1.27+, Node.js (22.18+, 24.11+ or 26+), PostgreSQL and the [Laravel CLI](https://laravel.com/go/docs/installation).

```shell
npm install
cp .env.example .env
laravel key:generate
```

Set `DATABASE_URL` in `.env` to match your PostgreSQL server, then run the migrations and start the app:

```shell
laravel migrate
laravel dev
```

Open <http://localhost:8000>.

## Deployment

The live app is at <https://offcuts-jet.vercel.app>. It runs on Vercel as a container (`Dockerfile.vercel`) holding the Go server and the Inertia SSR server, with a Neon PostgreSQL database.

Pushing changes in this directory to `main` runs [`deploy-blog.yml`](../.github/workflows/deploy-blog.yml), which tests the app, migrates the production database, then deploys. It needs a `VERCEL_TOKEN` repository secret.

The previous version keeps serving while migrations run, so each migration must work with both the old and the new code.

## Useful commands

```shell
go test ./...         # Run the tests
go vet ./...          # Vet the Go code
npm run types:check   # Typecheck the frontend
npm run check         # Lint and check formatting
npm run build         # Build the frontend assets
```

## Where things live

| Path | Contents |
| --- | --- |
| `routes/web.go` | Route definitions |
| `handlers/articles/` | Article handlers and validation rules |
| `models/articles.go` | Article model and its searchable fields |
| `database/migrations/` | Database migrations |
| `resources/js/pages/` | Inertia pages |
| `resources/js/components/` | Shared React components |
