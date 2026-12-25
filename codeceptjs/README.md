# study-codeceptjs-froidale

> このテストは、2022 年の旧版の画面向けです。その後、ボタン名・URL・メニュー・ダミーデータが変わったので、今の画面では多くが失敗します。

## セットアップ

### パッケージのインストール

1. 下記コマンドを実行

   ```bash
   npm install
   ```

### `.env` ファイルを作成

1. `.env.example` をコピーして `.env` ファイルを作成する。

1. `.env` の中身を書き換える

   ```
   PUPPETEER_BASE_URL="ここにテストするサイトの URL を入力"
   PUPPETEER_BASIC_AUTH_USERNAME="ここに BASIC 認証のユーザ名を入力"
   PUPPETEER_BASIC_AUTH_PASSWORD="ここに BASIC 認証のパスワードを入力"
   PUPPETEER_SHOW_BROWSER=true

   # Mac の場合は不要なのでコメントアウト
   #PUPPETEER_EXECUTABLE_PATH="C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
   ```

## テスト実行

### 全てのテストを実行

```bash
npx codeceptjs run --steps
```

### 特定のテストのみ実行

ファイル名

```bash
npx codeceptjs run --steps tests/pages/top_test.js
```

Scenario 名

```bash
npx codeceptjs run --steps ---grep '「x月の新刊情報」セクションが正しく表示されること'
```

## その他(興味があれば使ってみて下さい。)

### フォーマッター (Prettier)

https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode

### リンター (ESLint)

https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint
