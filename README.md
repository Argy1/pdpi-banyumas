# PDPI Banyumas

Website Perhimpunan Dokter Paru Indonesia (PDPI) Cabang Banyumas.

> Web sudah tayang untuk uji. Foto asli dan sebagian isi masih menunggu data cabang.
>
> - Riwayat revisi, keadaan terbaru, dan pekerjaan tersisa: [docs/catatan-revisi.md](docs/catatan-revisi.md)
> - Rencana awal dan tahapannya: [docs/rencana-konversi-pdpi-banyumas.md](docs/rencana-konversi-pdpi-banyumas.md)

## Isi repositori

| Folder | Isi |
|---|---|
| `frontend/` | Tampilan publik: React 18, TypeScript, Vite, Tailwind |
| `backend/` | Laravel 13, MySQL, panel admin Filament, dan API publik |
| `docs/` | Catatan revisi, rencana konversi, dan daftar data yang diperlukan |
| `data-banyumas/` | Data asli cabang. Hanya di komputer lokal, tidak masuk git |

Di versi jadi, satu domain Laravel menyajikan web publik, API (`/api/v1`), panel admin (`/admin`), dan file unggahan (`/storage`).

## Kebutuhan

PHP 8.3 ke atas (dengan `intl`, `pdo_mysql`, `zip`, `gd`), Composer, MySQL 8, dan Node.js 22.12 ke atas.

## Menyiapkan backend

Nyalakan MySQL (misalnya lewat Laragon), lalu buat database `pdpi_banyumas`:

```sql
CREATE DATABASE pdpi_banyumas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Dari folder `backend/`:

```sh
composer install
cp .env.example .env          # lalu isi DB_USERNAME dan DB_PASSWORD bila perlu
php artisan key:generate
php artisan migrate --seed
php artisan storage:link      # agar foto unggahan bisa ditampilkan
php artisan cabang:impor      # memuat data dari ../data-banyumas/banyumas.json
php artisan admin:buat        # membuat akun admin; password diketik sendiri
php artisan serve             # http://localhost:8000
```

## Panel admin

Buka `http://localhost:8000/admin`, lalu masuk dengan akun dari `php artisan admin:buat`. Di web yang tayang, alamat masuknya `/login` di domain web publik (ada juga tombol "Masuk" di header). Alamat dan port harus sama dengan `APP_URL` di `.env`, supaya pratinjau foto tampil.

Tidak ada pendaftaran atau reset password lewat web. Lupa password: jalankan lagi `php artisan admin:buat`.

| Kelompok | Menu |
|---|---|
| Utama | Dasbor, Pesan Masuk, Pengaturan Cabang |
| Konten | Agenda, Berita, Dokumen, Galeri (album), Popup |
| Organisasi | Pengurus, Anggota Muda, Program, Sejarah |

Dokumen dan file SK disimpan privat. Foto disimpan di penyimpanan publik. File lama otomatis dihapus saat datanya diganti atau dihapus.

Dasbor menampilkan salam, tindakan cepat, isian web yang masih kurang, pesan dan agenda terbaru, serta jumlah pengurus per bidang. Tampilan panel diatur di `backend/public/css/pdpi-panel.css` (CSS biasa, tanpa proses build), dasbornya di `backend/app/Support/DashboardSummary.php` dan `backend/resources/views/filament/pages/dashboard.blade.php`. Huruf dimuat dari fonts.bunny.net.

Warna panel disalin dari `frontend/src/index.css` ke `backend/app/Support/BrandColors.php` dan blok token di file CSS panel. Bila warna web diubah, ubah juga keduanya; `php artisan test` akan gagal selama ketiganya belum sama.

### Perintah backend

| Perintah | Kegunaan |
|---|---|
| `php artisan admin:buat` | Membuat atau memperbarui satu-satunya akun admin (password minimal 12 karakter) |
| `php artisan cabang:impor [file]` | Memuat identitas, kontak, pengurus, dan file SK. Hanya mengisi yang kosong; `--timpa` mengganti yang ada |
| `php artisan test` | Menjalankan test (memakai SQLite di memori, tidak menyentuh MySQL). Test menolak berjalan di database selain database uji |
| `vendor/bin/pint` | Merapikan kode PHP |

