#!/usr/bin/env bash
# Dijalankan sekali di server, langsung oleh pemilik akun, setelah scripts/terbitkan.sh:
# mengisi password database, menyiapkan tabel, memasukkan data cabang, dan membuat akun admin.
# Password diketik di sini sehingga tidak tersimpan di repositori atau riwayat perintah.
set -euo pipefail
cd "${DEPLOY_DIR:-$HOME/apps/pdpi}"

printf 'Password database (tidak tampil saat diketik): '
read -rs PASSWORD_DB
echo

PASSWORD_DB="$PASSWORD_DB" php -r '
    $nilai = "\"".addcslashes(getenv("PASSWORD_DB"), "\\\"\$")."\"";
    $isi = preg_replace_callback("/^DB_PASSWORD=.*$/m", fn () => "DB_PASSWORD=".$nilai, file_get_contents(".env"));
    file_put_contents(".env", $isi);
'
unset PASSWORD_DB
php artisan config:clear >/dev/null
# Kunci aplikasi hanya dibuat bila belum ada; menggantinya membuat sesi lama tidak berlaku.
grep -qE '^APP_KEY=.+' .env || php artisan key:generate --force

if ! php artisan migrate --force; then
    echo "Gagal menyambung ke database. Periksa password-nya, lalu jalankan perintah ini lagi."
    sed -i 's/^DB_PASSWORD=.*/DB_PASSWORD=/' .env
    exit 1
fi
php artisan db:seed --class=ReferenceSeeder --force

data="$HOME/apps/data-cabang"
if [ -f "$data/banyumas.json" ]; then
    php artisan cabang:impor "$data/banyumas.json"
    # Salinan sementara berisi data pribadi; yang dipakai web sudah disalin ke storage.
    rm -rf "$data"
fi

php artisan optimize

echo
echo "Sekarang buat akun admin panel (password minimal 12 karakter)."
# shell_exec diaktifkan hanya untuk perintah ini, supaya password tidak tampil saat diketik.
php -d disable_functions= artisan admin:buat
