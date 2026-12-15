# Image produksi untuk Railway: web publik (React) dan backend Laravel dalam satu layanan.
# Vercel tidak memakai file ini; di sana Root Directory adalah folder "frontend".

FROM node:22-alpine AS web
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

FROM php:8.3-apache

RUN apt-get update \
    && apt-get install -y --no-install-recommends libicu-dev libzip-dev libpng-dev libjpeg62-turbo-dev libwebp-dev libfreetype6-dev unzip \
    && docker-php-ext-configure gd --with-jpeg --with-webp --with-freetype \
    && docker-php-ext-install -j"$(nproc)" intl pdo_mysql zip gd opcache \
    && a2enmod rewrite headers \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY docker/php.ini /usr/local/etc/php/conf.d/pdpi.ini
COPY docker/apache.conf /etc/apache2/sites-available/000-default.conf

WORKDIR /var/www/html

# Dependensi dipasang lebih dulu supaya tidak diunduh ulang tiap kali kode berubah.
COPY backend/composer.json backend/composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --no-scripts --no-autoloader

COPY backend/ ./
RUN composer dump-autoload --no-dev --optimize

# Sama seperti "npm run pasang": hasil build disalin ke Laravel. robots.txt milik Laravel dipertahankan.
COPY --from=web /app/dist /tmp/web
RUN rm /tmp/web/robots.txt \
    && mkdir -p resources/web \
    && mv /tmp/web/index.html resources/web/index.html \
    && cp -r /tmp/web/. public/ \
    && rm -rf /tmp/web

COPY docker/start.sh /usr/local/bin/pdpi-start
RUN sed -i 's/\r$//' /usr/local/bin/pdpi-start && chmod +x /usr/local/bin/pdpi-start

CMD ["pdpi-start"]