Format file data dapat dilihat di `backend/database/data/cabang.example.json`. `decree_file` berisi nama PDF SK, dicari di folder yang sama dengan file JSON; salinannya disimpan tertutup. Jangan pernah memasukkan data asli ke repositori.

## Menjalankan web publik

Jalankan `php artisan serve` lebih dulu, karena web publik mengambil datanya dari sana.

**Saat mengubah tampilan** (perubahan kode langsung terlihat), dari folder `frontend/`:

```sh
npm ci
npm run dev                   # http://localhost:8080
```

Permintaan ke `/api` dan `/storage` diteruskan ke `http://127.0.0.1:8000`. Bila Laravel berjalan di alamat lain, isi variabel lingkungan `BACKEND_URL`.

**Seperti di hosting** (satu alamat untuk web dan admin):

```sh
npm run pasang                # build lalu menyalin hasilnya ke backend
```

Lalu buka `http://localhost:8000`. Ulangi `npm run pasang` setiap kali kode tampilan berubah. Perubahan isi lewat admin tidak perlu build ulang.

| Perintah | Kegunaan |
|---|---|
| `npm run pasang` | Membuat versi produksi dan memasangnya di `backend` |
| `npm run build` | Hanya membuat versi produksi di folder `dist` |
| `npm test` | Menjalankan test |
| `npm run lint` | Memeriksa gaya kode |

## Desain

Sistem desain web publik (warna, huruf, susunan, komponen) dicatat di `DESIGN.md`; kebutuhan produk di `PRODUCT.md`. Warna di `frontend/src/index.css` harus sama dengan panel admin (`backend/app/Support/BrandColors.php`); test backend menjaganya.

## Isi web dari panel admin

Bagian yang datanya belum diisi tidak ditampilkan.

| Tampil di web | Diisi lewat |
|---|---|
| Nama, kontak, media sosial, tautan keanggotaan | Pengaturan Cabang |
| Slider di layar pertama beranda | Saklar "Tampilkan di slider beranda" di **Agenda** dan **Berita**. Gambarnya poster agenda atau foto sampul berita; menekan slide membuka halamannya. Judul, waktu, tempat, dan tombol ditulis otomatis. Pilihan: "Tulis judul di slide", "Tampilkan gambar utuh" (untuk poster), gambar tegak khusus ponsel (1080 × 1350). Urutan: agenda mendatang (terdekat dulu), lalu berita (terbaru dulu), paling banyak 8. Agenda yang sudah lewat turun sendiri; berita tampil sampai saklarnya dimatikan. Berganti tiap 6 detik dan bisa dijeda |
| Foto kepala halaman dan kredit foto | Pengaturan Cabang, tab Beranda; juga dipakai di beranda selama belum ada agenda atau berita di slider. Bila kosong dipakai foto bawaan (lihat `frontend/src/assets/SUMBER-FOTO.md`) |
| Tombol dan kotak cari Direktori Anggota | Pengaturan Cabang, tab Tautan; bawaannya direktoripdpi.com tersaring Cabang Banyumas |
| Sambutan ketua, sejarah cabang, visi, misi, Mars | Pengaturan Cabang |
| Popup saat web dibuka (bisa digeser): sambutan ketua dan pengumuman | Popup. Jenis "Sambutan ketua": teks di kiri, potret di kanan (foto dan nama dari Pengaturan Cabang, tab Ketua; teks wajib). Jenis "Pengumuman": gambar (wajib), judul, teks, tombol bertautan. Urutan diseret; tanggal akhir tayang dan saklar tampil berlaku untuk keduanya |
| Galeri | Galeri: satu entri adalah satu album. Pilih banyak foto sekaligus (paling banyak 40, paling besar 10 MB per foto), seret untuk mengatur urutan; foto pertama menjadi sampul. Di web, album berisi lebih dari satu foto ditandai "N foto" dan dibuka dengan tombol sebelumnya/berikutnya |
| Audio, partitur, dan lirik Mars | Audio dan partitur lewat Pengaturan Cabang, tab Mars. Bila audio kosong dipakai rekaman bawaan `frontend/public/assets/mars-pdpi.mp3` (bersumber dari video YouTube "MARS PDPI (Aransemen by Tenno Ukaga & Erwin Hadinata)" unggahan Aris Darsono; kredit aransemen tampil di halaman Mars) |
| Daftar "Agenda mendatang" di beranda | Agenda; disembunyikan bila belum ada |
| Pengurus dan tombol unduh SK | Pengurus (SK hanya bila diizinkan) |
| Berkas AD/ART | Dokumen, kategori Tata Kelola, judul memuat "AD", "ART", atau "Anggaran Dasar" |

