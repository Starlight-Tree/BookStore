# BookStore

English | [日本語](README.ja.md)

A fictional online bookstore ("BOOK STORE"), built as an assignment for everiGo, an IT training program run in Kitakyushu, Japan (PHP 8.1, Laravel 9, MySQL 5.7, Docker Compose, React). Visitors browse books and news, read company pages and send an inquiry; they can register and sign in. The book titles, news and company data are all generated dummy data.

## Features

- **Books:** list, detail pages and a new-releases page, with authors, series and sales tax.
- **News and blog:** published entries only; unpublished ones return 404.
- **Company pages:** about, privacy, recruit and a contact form (confirm, then send).
- **Accounts:** register, sign in and edit the profile (Laravel Breeze).
- **HONDANA:** a PHP 7.3 admin sample provided by the program. It manages the same MySQL database ([hondana/](hondana/)).
- **React app at `/store/`:** a storefront built with React 18, TypeScript and Chakra UI on the Shopify Storefront API. It needs a Shopify domain and token (`REACT_APP_SHOPIFY_DOMAIN`, `REACT_APP_SHOPIFY_STOREFRONT_API_TOKEN`) that are not in this repository, so it loads but shows no products.
- **Dummy data:** a seeder (Faker) creates 300 books, 250 news entries and 3 company records.

## Architecture

```mermaid
flowchart LR
    B[Browser] --> L["Laravel 9 on Apache<br/>laravel (:80)"]
    B --> H["HONDANA admin (PHP 7.3)<br/>hondana (:81)"]
    L --> DB[("MySQL 5.7<br/>mysql (:3306)")]
    H --> DB
    L -. "/store/ (React build)" .-> R["React app<br/>Shopify Storefront API"]
```

Compose runs `laravel`, `hondana` and `mysql`; `node` is only for building and developing the React app. The schema is loaded from `docker/mysql/initdb.d/` when the MySQL data directory is empty. The containers are `linux/amd64`, so they run under emulation on Apple silicon.

## Quick start

```bash
docker compose up -d --build laravel hondana mysql
docker compose exec laravel php artisan db:seed        # dummy books, news and company data
docker compose run --rm node sh -c 'npm ci && npm run build'   # React app into laravel/public/store
```

- Site: <http://localhost>, HONDANA admin: <http://localhost:81/admin/login>.
- The database lives in `docker/mysql/data/` (not in Git). To start from an empty database, stop the containers and delete that folder.
- The React build is optional: the Laravel pages work without it, and `/store/` shows products only with the Shopify settings above.

## Tests

```bash
docker compose exec laravel php artisan test
```

PHPUnit feature and unit tests (books, news, banners, tax, keyword parsing, sign-in). **They reset the database**, so run `db:seed` again afterwards. A dev container (`.devcontainer/`) avoids this: it runs the tests against a throwaway MySQL (`test-db`) that cannot reach the development database (`cd laravel && composer install && php artisan test`). [codeceptjs/](codeceptjs/) holds browser tests (CodeceptJS with Puppeteer) that run against a base URL you set in its own `.env`.

## About

A learning assignment, not a real shop. It started from a template distributed by the program. The books, news and company data are made up. It contains no secrets: `.env.docker` holds local development values only.

## License

No license file. The code builds on training materials from everiGo, so it is not offered for reuse.
