# BookStore

[![CI](https://github.com/Starlight-Tree/BookStore/actions/workflows/test.yml/badge.svg)](https://github.com/Starlight-Tree/BookStore/actions/workflows/test.yml)

English | [日本語](README.ja.md)

A fictional online bookstore, "Starlight Books", built as an assignment for everiGo, an IT training program run in Kitakyushu, Japan (PHP 8.1, Laravel 9, PostgreSQL 18, Docker Compose, React). Visitors browse books, news and a blog, read company pages and send an inquiry; they can register and sign in. The book titles, news and company data are all generated dummy data.

**[Live demo](https://bookstore.starlight-tree.workers.dev)** (hosted on Google Cloud Run; the first load can be slow)

**Demo account** (email / password)

```text
admin@example.com
```

```text
StarlightDemo2026
```

| Top: logo, navigation and a banner carousel |
|---|
| <a href="docs/screenshots/01-top.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/01-top-dark.jpg"><img alt="Top page: logo, navigation and a banner carousel" src="docs/screenshots/01-top.jpg"></picture></a> |

| Books (search, sort and page size) | Book detail |
|---|---|
| <a href="docs/screenshots/02-books.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/02-books-dark.jpg"><img alt="Book list: search form, sort and page-size buttons, and a cover grid" src="docs/screenshots/02-books.jpg"></picture></a> | <a href="docs/screenshots/03-book-detail.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/03-book-detail-dark.jpg"><img alt="Book detail: cover, author, release date, price, size, page count, stock status and ISBN" src="docs/screenshots/03-book-detail.jpg"></picture></a> |

## Features

- **Books:** list, detail pages and a new-releases page, with authors, series, page count, stock status and sales tax. The top page shows recommended books, new releases and upcoming ones.
- **News, blog and company pages:** news and blog show published entries only (unpublished ones return 404). The company pages include a contact form that validates, confirms, then saves the inquiry.
- **Accounts:** register, sign in and edit the profile (Laravel Breeze), with Japanese screens and messages.
- **Dark mode:** follows the OS setting, with a button in the header. The Laravel pages and `/store/` share the choice.
- **Cover images:** served from [hondana/](hondana/), the PHP 7.3 admin sample provided by the program (MySQL only, so it is no longer started). The MySQL version is tagged `mysql-version`.
- **React app at `/store/`:** a storefront (React 18, TypeScript, Chakra UI) on the Shopify Storefront API. The Shopify settings are not in this repository, so it loads but shows no products.
- **Dummy data:** a seeder (Faker) creates 300 books, 250 news entries, 12 blog posts and 3 company records.

## Development approach

**A 2022 course assignment, extended in December 2026 with AI assistance under written rules.**

- **Rules for the AI:** [CLAUDE.md](CLAUDE.md) says where each command runs, what needs approval (pushes, history rewrites) and what must never be committed.
- **Design records:** the database, the screens and the deployment are each written down ([docs/database.md](docs/database.md), [docs/screens.md](docs/screens.md), [docs/deployment.md](docs/deployment.md)).
- **Verification:** PHPUnit in the dev container against a throwaway PostgreSQL, and in CI on every push. Never run the tests against the development database: they reset it.

## Quick start

```bash
docker compose up -d --build laravel postgres
docker compose exec laravel php artisan migrate        # the contacts table (the other tables are loaded on first start)
docker compose exec laravel php artisan db:seed        # dummy books, news, blog posts and company data
docker compose run --rm node sh -c 'npm ci && npm run build'   # React app into laravel/public/store
```

Open <http://localhost:90>. The database lives in `docker/postgres/data/` (not in Git); to start from an empty database, stop the containers and delete that folder.

The React build is optional: the Laravel pages work without it, and `/store/` shows products only with the Shopify settings ([react/README.md](react/README.md)).

Development happens in the dev container (`.devcontainer/`, "Reopen in Container" in VS Code). Inside it, `scripts/dev.sh` adds the tables and the dummy data, and serves the same pages at <http://localhost>.

## How it works

```mermaid
flowchart LR
    V["Visitor"] --> R["Laravel<br/>routes and controllers"]
    R --> M["Eloquent models"]
    M --> DB[("PostgreSQL")]
    R --> T["Blade pages<br/>(Japanese UI,<br/>dark mode)"]
    H["Cover images<br/>from hondana/"] --> T
```

Laravel serves every page: a controller reads books, news and blog posts through Eloquent and renders a Blade page. News and blog return published entries only, and the contact form validates the input, shows a confirmation page, then saves the inquiry. Details: [docs/screens.md](docs/screens.md) and [docs/database.md](docs/database.md) (both in Japanese).

## Architecture

### Local (Docker Compose)

```mermaid
flowchart LR
    B[Browser] --> L["Laravel 9 on Apache<br/>laravel (:90)"]
    L --> DB[("PostgreSQL 18<br/>postgres (:5432)")]
    L -. "/store/ (React build)" .-> R["React app<br/>Shopify Storefront API"]
```

Compose runs `laravel` and `postgres`; `node` is only for building and developing the React app. In the dev container, Laravel runs on PHP's built-in server (:80) instead of the `laravel` container, with the same `postgres`. How the schema is created is described in [docs/database.md](docs/database.md). The `laravel` image is `linux/amd64`, so it runs under emulation on Apple silicon.

### Production (Cloud Run)

```mermaid
flowchart LR
    B[Browser] --> W["Cloudflare Worker<br/>(workers.dev)"]
    W --> C["Cloud Run: Laravel 9 on Apache<br/>(Tokyo, scales to zero)"]
    C --> P[("Prisma Postgres")]
    J["Cloud Run Job<br/>migrate and seed"] --> P
    CB["Cloud Build"] --> AR["Artifact Registry<br/>(image)"]
    AR -.-> C
    AR -.-> J
    SM["Secret Manager<br/>app key, database URL"] -.-> C
```

The image is built by [cloudbuild.yaml](cloudbuild.yaml). A Cloud Run Job runs `php artisan migrate --force && php artisan db:seed --force`. The Worker in front is in [worker/](worker/).

## Documentation

The documents are in Japanese.

### Start here

| Document | Contents |
|---|---|
| [docs/screens.md](docs/screens.md) | Screens and routes: URLs, search options, sign-in pages, and the headers |

### Design

| Document | Contents |
|---|---|
| [docs/database.md](docs/database.md) | Database design: the tables the app uses, their relations, and the conventions |
| [docs/deployment.md](docs/deployment.md) | Deploying to Cloud Run: build, switch, roll back, migrate, and the Worker |
| [react/README.md](react/README.md) | Setup of the React app at `/store/` (Shopify Buy SDK) |
| [CLAUDE.md](CLAUDE.md) | Rules for AI coding agents |

### Verification and records

| Document | Contents |
|---|---|
| [codeceptjs/README.md](codeceptjs/README.md) | Setup and use of the browser tests (CodeceptJS; written for the 2022 screens, they do not pass on the current ones) |

## About this repository

A personal project published as a portfolio. It started in 2022 from the program's template (MySQL 5.7 with phpMyAdmin, in Docker Compose). In December 2026 it was extended: PostgreSQL instead of MySQL (the old version is the tag `mysql-version`), Cloud Run, dark mode, a dev container, Japanese sign-in screens and tests. It is not a real shop; the data is made up. It contains no secrets (`.env.docker` holds local development values only). Pattern-based secret checks are not a complete guarantee.

## License

[MIT](LICENSE)
