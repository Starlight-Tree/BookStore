# BookStore

[![CI](https://github.com/Starlight-Tree/BookStore/actions/workflows/test.yml/badge.svg)](https://github.com/Starlight-Tree/BookStore/actions/workflows/test.yml)

[English](README.md) | 日本語

架空のオンライン書店「Starlight Books（星明かり書店）」です。北九州市の IT 人材育成プログラム「everiGo」の課題として作りました（PHP 8.1・Laravel 9・PostgreSQL 18・Docker Compose・React）。本・お知らせ・ブログの閲覧、会社情報の確認、お問い合わせの送信、会員登録とログインができます。本・お知らせ・会社情報は、すべて生成したダミーデータです。

**[Live demo](https://bookstore.starlight-tree.workers.dev)**（Google Cloud Run で公開しています。しばらくアクセスが無いあとの最初の 1 回は、表示が遅いことがあります）

| トップ（バナーのカルーセル） | 書籍一覧（検索・並び順・件数） |
|---|---|
| <a href="docs/screenshots/01-top.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/01-top-dark.jpg"><img alt="トップ: ロゴ・ナビゲーション・バナーのカルーセル" src="docs/screenshots/01-top.jpg"></picture></a> | <a href="docs/screenshots/02-books.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/02-books-dark.jpg"><img alt="書籍一覧: 検索フォーム・並び順と件数のボタン・表紙の一覧" src="docs/screenshots/02-books.jpg"></picture></a> |

| 書籍詳細 | お知らせ |
|---|---|
| <a href="docs/screenshots/03-book-detail.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/03-book-detail-dark.jpg"><img alt="書籍詳細: 表紙・著者・発売日・価格・サイズ・ページ数・在庫状況・ISBN" src="docs/screenshots/03-book-detail.jpg"></picture></a> | <a href="docs/screenshots/04-news.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/04-news-dark.jpg"><img alt="お知らせの一覧（種別のラベルと日付）" src="docs/screenshots/04-news.jpg"></picture></a> |

## 特徴

- **本:** 一覧・詳細・新刊の画面。著者・シリーズ・ページ数・在庫状況・消費税を扱います。トップには、おすすめ・新刊・刊行予定の本を出します。
- **お知らせとブログ:** 公開済みの記事だけを表示します。未公開は 404 です。ブログは別の一覧です。
- **会社情報:** 会社概要・プライバシーポリシー・採用情報・お問い合わせフォーム（確認 → 送信。入力を検証して保存します）。
- **会員:** 登録・ログイン・プロフィールの編集（Laravel Breeze）。画面とメッセージは日本語です。
- **ダークモード:** OS の設定に従い、ヘッダーのボタンで切り替えられます。Laravel の画面と `/store/` で、選んだ色を共有します。
- **表紙の画像:** Laravel の Apache が、[hondana/](hondana/) にある画像を配ります（HONDANA はプログラムが配布した PHP 7.3 の管理画面のサンプルです。MySQL 専用なので、今は起動しません）。MySQL 版（HONDANA つき）は、タグ `mysql-version` です。
- **`/store/` の React アプリ:** React 18・TypeScript・Chakra UI で、Shopify の Storefront API を使うストア画面です。Shopify のドメインとトークン（`REACT_APP_SHOPIFY_DOMAIN`・`REACT_APP_SHOPIFY_STOREFRONT_API_TOKEN`）が要りますが、この repo には含めていません。画面は開きますが、商品は出ません。
- **ダミーデータ:** シーダー（Faker）が、本 300 冊・お知らせ 250 件・ブログ 12 件・会社情報 3 件を作ります。

## アーキテクチャ

```mermaid
flowchart LR
    B[ブラウザー] --> L["Laravel 9（Apache）<br/>laravel (:80)"]
    L --> DB[("PostgreSQL 18<br/>postgres (:5432)")]
    L -. "/store/（React のビルド）" .-> R["React アプリ<br/>Shopify Storefront API"]
```

Compose は `laravel`・`postgres` を動かします。`node` は React アプリのビルドと開発用です。スキーマは、PostgreSQL のデータ領域が空のときに `laravel/database/initdb/` から読み込まれます（Laravel の migration も同じ SQL を流します）。コンテナは `linux/amd64` なので、Apple シリコンではエミュレーションで動きます。

## クイックスタート

```bash
docker compose up -d --build laravel postgres
docker compose exec laravel php artisan db:seed        # ダミーの本・お知らせ・ブログ・会社情報
docker compose run --rm node sh -c 'npm ci && npm run build'   # React アプリを laravel/public/store へ
```

- サイト: <http://localhost>。
- データベースは `docker/postgres/data/` にあります（Git の管理外）。空の状態からやり直すときは、コンテナを止めてこのフォルダーを削除します。
- React のビルドは任意です。Laravel の画面はビルドなしで動きます。`/store/` で商品を出すには、上の Shopify の設定が要ります。

テスト: 開発コンテナ（`.devcontainer/`）で `cd laravel && composer install && php artisan test` を実行します。PHPUnit の機能テストと単体テストを、使い捨ての PostgreSQL（`test-db`）に対して流すので、開発用のデータベースには届きません。**開発用のデータベースに対して `php artisan test` を流さないでください**（たとえばホストでの `docker compose exec laravel php artisan test`）。テストがデータベースを初期化するので、`db:seed` をやり直すことになります。[codeceptjs/](codeceptjs/) は、ブラウザーのテスト（CodeceptJS と Puppeteer）です。対象の URL は、その中の `.env` に書きます。

## デプロイ

[公開サイト](https://bookstore.starlight-tree.workers.dev)は、Google Cloud Run（東京）で動き（前に小さな Cloudflare Worker〔[worker/](worker/)〕を置いています）、データベースは Prisma Postgres です。[cloudbuild.yaml](cloudbuild.yaml) が Cloud Build でイメージを作り、Artifact Registry に push します。Cloud Run Job が `php artisan migrate --force && php artisan db:seed --force` を実行します。アプリのキーとデータベースの URL は Secret Manager に置いています。アクセスが無いときは 0 台まで縮むので、しばらくあとの最初の 1 回は遅いことがあります。

```mermaid
flowchart LR
    B[ブラウザー] --> W["Cloudflare Worker<br/>（workers.dev）"]
    W --> C["Cloud Run: Laravel 9（Apache）<br/>（東京・0 台まで縮む）"]
    C --> P[("Prisma Postgres")]
    J["Cloud Run Job<br/>migrate と seed"] --> P
    CB["Cloud Build"] --> AR["Artifact Registry<br/>（イメージ）"]
    AR -.-> C
    AR -.-> J
    SM["Secret Manager<br/>アプリのキー・データベースの URL"] -.-> C
```

## ドキュメント

文書は日本語です。

| 文書 | 内容 |
|---|---|
| [CLAUDE.md](CLAUDE.md) | 開発の規約（AI エージェント向け） |
| [codeceptjs/README.md](codeceptjs/README.md) | ブラウザーのテスト（CodeceptJS）の準備と使い方 |
| [react/README.md](react/README.md) | `/store/` の React アプリの準備（Shopify Buy SDK） |

## このリポジトリについて

ポートフォリオとして公開している個人開発です。2022 年に、プログラムが配布した雛形（Docker Compose の MySQL 5.7。phpMyAdmin で操作）から作りました。2026 年 12 月に、データベースを PostgreSQL に移し（移行前の MySQL 版はタグ `mysql-version`）、Cloud Run での公開・ダークモード・開発コンテナ・日本語のログイン画面・テストを足しました。実在の店ではなく、本・お知らせ・会社情報は架空のデータです。秘密情報は含みません（`.env.docker` はローカル開発用の値だけです）。パターンによる秘密の検査は、完全な保証ではありません。

## ライセンス

[MIT](LICENSE)
