# everiGo 個人用

## 使い方

BOOK STORE (Laravel) を起動

```sh
docker compose up -d
```

テストデータを追加したい場合下記コマンドを実行してください

```sh
docker compose exec laravel php artisan DB:seed
```

## URL

### BOOK STORE (Laravel)

```
http://localhost
```

### HONDANA

```
http://localhost:81/admin/login
```

## テスト

```sh
docker compose exec laravel php artisan test
```

※テストの都合上データベースが初期化されるので気を付けてください
