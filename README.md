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

Web berjalan di dua tempat, dan keduanya terbit otomatis saat `main` di-push:

| Bagian | Tempat | Berkas pengaturan |
|---|---|---|
| Web publik | Vercel (`pdpi-banyumas`, Root Directory `frontend`) | `frontend/vercel.json` |
| Backend, database, unggahan, panel admin | Railway (proyek `pdpi-banyumas`: layanan `web` dan `MySQL`) | `Dockerfile`, `docker/` |

Vercel meneruskan (proxy, bukan pengalihan) `/api`, `/storage`, `/sitemap.xml`, serta semua yang dipakai panel admin ke Railway: `/login`, `/admin`, `/livewire-*`, dan aset panel (`/css/filament`, `/js/filament`, `/fonts/filament`, `/css/pdpi-panel.css`, `/images`). Jadi admin masuk lewat satu domain: **`/login`** di domain web publik (tombol "Masuk" di header web). `/admin/login` dialihkan ke `/login`. Alamat Railway tidak pernah terlihat pengunjung.

Agar panel mau bekerja di belakang proxy, Laravel harus menganggap domain web publik sebagai alamatnya sendiri (`App\Http\Middleware\UseCanonicalHost`): **variabel `WEB_URL` di Railway wajib berisi domain web publik** (sekarang `https://pdpi-banyumas.vercel.app`). Bila kosong, tautan, aset, dan unggahan panel memakai domain Railway sehingga login dari domain web publik gagal. Bila alamat Railway berubah (misalnya memakai domain sendiri), ganti di `frontend/vercel.json`, serta variabel `APP_URL` di Railway. Bila domain web publik berubah, ganti `WEB_URL`.

- Unggahan admin disimpan di volume Railway yang dipasang di `/var/www/html/storage/app`. Jangan dilepas: isinya tidak ada di tempat lain.
- Migrasi database dijalankan otomatis tiap layanan menyala (`docker/start.sh`).
- `APP_KEY` hanya disimpan di variabel Railway.
- Akun admin dibuat lewat terminal: `railway ssh`, lalu `php artisan admin:buat`.
- Selama masa uji, `frontend/vercel.json` mengirim `X-Robots-Tag: noindex`. Hapus baris itu saat web diresmikan supaya muncul di mesin pencari.

Hosting PHP biasa (cPanel atau VPS) juga bisa, dengan satu domain: `npm run pasang`, unggah folder `backend/`, salin `.env.production.example` menjadi `.env` (`APP_DEBUG` tetap `false`), dan setel `upload_max_filesize` minimal 12M serta `post_max_size` minimal 16M.

## Keamanan

Web publik hanya boleh memuat sumber yang tercantum di `CONTENT_POLICY` (`backend/app/Http/Controllers/WebController.php`). Bila menambah peta tertanam, video, analitik, atau huruf dari layanan lain, tambahkan sumbernya di sana; kalau tidak, browser akan memblokirnya.
