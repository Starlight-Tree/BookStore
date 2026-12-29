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
| Start | `scripts/dev.sh` (UI: <http://localhost>; Ctrl+C stops it). Runs the migrations, and seeds only when the `company` table is empty (never seeded) | Dev container |
| Build React | `docker compose run --rm node sh -c 'npm ci && npm run build'` (output: `laravel/public/store`, not in Git) | Host |
| Tests | `cd laravel && composer install` once, then `../scripts/with-test-services.sh php artisan test` (143 tests) | Dev container |
| Run the production image locally | `docker compose up -d --build laravel postgres` (UI: <http://localhost:90>). On an empty database, also `docker compose exec laravel php artisan migrate`, then `db:seed` the same way | Host |

**Never run the tests against the dev `postgres`.** They reset the database, which wipes its dummy data.

- `scripts/with-test-services.sh` runs a disposable PostgreSQL 18 only while the command runs, and passes its `DB_HOST` and `DB_PORT` only to that command. In the dev container, the default `DB_HOST` is `127.0.0.1`, where nothing listens. `scripts/dev.sh` passes `DB_HOST=postgres` only to the processes it starts. Do not export it, and do not run `php artisan config:cache`.
- `laravel/tests/CreatesApplication.php` stops the tests unless the DB host is `127.0.0.1`, `localhost` or the former `test-db`. Do not loosen it.

## Rules

- All data is fictional (books, news, company info). Do not add real company or person names. Do not bring the original course material's brand name back into screens, images, or documents.
- Never commit `.htpasswd` (Basic auth credentials of the distributed sample; in `.gitignore`).
- Never display, log, or commit values from `.env` or `.env.docker`.
- `hondana/` stays only to serve its images (`hondana/httpdocs/web/img/uploads`). Do not change its PHP code.
- Keep the line endings of existing files (many are CRLF). Changing them turns every line into a diff.
- Ports: 80 (UI, dev container, 127.0.0.1 only), 90 (UI, `laravel` container) and 5432 (PostgreSQL, 127.0.0.1 only). Do not change them.
- Paths that Apache handles in production (`/web/img`, `/store`, trailing slashes) are handled by `scripts/dev-router.php` in the dev container. When you change `docker/laravel/000-default.conf` or `laravel/public/.htaccess`, change the router too.
- After a change, run the tests for what you touched before reporting. Never report something unverified as verified.

## Dev container

- Change code, run the app and the tests, and commit in the dev container (`.devcontainer/`). On the host: create, rebuild, and start the container; every `docker compose` command; edit `.devcontainer/`.
- Laravel runs inside the dev container, on PHP's built-in server. Only the dev database (`postgres`) is a separate container.
- The Compose project is `bookstore` (`name:` in the root `docker-compose.yml`) on both the host and the dev container, so both use the same `postgres`.
- The dev container has no Docker CLI and no access to Docker.

## Git

- Conventional Commits: `type(scope): summary` (imperative, subject within 72 characters). One logical change per commit. No `Co-Authored-By`.
- Stage by path. Never use `git add -A` or `git add .`.
- Get approval for each operation: creating a remote, pushing, `git reset`, `git restore`, rewriting history.

## Languages

- Commit summaries: English.
- `CLAUDE.md` files: English, under 150 lines each.
