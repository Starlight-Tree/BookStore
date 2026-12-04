FROM --platform=linux/amd64 node:16.15 AS react

COPY ./react /app
WORKDIR /app
RUN npm ci && npm run build

FROM --platform=linux/amd64 php:8.1.34-apache

COPY ./docker/laravel/php.ini /usr/local/etc/php/
COPY ./docker/laravel/000-default.conf /etc/apache2/sites-available/000-default.conf 
COPY ./laravel /var/www/html
COPY --from=react /app/build /var/www/html/public/store

WORKDIR /var/www/html

RUN apt-get update && apt-get install -y \
            zip \
            unzip \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

RUN curl -sS https://getcomposer.org/installer | php \
    && mv composer.phar /usr/local/bin/composer \
    && docker-php-ext-install pdo_mysql \
    && composer install --prefer-dist \
    && a2enmod rewrite

RUN php artisan cache:clear \
    && php artisan config:clear \
    && php artisan route:clear \
    && php artisan view:clear 

RUN chmod -R 777 /var/www/html 