Pesan dari formulir kontak masuk ke menu Pesan Masuk (dibatasi lima kiriman per menit per pengunjung).

Bila menambah halaman baru, daftarkan alamatnya di `frontend/src/App.tsx` dan di `backend/app/Support/PageMeta.php` (judul halaman dan sitemap), lalu letakkan di urutan baca `frontend/src/lib/alur.ts` (blok "Selanjutnya" di bawah tiap halaman dan tab halaman Profil) serta di `frontend/src/lib/menu.ts` bila perlu muncul di menu.

## Hosting

Web tayang di **https://pdpibanyumas.com**, satu tempat: Hostinger (paket Premium Web Hosting). Web publik, API, panel admin, database MySQL, dan unggahan ada di sana. Admin masuk lewat **`/login`** (tombol "Masuk" di header web).

**Push ke GitHub tidak menerbitkan apa pun.** Untuk menerbitkan perubahan kode, jalankan dari Git Bash di folder proyek:

```sh
bash scripts/terbitkan.sh
```

Skrip ini membuat web publik, mengunggah backend lewat SSH, menjalankan Composer dan migrasi, lalu menyegarkan cache. Selama beberapa detik pengunjung melihat halaman "sedang diperbarui". Unggahan admin dan `.env` di server tidak disentuh.

Persiapan sekali di komputer yang dipakai menerbitkan: salin `.deploy.env.example` menjadi `.deploy.env`, isi dari hPanel (Advanced, SSH Access), dan daftarkan kunci SSH publik komputer itu di halaman yang sama. `.deploy.env` tidak masuk git.

Susunan di server:

- Aplikasi ada di `~/apps/pdpi`, di luar folder web. `public_html` milik domain adalah tautan ke `~/apps/pdpi/public`.
- Pengaturan dan rahasia ada di `~/apps/pdpi/.env` (contoh: `backend/.env.production.example`, ditambah `WEB_URL=https://pdpibanyumas.com`).
- Unggahan admin ada di `~/apps/pdpi/storage/app`. Isinya tidak ada di tempat lain.
- Hostinger mematikan `proc_open`, `symlink`, dan `shell_exec` di PHP. Karena itu skrip memakai `composer2 install --no-scripts` dan membuat tautan `public/storage` dengan `ln`.
- Akun admin dibuat atau diganti lewat SSH: `cd ~/apps/pdpi && php -d disable_functions= artisan admin:buat`.

Memasang dari nol (server baru): buat database di hPanel, buat `~/apps/pdpi/.env`, ganti `public_html` domain dengan tautan ke `~/apps/pdpi/public`, jalankan `scripts/terbitkan.sh`, unggah `scripts/siapkan-server.sh` dan bila ada data cabang (`data-banyumas/`) ke `~/apps/data-cabang`, lalu jalankan `bash apps/siapkan-server.sh` di server. Skrip itu meminta password database dan akun admin.

`Dockerfile`, `docker/`, dan `frontend/vercel.json` peninggalan hosting lama (Railway dan Vercel, dimatikan 25 Desember 2026) dan tidak dipakai lagi.

## Keamanan

Web publik hanya boleh memuat sumber yang tercantum di `CONTENT_POLICY` (`backend/app/Http/Controllers/WebController.php`). Bila menambah peta tertanam, video, analitik, atau huruf dari layanan lain, tambahkan sumbernya di sana; kalau tidak, browser akan memblokirnya.
