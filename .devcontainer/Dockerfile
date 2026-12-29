# 開発コンテナのイメージ。PHP 8.1・Composer・git・sudo は、ベースのイメージ（Microsoft 製の PHP 開発用）にある。
# 足すもの: pdo_pgsql（Laravel が PostgreSQL に繋ぐ）、PostgreSQL のクライアント（DB を覗く）、unzip（Composer が使う）。
# ログイン情報はイメージに含めない（Claude Code は専用の名前付きボリューム。.devcontainer/docker-compose.yml）。
# Node は devcontainer.json の features が入れる。
FROM mcr.microsoft.com/devcontainers/php:1-8.1-bookworm

# ベースのイメージには yarn の apt リポジトリが入っていて、その署名の鍵が切れており apt-get update が失敗する（2026-12-04 に確認）。
# yarn は使わない（Node は features が入れる）ので、リポジトリの参照を外す。
RUN export DEBIAN_FRONTEND=noninteractive \
    && rm -f /etc/apt/sources.list.d/yarn.list \
    && apt-get update -y \
    && apt-get install -y --no-install-recommends libpq-dev postgresql-client unzip \
    && rm -rf /var/lib/apt/lists/* \
    && docker-php-ext-install pdo_pgsql \
    && psql --version \
    && php -m | grep -i pdo_pgsql
