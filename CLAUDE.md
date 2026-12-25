# CLAUDE.md

BookStore。架空のオンライン書店「Starlight Books（星明かり書店）」。北九州市の IT 人材育成プログラム「everiGo」の課題を、ポートフォリオとして仕上げたもの。本・お知らせ・会社情報はすべてダミー。
PHP 8.1・Laravel 9（`laravel/`）、PostgreSQL 18、Docker Compose、React 18 + TypeScript（`react/`。`/store/` に配る。Shopify Storefront API を使うが、ドメインとトークンは repo に無い）、HONDANA（`hondana/`。PHP 7.3 の配布サンプル。MySQL 専用なので今は起動しない。画像だけ使う。MySQL 版はタグ `mysql-version`）、CodeceptJS（`codeceptjs/`。ブラウザーのテスト）。
入口は [README.md](README.md)。画面の表示名は `Starlight Books`（ロゴ画像は大文字の `STARLIGHT BOOKS`）。

## よく使うコマンド

| 目的 | コマンド | 場所 |
|---|---|---|
| 起動 | `docker compose up -d --build laravel postgres`。画面 <http://localhost> | ホスト |
| 表の追加（初回。`contacts` を作る） | `docker compose exec laravel php artisan migrate` | ホスト |
| ダミーデータ | `docker compose exec laravel php artisan db:seed` | ホスト |
| React のビルド | `docker compose run --rm node sh -c 'npm ci && npm run build'`（`laravel/public/store` に出る。Git の管理外） | ホスト |
| テスト | 初回だけ `cd laravel && composer install`、そのあと `php artisan test`（93 件） | 開発コンテナ |

**ホストで `docker compose exec laravel php artisan test` を流さない。** テストはデータベースを初期化するので、開発用の `postgres`（ダミーデータ入り）が消える。開発コンテナの `DB_HOST` は使い捨ての `test-db` を指す。

## 守ること

- データはすべて架空。実在の会社・人の名前を足さない。元の教材のブランド名は、画面・画像・文書に戻さない。
- `.htpasswd`（配布サンプルの Basic 認証の資格情報）はコミットしない（`.gitignore` 済み。履歴からも外してある）。
- `.env`・`.env.docker` の値を表示・ログ・コミットしない。
- `hondana/` は配布のサンプル。画像（`hondana/httpdocs/web/img/uploads`）を配るために置いてある。PHP のコードは変えない。
- 既存ファイルの改行コード（CRLF のものが多い）を変えない。変えると差分が全行になる。
- ポートは 80（画面）・5432（PostgreSQL。127.0.0.1 だけ）。変えない。
- 変更したら、触れた範囲のテストを実行してから報告する。確認できていないことは、確認済みと書かない。

## 開発コンテナ

コードの変更・テスト・コミットは、開発コンテナ（`.devcontainer/`）で行う。ホストでやるのは、コンテナの作成・再ビルド・起動、`docker compose up` と `exec`、`.devcontainer/` の編集。
- Compose プロジェクトは `bookstore`（ルートの `docker-compose.yml` の `name:`）。ホストと開発コンテナで同じ名前にしてあるので、ポートが衝突しない。
- Docker は専用のプロキシ（`bookstore-docker-proxy`）経由。許可は、アプリの 2 コンテナ（`laravel`・`postgres`）の start / stop / restart と、一覧・ログの読み取りだけ。`exec`・`build`・コンテナの作成は、ホストで行う。
- 開発コンテナは、開発用の `postgres` に届かない。テストの DB は `test-db`（PostgreSQL 18。tmpfs。外へ出られないネットワーク）。

## Git

- コミットメッセージは Conventional Commits（`type(scope): 英語の命令形の要約`、件名 72 文字以内）。1 コミット 1 論理変更。`Co-Authored-By` は付けない。
- ステージはパスを指定する（`git add -A` と `git add .` は使わない）。
- リモートの作成・プッシュ・`git reset`・`git restore`・履歴の書き換えは、操作ごとに承認を得てから行う。
