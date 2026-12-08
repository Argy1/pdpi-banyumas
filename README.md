# PDPI Banyumas

Website Perhimpunan Dokter Paru Indonesia (PDPI) Cabang Banyumas.

> Web publik sudah mengambil data dari panel admin. Foto asli dan sebagian isi masih menunggu data cabang. Tahapan dan daftar datanya ada di [docs/rencana-konversi-pdpi-banyumas.md](docs/rencana-konversi-pdpi-banyumas.md).

## Isi repositori

| Folder | Isi |
|---|---|
| `frontend/` | Tampilan publik: React 18, TypeScript, Vite, Tailwind |
| `backend/` | Laravel 13, MySQL, panel admin Filament, dan API publik |
| `docs/` | Rencana konversi dan daftar data yang diperlukan |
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

Buka `http://localhost:8000/admin`, lalu masuk dengan akun dari `php artisan admin:buat`. Alamat dan port harus sama dengan `APP_URL` di `.env`, supaya pratinjau foto tampil.

Tidak ada pendaftaran atau reset password lewat web. Lupa password: jalankan lagi `php artisan admin:buat`.

| Kelompok | Menu |
|---|---|
| Utama | Dasbor, Pesan Masuk, Pengaturan Cabang |
| Konten | Berita, Event, Dokumen, Galeri |
| Organisasi | Pengurus, Anggota Muda, Program, Peta Jalan, Sejarah |
| Beranda | Mitra, FAQ, Statistik |

Dokumen dan file SK disimpan privat. Foto disimpan di penyimpanan publik. File lama otomatis dihapus saat datanya diganti atau dihapus.

Dasbor menampilkan salam, tindakan cepat, isian web yang masih kurang, pesan dan event terbaru, serta jumlah pengurus per bidang. Tampilan panel diatur di `backend/public/css/pdpi-panel.css` (CSS biasa, tanpa proses build), dasbornya di `backend/app/Support/DashboardSummary.php` dan `backend/resources/views/filament/pages/dashboard.blade.php`. Huruf dimuat dari fonts.bunny.net.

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
| Foto beranda, kredit foto, dan judulnya | Pengaturan Cabang, tab Beranda; bila kosong dipakai foto bawaan (lihat `frontend/src/assets/SUMBER-FOTO.md`) |
| Tombol dan kotak cari Direktori Anggota | Pengaturan Cabang, tab Tautan; bawaannya direktoripdpi.com tersaring Cabang Banyumas |
| Sambutan ketua, sejarah cabang, visi, misi, Mars | Pengaturan Cabang |
| Acara utama di beranda | Event; acara terdekat tampil paling besar |
| Pengurus dan tombol unduh SK | Pengurus (SK hanya bila diizinkan) |
| Berkas AD/ART | Dokumen, kategori Tata Kelola, judul memuat "AD", "ART", atau "Anggaran Dasar" |
| Angka di beranda dan bagian atas halaman | Statistik, sesuai penempatannya |
| Tanya jawab di halaman Kontak | FAQ |

Pesan dari formulir kontak masuk ke menu Pesan Masuk (dibatasi lima kiriman per menit per pengunjung).

Bila menambah halaman baru, daftarkan alamatnya di `frontend/src/App.tsx` dan di `backend/app/Support/PageMeta.php` (judul halaman dan sitemap).

## Hosting

Disiapkan di Fase 7. Satu domain: jalankan `npm run pasang`, lalu unggah folder `backend/`.

- Salin `backend/.env.production.example` menjadi `.env` di server. `APP_DEBUG` harus tetap `false`.
- PHP di server perlu `upload_max_filesize` minimal 12M dan `post_max_size` minimal 16M.
- Aturan untuk Apache ada di `backend/public/.htaccess`. Nginx memerlukan aturan setara.

## Versi demo untuk presentasi

`npm run build:demo` di folder `frontend` membuat web tanpa server: isinya salinan tetap di dalam browser dan formulir kontak tidak mengirim apa pun. Di Vercel, Root Directory diisi `frontend`; pengaturan lainnya sudah ada di `frontend/vercel.json`.

Di versi demo, `/admin` membuka panel admin tiruan (`frontend/src/demo/admin`): tombol Masuk menerima isian apa pun, dan perubahan hanya tersimpan di browser pengunjung sampai tab ditutup. Panel ini tidak ikut ke build biasa. Panel admin asli di server tetap memerlukan akun dan kata sandi.

Tanpa pengaturan tambahan, nama dan isi yang tampil adalah contoh. Data asli diberikan lewat variabel `DEMO_DATA`, berupa JSON `{"settings": ..., "management": ...}` dari alamat `/api/v1/settings` dan `/api/v1/management`. Variabel itu disimpan di pengaturan Vercel, jangan di repositori. Siapa pun yang punya tautan demo bisa membaca isinya.

## Keamanan

Web publik hanya boleh memuat sumber yang tercantum di `CONTENT_POLICY` (`backend/app/Http/Controllers/WebController.php`). Bila menambah peta tertanam, video, analitik, atau huruf dari layanan lain, tambahkan sumbernya di sana; kalau tidak, browser akan memblokirnya.
