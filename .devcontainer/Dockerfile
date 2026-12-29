# 開発コンテナのイメージ。PHP 8.1・Composer・git・sudo は、ベースのイメージ（Microsoft 製の PHP 開発用）にある。
# 足すもの: pdo_pgsql（Laravel が PostgreSQL に繋ぐ）、PostgreSQL 18（psql で DB を覗く。サーバーは、scripts/with-test-services.sh が
# テストの間だけ動かす）、unzip（Composer が使う）。
# PostgreSQL は、公式の apt リポジトリ（apt.postgresql.org）から入れる。Debian 12 の標準は 15 で、開発用の DB・CI の 18 と違うため。
# リポジトリの登録は、Debian の postgresql-common に入っているスクリプトで行う（鍵も、そのパッケージにある）。
# 既定のクラスターは作らせない（create_main_cluster）。
# ログイン情報はイメージに含めない（Claude Code は専用の名前付きボリューム。.devcontainer/docker-compose.yml）。
# Node は devcontainer.json の features が入れる。
FROM mcr.microsoft.com/devcontainers/php:1-8.1-bookworm

# ベースのイメージには yarn の apt リポジトリが入っていて、その署名の鍵が切れており apt-get update が失敗する（2026-12-04 に確認）。
# yarn は使わない（Node は features が入れる）ので、リポジトリの参照を外す。
RUN export DEBIAN_FRONTEND=noninteractive \
    && rm -f /etc/apt/sources.list.d/yarn.list \
    && apt-get update -y \
    && apt-get install -y --no-install-recommends ca-certificates postgresql-common \
    && /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh -y \
    && apt-get install -y --no-install-recommends postgresql-common \
    && sed -i 's/^#create_main_cluster .*/create_main_cluster = false/' /etc/postgresql-common/createcluster.conf \
    && grep -qx 'create_main_cluster = false' /etc/postgresql-common/createcluster.conf \
    && apt-get install -y --no-install-recommends libpq-dev postgresql-18 unzip \
    && rm -rf /var/lib/apt/lists/* \
    && docker-php-ext-install pdo_pgsql \
    && psql --version \
    && /usr/lib/postgresql/18/bin/initdb --version \
    && php -m | grep -i pdo_pgsql
