#!/bin/sh
# Dijalankan tiap kali layanan menyala: menyiapkan folder unggahan, database, lalu Apache.
set -e
cd /var/www/html

PORT="${PORT:-80}"
sed -i "s/^Listen .*/Listen ${PORT}/" /etc/apache2/ports.conf
sed -i "s/<VirtualHost \*:[0-9]*>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf

# Volume Railway dipasang di storage/app dan awalnya milik root.
mkdir -p storage/app/private storage/app/public storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache

php artisan storage:link --force
php artisan migrate --force
# Hanya mengisi isian nasional yang masih kosong.
php artisan db:seed --class=ReferenceSeeder --force
php artisan optimize

chown -R www-data:www-data storage bootstrap/cache

exec apache2-foreground
