#!/usr/bin/env bash
# Menerbitkan web ke Hostinger lewat SSH. Jalankan dari Git Bash di folder proyek:
#   bash scripts/terbitkan.sh
# Alamat server dibaca dari .deploy.env (tidak masuk git, contohnya .deploy.env.example).
set -euo pipefail
cd "$(dirname "$0")/.."

[ -f .deploy.env ] || { echo "Buat .deploy.env dulu, contohnya .deploy.env.example."; exit 1; }
# shellcheck disable=SC1091
. ./.deploy.env
: "${DEPLOY_HOST:?}" "${DEPLOY_PORT:?}" "${DEPLOY_USER:?}"
DEPLOY_KEY="${DEPLOY_KEY:-$HOME/.ssh/hostinger_pdpi}"
DEPLOY_DIR="${DEPLOY_DIR:-apps/pdpi}"

remote() { ssh -i "$DEPLOY_KEY" -p "$DEPLOY_PORT" "$DEPLOY_USER@$DEPLOY_HOST" "$@"; }

echo "==> Membuat web publik"
[ -d frontend/node_modules ] || (cd frontend && npm ci --no-audit --no-fund)
(cd frontend && npm run pasang)

echo "==> Mengunggah"
daftar="$(mktemp)"
trap 'rm -f "$daftar"' EXIT
{
    git ls-files backend ':!backend/tests' ':!backend/storage' | sed 's#^backend/##'
    (cd backend && find public resources/web -path public/storage -prune -o -type f -print)
} | sort -u > "$daftar"
remote "mkdir -p $DEPLOY_DIR"
tar -czf - -C backend -T "$daftar" | remote "cat > $DEPLOY_DIR.tar.gz"

echo "==> Memasang di server"
remote "DEPLOY_DIR='$DEPLOY_DIR' bash -s" <<'DI_SERVER'
set -euo pipefail
cd "$HOME/$DEPLOY_DIR"

# Pengunjung melihat halaman "sedang diperbarui" selama berkas diganti.
if [ -f vendor/autoload.php ] && [ -f .env ]; then
    php artisan down --retry=30 || true
    trap 'php artisan up' EXIT
fi

# Folder kode diganti utuh supaya berkas yang sudah dihapus tidak tertinggal.
# storage (unggahan admin), vendor, dan .env tidak disentuh.
rm -rf app config database/migrations database/seeders lang resources routes public/web public/assets
tar -xzf "$HOME/$DEPLOY_DIR.tar.gz"
rm "$HOME/$DEPLOY_DIR.tar.gz"

mkdir -p storage/app/private storage/app/public storage/framework/cache/data \
    storage/framework/sessions storage/framework/views storage/logs bootstrap/cache

# Hostinger mematikan proc_open dan symlink di PHP, jadi skrip Composer dijalankan sendiri.
rm -f bootstrap/cache/packages.php bootstrap/cache/services.php bootstrap/cache/config.php
composer2 install --no-dev --no-interaction --prefer-dist --no-scripts --optimize-autoloader
[ -f .env ] || { echo "Berkas .env belum ada: berhenti sebelum database."; exit 0; }
php artisan package:discover
php artisan filament:upgrade
[ -L public/storage ] || ln -s "$PWD/storage/app/public" public/storage

if grep -qE '^DB_PASSWORD=.+' .env; then
    php artisan migrate --force
    php artisan db:seed --class=ReferenceSeeder --force
    php artisan optimize
else
    echo "Password database belum diisi: jalankan siapkan-server.sh di server."
fi
DI_SERVER

echo "==> Selesai"
