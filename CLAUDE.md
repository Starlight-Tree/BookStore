# CLAUDE.md

Rules for AI agents working on BookStore: the fictional online bookstore "Starlight Books" (星明かり書店), a portfolio build of an assignment from everiGo (Kitakyushu's IT training program). Start from [README.md](README.md).

## Stack

- PHP 8.1 + Laravel 9 (`laravel/`), PostgreSQL 18, Docker Compose.
- React 18 + TypeScript (`react/`), served at `/store/`. It uses the Shopify Storefront API; the domain and token are not in the repo.
- HONDANA (`hondana/`): a distributed PHP 7.3 sample. MySQL-only, so it is not started; only its images are used. The MySQL version is the tag `mysql-version`.
- CodeceptJS (`codeceptjs/`): browser tests.
- Display name: `Starlight Books` (the logo image reads `STARLIGHT BOOKS`).

## Commands

| Purpose | Command | Where |
|---|---|---|
| Start | `docker compose up -d --build laravel postgres` (UI: <http://localhost>) | Host |
| Add tables (first run; creates `contacts`) | `docker compose exec laravel php artisan migrate` | Host |
| Dummy data | `docker compose exec laravel php artisan db:seed` | Host |
| Build React | `docker compose run --rm node sh -c 'npm ci && npm run build'` (output: `laravel/public/store`, not in Git) | Host |
| Tests | `cd laravel && composer install` once, then `php artisan test` (93 tests) | Dev container |

**Never run `docker compose exec laravel php artisan test` on the host.** Tests reset the database, which wipes the dev `postgres` and its dummy data. In the dev container, `DB_HOST` points to the disposable `test-db`.

## Rules

- All data is fictional (books, news, company info). Do not add real company or person names. Do not bring the original course material's brand name back into screens, images, or documents.
- Never commit `.htpasswd` (Basic auth credentials of the distributed sample; in `.gitignore`).
- Never display, log, or commit values from `.env` or `.env.docker`.
- `hondana/` stays only to serve its images (`hondana/httpdocs/web/img/uploads`). Do not change its PHP code.
- Keep the line endings of existing files (many are CRLF). Changing them turns every line into a diff.
- Ports: 80 (UI) and 5432 (PostgreSQL, 127.0.0.1 only). Do not change them.
- After a change, run the tests for what you touched before reporting. Never report something unverified as verified.

## Dev container

- Change code, run tests, and commit in the dev container (`.devcontainer/`). On the host: create, rebuild, and start the container; `docker compose up` and `exec`; edit `.devcontainer/`.
- The Compose project is `bookstore` (`name:` in the root `docker-compose.yml`) on both the host and the dev container, so ports do not collide.
- Docker goes through a dedicated proxy (`bookstore-docker-proxy`). It allows only start / stop / restart of the two app containers (`laravel`, `postgres`), listing, and reading logs. Run `exec`, `build`, and container creation on the host.
- The dev container cannot reach the dev `postgres`. The test DB is `test-db` (PostgreSQL 18, tmpfs, on a network with no outside access).

## Git

- Conventional Commits: `type(scope): summary` (imperative, subject within 72 characters). One logical change per commit. No `Co-Authored-By`.
- Stage by path. Never use `git add -A` or `git add .`.
- Get approval for each operation: creating a remote, pushing, `git reset`, `git restore`, rewriting history.

## Languages

- Commit summaries: English.
- `CLAUDE.md` files: English, under 150 lines each.
