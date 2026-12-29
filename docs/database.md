# データベース設計

PostgreSQL 18。データはすべて架空です。

## 作り方

- `laravel/database/initdb/*.sql` が 59 テーブルを作ります。構造は、プログラムが配った HONDANA（出版社向けの管理サンプル）のものです。
- Laravel のマイグレーション `create_hondana_tables` が、この SQL をファイル名の順に流します。Docker Compose では、データのフォルダーが空のときに PostgreSQL が同じ SQL を読み込みます。表が既にあるときは、マイグレーションは SQL を流しません（データは残ります）。
- `contacts`（お問い合わせ）だけは、Laravel のマイグレーションで作ります。開発コンテナでは、`scripts/dev.sh` が起動のたびに `php artisan migrate` を流します。`laravel` コンテナで動かすときは、最初に手で流します。
- `users.email` は小文字だけにします。前に登録された行は、マイグレーション `lowercase_user_emails` が小文字にそろえます。そろえると重複する会員がいるときは、何も変えずに件数だけを出して止まります。
- ダミーデータは、シーダー（Faker）が入れます。書籍 300 件、お知らせ 250 件、ブログ 12 件、会社情報 3 件です。`scripts/dev.sh` は、会社情報が空のとき（まだ流していないとき）だけ流します。

## 決まり

| 項目 | 内容 |
|---|---|
| 主キー | `<テーブル名>_no`（例: `book_no`）。`users` と `contacts` だけは `id` |
| 作成・更新の時刻 | `c_stamp`・`u_stamp`（HONDANA 側のテーブル）。`users` と `contacts` は `created_at`・`updated_at` |
| 削除印 `d_stamp` | 列はありますが、アプリは使いません |
| 外部キー制約 | ありません。テーブルのつながりは、クエリの結合で表します |
| 公開の条件 | `Book`・`News`・`Company` は、`public_status = 1` かつ `public_date` が現在より前のものだけを返します（`ScopePublished`）。条件に合わない行の詳細ページは 404 です |

## アプリが使うテーブル

59 テーブルのうち、アプリが使うのは 17 です。残りの 42 は、画面からは使いません（41 は HONDANA の管理機能用。`personal_access_tokens` は Laravel の標準の表）。

```mermaid
erDiagram
    book ||--o{ opus : "著者との対応"
    author ||--o{ opus : ""
    author_type ||--o{ opus : "役割の区分"
    book ||--o{ book_series : ""
    series ||--o{ book_series : ""
    book ||--o{ book_genre : ""
    genre ||--o{ book_genre : ""
    book_size ||--o{ book : "判型"
    stock_status ||--o{ book : "在庫の状態"
    news_category ||--o{ news : "ブログは category 4"
    users {
        bigint id PK
        string name
        string email UK
        string password
    }
    contacts {
        bigint id PK
        string name
        string phone
        string email
        string title
        text text
    }
    sales_tax {
        int sales_tax_no PK
        numeric late
        timestamp start_date
    }
    banner_big {
        int banner_big_no PK
        text image
        int display_order
    }
    company {
        int company_no PK
        text name
        text value
    }
```

線は、列の対応を表します。制約ではありません（上の「決まり」を参照）。

| テーブル | 役割 | 主な使い方 |
|---|---|---|
| `book` | 書籍 | 一覧・詳細・新刊・おすすめ。`release_date` で新刊と刊行予定を分け、`recommend_status = 1` がおすすめ |
| `author`・`opus`・`author_type` | 著者と、書籍との対応 | `opus` が書籍と著者を結び、`author_type` が役割の名前を持つ（詳細で「著」などの役割として表示） |
| `series`・`book_series` | シリーズと、書籍との対応 | シリーズでの絞り込みと、詳細の同じシリーズの書籍（6 件） |
| `genre`・`book_genre` | ジャンルと、書籍との対応 | ジャンルでの絞り込み |
| `book_size`・`stock_status` | 判型・在庫の状態 | 書籍の詳細の表示 |
| `sales_tax` | 消費税率 | 書籍詳細の税込価格。税率の列は `late`。`start_date` が現在以前で、いちばん新しい行の税率を使う（`TaxRepository`） |
| `news`・`news_category` | お知らせとブログ | `news_category_no = 4` がブログ。それ以外がお知らせ |
| `company` | 会社情報 | `company_no` の 1 が採用情報、2 がプライバシーポリシー、3 が会社概要 |
| `banner_big` | トップのバナー | 公開中のものを、更新が新しい順に 3 件 |
| `users` | 会員 | 登録・ログイン・会員情報（Laravel Breeze） |
| `password_resets` | パスワードの再設定 | 再設定のトークンの保存（Laravel Breeze） |
| `contacts` | お問い合わせ | 送信された内容の保存 |

## 会員

- メールアドレスは一意です（`users_email_unique`）。
- パスワードは bcrypt で保存します。
- メールアドレスが `admin@example.com` の会員は、デモ用のアカウントです（制限は [画面とルート](screens.md#会員の画面)）。
