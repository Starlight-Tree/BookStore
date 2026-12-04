# BookStore

[English](README.md) | 日本語

架空のオンライン書店「Starlight Books（星明かり書店）」です。北九州市の IT 人材育成プログラム「everiGo」の課題として作りました（PHP 8.1・Laravel 9・MySQL 5.7・Docker Compose・React）。本とお知らせの閲覧、会社情報の確認、お問い合わせの送信、会員登録とログインができます。本・お知らせ・会社情報は、すべて生成したダミーデータです。

| 画面 | |
|---|---|
| **トップ**<br><a href="docs/screenshots/01-top.jpg"><img alt="トップ: ロゴ・ナビゲーション・バナーのカルーセル" src="docs/screenshots/01-top.jpg"></a> | **書籍一覧**<br><a href="docs/screenshots/02-books.jpg"><img alt="書籍一覧: 検索フォーム・並び順と件数のボタン・表紙の一覧" src="docs/screenshots/02-books.jpg"></a> |
| **書籍詳細**<br><a href="docs/screenshots/03-book-detail.jpg"><img alt="書籍詳細: 表紙・発売日・価格・サイズ・ISBN・あらすじ" src="docs/screenshots/03-book-detail.jpg"></a> | **お知らせ**<br><a href="docs/screenshots/04-news.jpg"><img alt="お知らせの一覧（種別のラベルと日付）" src="docs/screenshots/04-news.jpg"></a> |
| **会社概要**<br><a href="docs/screenshots/05-company.jpg"><img alt="会社概要とフッター" src="docs/screenshots/05-company.jpg"></a> |  |

## 機能

- **本:** 一覧・詳細・新刊の画面。著者・シリーズ・消費税を扱います。
- **お知らせとブログ:** 公開済みの記事だけを表示します。未公開は 404 です。
- **会社情報:** 会社概要・プライバシーポリシー・採用情報・お問い合わせフォーム（確認 → 送信）。
- **会員:** 登録・ログイン・プロフィールの編集（Laravel Breeze）。
- **HONDANA:** プログラムが配布した PHP 7.3 の管理画面のサンプル。同じ MySQL のデータベースを管理します（[hondana/](hondana/)）。
- **`/store/` の React アプリ:** React 18・TypeScript・Chakra UI で、Shopify の Storefront API を使うストア画面です。Shopify のドメインとトークン（`REACT_APP_SHOPIFY_DOMAIN`・`REACT_APP_SHOPIFY_STOREFRONT_API_TOKEN`）が要りますが、この repo には含めていません。画面は開きますが、商品は出ません。
- **ダミーデータ:** シーダー（Faker）が、本 300 冊・お知らせ 250 件・会社情報 3 件を作ります。

## 構成

```mermaid
flowchart LR
    B[ブラウザー] --> L["Laravel 9（Apache）<br/>laravel (:80)"]
    B --> H["HONDANA 管理画面（PHP 7.3）<br/>hondana (:81)"]
    L --> DB[("MySQL 5.7<br/>mysql (:3306)")]
    H --> DB
    L -. "/store/（React のビルド）" .-> R["React アプリ<br/>Shopify Storefront API"]
```

Compose は `laravel`・`hondana`・`mysql` を動かします。`node` は React アプリのビルドと開発用です。スキーマは、MySQL のデータ領域が空のときに `docker/mysql/initdb.d/` から読み込まれます。コンテナは `linux/amd64` なので、Apple シリコンではエミュレーションで動きます。

## 起動手順

```bash
docker compose up -d --build laravel hondana mysql
docker compose exec laravel php artisan db:seed        # ダミーの本・お知らせ・会社情報
docker compose run --rm node sh -c 'npm ci && npm run build'   # React アプリを laravel/public/store へ
```

- サイト: <http://localhost>、HONDANA の管理画面: <http://localhost:81/admin/login>。
- データベースは `docker/mysql/data/` にあります（Git の管理外）。空の状態からやり直すときは、コンテナを止めてこのフォルダーを削除します。
- React のビルドは任意です。Laravel の画面はビルドなしで動きます。`/store/` で商品を出すには、上の Shopify の設定が要ります。

## テスト

```bash
docker compose exec laravel php artisan test
```

PHPUnit の機能テストと単体テスト（本・お知らせ・バナー・税・キーワードの解析・ログイン）です。**データベースが初期化される**ので、終わったら `db:seed` をやり直してください。開発コンテナ（`.devcontainer/`）なら、使い捨ての MySQL（`test-db`）に対してテストを流すので、開発用のデータベースは消えません（`cd laravel && composer install && php artisan test`）。[codeceptjs/](codeceptjs/) は、ブラウザーのテスト（CodeceptJS と Puppeteer）です。対象の URL は、その中の `.env` に書きます。

## このリポジトリについて

実在の店ではなく、学習の課題です。プログラムが配布した雛形から作りました。本・お知らせ・会社情報は架空のデータです。秘密は含みません（`.env.docker` はローカル開発用の値だけです）。

## ライセンス

[MIT](LICENSE)。`hondana/` は everiGo が配布したサンプルで、このライセンスの対象外です。
