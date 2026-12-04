FROM --platform=linux/amd64 php:7.3.33-apache

COPY ./docker/hondana/000-default.conf /etc/apache2/sites-available/000-default.conf 
COPY ./hondana /var/www/sample

# Debian 11 (bullseye) は EOL のため、apt の参照先を archive.debian.org に切り替える
RUN sed -i -e 's|http://deb.debian.org/debian|http://archive.debian.org/debian|' \
           -e 's|http://security.debian.org/debian-security|http://archive.debian.org/debian-security|' \
           -e '/bullseye-updates/d' /etc/apt/sources.list \
 && echo 'Acquire::Check-Valid-Until "false";' > /etc/apt/apt.conf.d/99archive \
 && apt-get update \
 && apt-get install -y --no-install-recommends imagemagick libmagickwand-dev \
 && pecl install imagick \
 && docker-php-ext-enable imagick \
 && docker-php-ext-install pdo_mysql mysqli

RUN chmod -R 777 /var/www/sample 
WORKDIR /var/www/sample