#!/usr/bin/env bash
# 手元で画面を動かす。開発コンテナの中で実行する: scripts/dev.sh → http://localhost（止めるときは Ctrl+C）
# 開発用の DB（postgres）は、ここで起動するプロセスにだけ渡す。開発コンテナの DB_HOST は、何も待ち受けていない 127.0.0.1 のままにする
# （テストは DB を消して作り直すため。同じ理由で、DB_HOST の export と php artisan config:cache はしない）。
# 初回は、表とダミーデータを作る。2 回目からは、足りない表を足すだけ。
# /store/ は、ビルド済みのファイル（laravel/public/store）を配る。
set -euo pipefail
cd "$(dirname "$0")/../laravel"

# HONDANA_URL が空なら、本とバナーの画像も同じホストから読む（ルートの docker-compose.yml の laravel と同じ値）
dev_env=(env DB_HOST=postgres HONDANA_URL= XDEBUG_MODE=off)

[ -f vendor/autoload.php ] || composer install
"${dev_env[@]}" php artisan migrate

# シーダーは、流すたびに本とお知らせを増やすので、まだ流していないときだけ流す。目印は、シーダーが最初に入れる会社情報
# （お知らせとシリーズは、表を作る SQL が 1 件ずつ入れるので、目印にならない）
empty="$(PGPASSWORD="$DB_PASSWORD" psql -h postgres -p "$DB_PORT" -U "$DB_USERNAME" -d "$DB_DATABASE" -tAc \
  "SELECT NOT EXISTS (SELECT 1 FROM company)")"
if [ "$empty" = t ]; then
  "${dev_env[@]}" php artisan db:seed
fi

echo "http://localhost を開いてください。"
# 常駐するのは、この 1 つだけ。シェルと入れ替えるので、Ctrl+C でも kill でも止まる。設定は、Apache のイメージと同じ php.ini を使う
exec "${dev_env[@]}" php -c ../docker/laravel/php.ini -S 0.0.0.0:8080 -t public ../scripts/dev-router.php
