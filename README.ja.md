# BookStore

[![CI](https://github.com/Starlight-Tree/BookStore/actions/workflows/test.yml/badge.svg)](https://github.com/Starlight-Tree/BookStore/actions/workflows/test.yml)

[English](README.md) | 日本語

架空のオンライン書店「Starlight Books（星明かり書店）」です。北九州市の IT 人材育成プログラム「everiGo」の課題として作りました（PHP 8.1・Laravel 9・PostgreSQL 18・Docker Compose・React）。本・お知らせ・ブログの閲覧、会社情報の確認、お問い合わせの送信、会員登録とログインができます。本・お知らせ・会社情報は、すべて生成したダミーデータです。

**[Live demo](https://bookstore.starlight-tree.workers.dev)**（Google Cloud Run で公開しています。初回の表示は遅いことがあります）

**デモ用アカウント**（メールアドレス / パスワード）

```text
admin@example.com
```

```text
StarlightDemo2026
```

| トップ。ロゴ・ナビゲーション・バナーのカルーセル |
|---|
| <a href="docs/screenshots/01-top.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/01-top-dark.jpg"><img alt="トップ: ロゴ・ナビゲーション・バナーのカルーセル" src="docs/screenshots/01-top.jpg"></picture></a> |

| 書籍一覧（検索・並び順・件数） | 書籍の詳細 |
|---|---|
| <a href="docs/screenshots/02-books.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/02-books-dark.jpg"><img alt="書籍一覧: 検索フォーム・並び順と件数のボタン・表紙の一覧" src="docs/screenshots/02-books.jpg"></picture></a> | <a href="docs/screenshots/03-book-detail.jpg"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/03-book-detail-dark.jpg"><img alt="書籍詳細: 表紙・著者・発売日・価格・サイズ・ページ数・在庫状況・ISBN" src="docs/screenshots/03-book-detail.jpg"></picture></a> |

## 特徴

- **本:** 一覧・詳細・新刊の画面。著者・シリーズ・ページ数・在庫状況・消費税を扱います。トップには、おすすめ・新刊・刊行予定の本を出します。
- **お知らせ・ブログ・会社情報:** お知らせとブログは、公開済みの記事だけを表示します（未公開は 404）。会社情報には、お問い合わせフォームがあります（入力を検証し、確認のあとに保存します）。
- **会員:** 登録・ログイン・プロフィールの編集（Laravel Breeze）。画面とメッセージは日本語です。
- **ダークモード:** OS の設定に従い、ヘッダーのボタンで切り替えられます。Laravel の画面と `/store/` で、選んだ色を共有します。
- **表紙の画像:** [hondana/](hondana/)（プログラムが配布した PHP 7.3 の管理画面のサンプル。MySQL 専用なので、今は起動しません）の画像を配ります。MySQL 版は、タグ `mysql-version` です。
- **`/store/` の React アプリ:** React 18・TypeScript・Chakra UI で、Shopify の Storefront API を使うストア画面です。Shopify の設定はこの repo に含めていないので、画面は開きますが、商品は出ません。
- **ダミーデータ:** シーダー（Faker）が、本 300 冊・お知らせ 250 件・ブログ 12 件・会社情報 3 件を作ります。

## 開発方針

**2022 年の課題を、2026 年 12 月に AI を使って作り足しました。AI への規則で進め方を縛っています。**

- **AI への規則:** [CLAUDE.md](CLAUDE.md) に、コマンドを流す場所、承認が要る操作（プッシュ・履歴の書き換え）、コミットしてはいけない物を書いています。
- **設計の記録:** データベース・画面・配備の手順を、それぞれ文書に残しています（[docs/database.md](docs/database.md)・[docs/screens.md](docs/screens.md)・[docs/deployment.md](docs/deployment.md)）。
- **検証:** 開発コンテナで、使い捨ての PostgreSQL に対して PHPUnit を流します。プッシュのたびに CI でも流れます。開発用のデータベースに対しては流しません（テストがデータベースを初期化します）。

## クイックスタート

```bash
docker compose up -d --build laravel postgres
docker compose exec laravel php artisan migrate        # contacts テーブル（ほかの表は、最初の起動で読み込まれる）
docker compose exec laravel php artisan db:seed        # ダミーの本・お知らせ・ブログ・会社情報
docker compose run --rm node sh -c 'npm ci && npm run build'   # React アプリを laravel/public/store へ
```

<http://localhost:90> を開きます。データベースは `docker/postgres/data/` にあります（Git の管理外）。空の状態からやり直すときは、コンテナを止めてこのフォルダーを削除します。

React のビルドは任意です。Laravel の画面はビルドなしで動きます。`/store/` で商品を出すには、Shopify の設定が要ります（[react/README.md](react/README.md)）。

開発は、開発コンテナで行います（`.devcontainer/`。VS Code の「コンテナーで再度開く」）。中で `scripts/dev.sh` を流すと、表とダミーデータを用意して、同じ画面を <http://localhost> で開けます。

## 仕組み

```mermaid
flowchart LR
    V["訪れた人"] --> R["Laravel<br/>ルートと<br/>コントローラー"]
    R --> M["Eloquent の<br/>モデル"]
    M --> DB[("PostgreSQL")]
    R --> T["Blade の画面<br/>（日本語・<br/>ダークモード）"]
    H["表紙の画像<br/>hondana/ から"] --> T
```

どの画面も Laravel が返します。コントローラーが、本・お知らせ・ブログを Eloquent で読み、Blade の画面にします。お知らせとブログは公開済みの記事だけを返し、お問い合わせフォームは、入力を検証して確認の画面を出してから保存します。詳しくは [docs/screens.md](docs/screens.md) と [docs/database.md](docs/database.md)。

## アーキテクチャ

### ローカル環境（Docker Compose）

```mermaid
flowchart LR
    B[ブラウザー] --> L["Laravel 9（Apache）<br/>laravel (:90)"]
    L --> DB[("PostgreSQL 18<br/>postgres (:5432)")]
    L -. "/store/（React のビルド）" .-> R["React アプリ<br/>Shopify Storefront API"]
```

Compose は `laravel`・`postgres` を動かします。`node` は React アプリのビルドと開発用です。開発コンテナでは、`laravel` コンテナの代わりに、PHP の内蔵サーバー（:80）が Laravel を動かします（`postgres` は同じものです）。スキーマの作り方は、[docs/database.md](docs/database.md) にあります。`laravel` のイメージは `linux/amd64` なので、Apple シリコンではエミュレーションで動きます。

### 本番環境（Cloud Run）

```mermaid
flowchart LR
    B[ブラウザー] --> W["Cloudflare Worker<br/>（workers.dev）"]
    W --> C["Cloud Run: Laravel 9（Apache）<br/>（東京・<br/>0 台まで縮む）"]
    C --> P[("Prisma Postgres")]
    J["Cloud Run Job<br/>migrate と seed"] --> P
    CB["Cloud Build"] --> AR["Artifact Registry<br/>（イメージ）"]
    AR -.-> C
    AR -.-> J
    SM["Secret Manager<br/>アプリのキー・データベースの URL"] -.-> C
```

イメージは [cloudbuild.yaml](cloudbuild.yaml) で作ります。Cloud Run Job が `php artisan migrate --force && php artisan db:seed --force` を実行します。手前の Worker は [worker/](worker/) です。

## ドキュメント

文書は日本語です。

### まず読む

| 文書 | 内容 |
|---|---|
| [docs/screens.md](docs/screens.md) | 画面とルート（URL・検索の条件・会員の画面・ヘッダー） |

### 設計

| 文書 | 内容 |
|---|---|
| [docs/database.md](docs/database.md) | データベース設計（アプリが使うテーブル・つながり・決まり） |
| [docs/deployment.md](docs/deployment.md) | 配備の手順（ビルド・切り替え・戻し方・DB の更新・Worker） |
| [react/README.md](react/README.md) | `/store/` の React アプリの準備（Shopify Buy SDK） |
| [CLAUDE.md](CLAUDE.md) | AI コーディングエージェント向けの規則 |

### 検証・記録

| 文書 | 内容 |
|---|---|
| [codeceptjs/README.md](codeceptjs/README.md) | ブラウザーのテスト（CodeceptJS。旧版の画面向け）の準備と使い方 |

## このリポジトリについて

ポートフォリオとして公開している個人開発です。2022 年に、プログラムの雛形（Docker Compose の MySQL 5.7。phpMyAdmin で操作）から作り、2026 年 12 月に、PostgreSQL への移行（移行前はタグ `mysql-version`）・Cloud Run での公開・ダークモード・開発コンテナ・日本語のログイン画面・テストを足しました。実在の店ではなく、データは架空です。秘密情報は含みません（`.env.docker` はローカル開発用の値だけです）。パターンによる秘密の検査は、完全な保証ではありません。

## ライセンス

[MIT](LICENSE)
