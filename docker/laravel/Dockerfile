FROM --platform=linux/amd64 node:16.15 AS react

COPY ./react /app
WORKDIR /app
RUN npm ci && npm run build

FROM --platform=linux/amd64 php:8.1.34-apache

COPY ./docker/laravel/php.ini /usr/local/etc/php/
COPY ./docker/laravel/000-default.conf /etc/apache2/sites-available/000-default.conf 
COPY ./laravel /var/www/html
COPY --from=react /app/build /var/www/html/public/store
# 本・バナーの画像（ダミーデータが指す book1〜6 とバナー）。配布サンプル（hondana/）のファイルを、画面と同じ場所から配る（000-default.conf の Alias）
COPY ./hondana/httpdocs/web/img/uploads/banner /var/www/hondana-img/uploads/banner
COPY ./hondana/httpdocs/web/img/uploads/book/book1.jpg ./hondana/httpdocs/web/img/uploads/book/book2.jpg ./hondana/httpdocs/web/img/uploads/book/book3.jpg ./hondana/httpdocs/web/img/uploads/book/book4.jpg ./hondana/httpdocs/web/img/uploads/book/book5.jpg ./hondana/httpdocs/web/img/uploads/book/book6.jpg /var/www/hondana-img/uploads/book/

WORKDIR /var/www/html

RUN apt-get update && apt-get install -y \
            libpq-dev \
            zip \
            unzip \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# 1 なら開発用の依存（require-dev）を入れない（composer install --no-dev と同じ）。手元の docker compose だけ 0 にする
ARG COMPOSER_NO_DEV=1

RUN curl -sS https://getcomposer.org/installer | php \
    && mv composer.phar /usr/local/bin/composer \
    && docker-php-ext-install pdo_pgsql \
    && composer install --prefer-dist \
    && a2enmod rewrite

RUN php artisan cache:clear \
    && php artisan config:clear \
    && php artisan route:clear \
    && php artisan view:clear 

RUN chmod -R 777 /var/www/html 
