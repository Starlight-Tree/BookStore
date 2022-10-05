# bookstore-e2e

## セットアップ

### codecept.conf.js

`codecept.conf.example.js` をコピーして `codecept.conf.js` を作成する。

### パッケージのインストール

#### Node.js をインストール済の場合

```bash
npm install
```

#### Node.js がインストール出来ない場合、 Docker を使う

```bash
docker run -it --rm -v $PWD:/tests/ codeceptjs/codeceptjs npm install
```

## テスト実行

### Node.js をインストール済の場合

```bash
npx codeceptjs run src/kensaku/toppage_test.js
```

### Node.js がインストール出来ない場合、 Docker を使う

```bash
docker run -d -P --name selenium-chrome selenium/standalone-chrome
docker run -it --rm -v $PWD:/tests/ --link selenium-chrome:selenium codeceptjs/codeceptjs
```

## その他(興味があれば使ってみて下さい。)

### フォーマッター

https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode

### リンター

https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint
