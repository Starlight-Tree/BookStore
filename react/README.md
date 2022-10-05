# React

[Shopify Buy SDK](https://shopify.github.io/js-buy-sdk/index.html) + React で構築した EC サイト

## 事前準備

1. Shopify パートナーアカウントの作成
   
   [【Shopifyマスターへの道】#1 ストア構築の準備をしよう](https://unreact.jp/blog/preparing-to-build)

2. Shopify 開発ストアの作成

   [Shopifyで開発ストアを構築しサンプルデータを入れてみる | DevelopersIO](https://dev.classmethod.jp/articles/shopify-creating-development-store-and-insert-sample-data/)
   
3. Shopify 開発ストアでカスタムアプリを作成

   1. `[アプリ管理 > アプリを開発]`
   2. カスタムアプリの作成を許可
   3. カスタムアプリを作成

4. カスタムアプリの設定から Storefront API アクセストークン を取得

   アクセススコープは下記にチェックを入れる

   - unauthenticated_write_checkouts
   - unauthenticated_read_checkouts
   - unauthenticated_read_product_listings
   - unauthenticated_read_product_inventory
   - unauthenticated_read_product_pickup_locations
   - unauthenticated_read_product_tags
   - unauthenticated_read_content

5. .env.local を作成し、Shopify Buy SDK の利用に必要な設定を記入

   ```
   REACT_APP_SHOPIFY_DOMAIN=<Shopify のドメイン名 (***.myshopify.com)>
   REACT_APP_SHOPIFY_STOREFRONT_API_TOKEN=<Storefront API アクセストークン>
   ```

## 使い方

### ローカル環境

- パッケージのインストール (初回のみ)

  ```bash
  docker compose run --rm node npm install
  ```

- コンテナ起動
  
  ```bash
  docker compose up -d node
  ```

- ストアページを開く

  http://localhost:3000/store

- ログの確認

  ```bash
  docker compose logs -f node
  ```
