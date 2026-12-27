# 配備の手順（本番: Cloud Run）

構成は、[README の Production](../README.md#production-cloud-run) の図のとおりです。ブラウザー → Cloudflare Worker → Cloud Run（Laravel）→ Prisma Postgres の順につながります。

プロジェクト ID は `<プロジェクト ID>` と書きます。自分の値に置き換えてください。コマンドの `gcloud` は、あらかじめログインしておきます。

## 画面（Laravel）を更新する

イメージのタグには、コミットの短い SHA を使います。

ビルドを流す前に `git status` で、手元の変更が無いことを確かめます（`.dockerignore` で除くもののほかは、`.` の中身をそのままイメージに入れます）。

```sh
# 1. ビルドして Artifact Registry に置く（約 4 分）。リポジトリのルートで流す
gcloud builds submit --config=cloudbuild.yaml --region=asia-northeast1 \
  --project=<プロジェクト ID> --substitutions=_TAG=$(git rev-parse --short HEAD) .

# 2. 新しいイメージに切り替える（ビルドの成功後）
gcloud run services update bookstore --region asia-northeast1 --project=<プロジェクト ID> \
  --image asia-northeast1-docker.pkg.dev/<プロジェクト ID>/bookstore/app:$(git rev-parse --short HEAD) \
  --port 8080
```

- `services update` は、指定したイメージとポートだけを替えます。環境変数・Secret・サービスアカウント・公開設定は、そのまま残ります。
- イメージは、root 以外の利用者（`www-data`）で、`PORT` の番号（既定は 8080）で待ち受けます。サービスのポートが 80 のままだと、起動できないことがあります。`--port` は一度替えれば残りますが、毎回付けても変わりません。
- 書き込めるのは `storage` と `bootstrap/cache` だけです。
- 新しい版が起動できたら、そちらへトラフィックが移ります。起動できなかったときは、前の版が動き続けます。

### 戻す

```sh
gcloud run services update-traffic bookstore --region asia-northeast1 --project=<プロジェクト ID> \
  --to-revisions=<戻したい版の名前>=100
```

版の名前は、`gcloud run revisions list --service bookstore --region asia-northeast1` で調べます。

## 設定

環境変数と Secret は、Cloud Run のサービスに設定してあります。値はこのリポジトリにありません。

| 名前 | 種類 | 内容 |
|---|---|---|
| `APP_ENV` | 環境変数 | `production` |
| `APP_DEBUG` | 環境変数 | `false` |
| `DB_CONNECTION` | 環境変数 | `pgsql` |
| `DB_SSLMODE` | 環境変数 | `require` |
| `SESSION_DRIVER` | 環境変数 | `cookie` |
| `LOG_CHANNEL`・`MAIL_MAILER` | 環境変数 | ログとメールの出し先 |
| `HONDANA_URL` | 環境変数（任意） | 本・バナーの画像を配るホスト |
| `TRUSTED_FORWARDED_HOSTS` | 環境変数（任意） | `X-Forwarded-Host` として受け入れるホスト名（[Worker を更新する](#worker-を更新する)） |
| `APP_KEY` | Secret Manager | Laravel の暗号化の鍵 |
| `DATABASE_URL` | Secret Manager | データベースへの接続 |

- `SESSION_DRIVER` が `cookie` なのは、台数が 0 になるので、サーバーにセッションを置かないためです。Cookie は約 4KB までなので、お問い合わせの本文のような長い入力は、セッションに入れません。
- `HONDANA_URL` を設定しなければ、画面と同じホストから配ります（イメージに画像が入っています）。

## データベースを更新する

Cloud Run Job `bookstore-migrate` が、`php artisan migrate --force && php artisan db:seed --force` を流します。手元の Mac からはデータベースに届かなかったので、Cloud Run の中（Job）から流します。

シーダーには削除の処理が無いので、再実行すると書籍やお知らせが増えます。スキーマの変更だけのときは、下の「[引数を替えて 1 回だけ流す](#引数を替えて-1-回だけ流す)」のとおり、`migrate` だけを流します。

```sh
gcloud run jobs execute bookstore-migrate --region asia-northeast1 --project=<プロジェクト ID> --wait
```

- 本番のイメージには、開発用の依存（`composer.json` の `require-dev`）を入れません。シーダーが使う Faker は、`require` に入れてあります。
- Job のイメージは、サービスとは別に指定してあります。新しいイメージで流すなら、先に Job のイメージを更新します（`gcloud run jobs update bookstore-migrate --image …`）。

### 引数を替えて 1 回だけ流す

`--args` の区切りは、既定ではコンマです。値にコンマや `@` が入るときは、区切りの文字を先頭で指定します（`^#^` なら、区切りが `#` になります）。

```sh
gcloud run jobs execute bookstore-migrate --region asia-northeast1 --project=<プロジェクト ID> --wait \
  --args="^#^-c#php artisan migrate --force"
```

デモ用のアカウントは、シーダーでは作りません。次のように、Job で 1 回だけ作ります（メールに `@` があるので、区切りは `#` にします）。

```sh
PHP='App\Models\User::updateOrCreate(["email"=>"admin@example.com"],["name"=>"Demo User","password"=>bcrypt("<パスワード>")]);'
gcloud run jobs execute bookstore-migrate --region asia-northeast1 --project=<プロジェクト ID> --wait \
  --args="^#^-c#php artisan tinker --execute='${PHP}'"
```

## Worker を更新する

`worker/` の Cloudflare Worker が、Cloud Run へ転送します。`X-Forwarded-Host` を付け、Apache の `Location`（Cloud Run の URL）を公開側のホスト名と https に書き換えます。

Laravel は、`TRUSTED_FORWARDED_HOSTS` にあるホスト名のときだけ `X-Forwarded-Host` を使います。それ以外の値は無視し、画面とメールのリンクは、届いたリクエストのホスト名（Cloud Run の URL）で作ります。

`TRUSTED_FORWARDED_HOSTS` には、ホスト名をコンマ区切りで書きます。設定しなければ、今の Worker のホスト名（`bookstore.starlight-tree.workers.dev`）だけを受け入れます。Worker のホスト名を変えるときに設定します。

```sh
cd worker
node --test test/        # テスト
npx wrangler deploy      # 配備
```

## 確認

配備のあと、公開の URL でトップ・書籍一覧・ログインの画面が出ることを確かめます。しばらくアクセスが無いと、台数が 0 になるので、最初の 1 回は表示が遅くなります。
