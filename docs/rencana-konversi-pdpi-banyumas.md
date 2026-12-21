# Rencana Konversi Web PDPI Banyumas

Tanggal: 30 November 2026 · Diperbarui: 20 Desember 2026 · Status: **Fase 0 sampai 4 dan Fase 6 selesai; Fase 5 menunggu data cabang; Fase 7 sebagian (sudah tayang untuk uji)**

Dokumen pendamping: [data-pdpi-banyumas.md](data-pdpi-banyumas.md) (data yang sudah ada dan yang masih perlu) dan [catatan-revisi.md](catatan-revisi.md) (revisi sesudah rencana ini, keadaan terbaru, dan pekerjaan tersisa).

## 1. Keputusan yang sudah disepakati

| Hal | Keputusan |
|---|---|
| Cakupan | Web publik dan panel admin sekaligus |
| Backend | Laravel dan MySQL |
| Tampilan publik | React yang sekarang dipertahankan, datanya diambil lewat API |
| Desain | Berubah atas permintaan klien: landing page berfoto (8 Desember), lalu slider gambar di beranda (20 Desember). Rinciannya di `DESIGN.md` |
| Akun login | Satu admin |
| Dikelola dari admin | Berita, Event, Pengurus, Anggota Muda, Dokumen, Galeri, Profil, Program, Beranda; pesan kontak masuk ke panel |
| Data resmi | SK kepengurusan dan kontak sekretariat sudah diterima; sisanya menyusul |
| Hosting | Vercel (web publik) dan Railway (backend, MySQL, unggahan), sejak 15 Desember 2026 |
| Repositori | `pdpi-banyumas`, publik, riwayat baru |
| Nama organisasi | PDPI Cabang Banyumas, disimpan di pengaturan agar bisa diubah |
| File data asli | Folder `data-banyumas/` di komputer lokal, tidak masuk git |

## 2. Kondisi saat ini

- Web publik React ada di `frontend/` dan mengambil semua data cabang dari API. Data contoh sudah dihapus dari kode.
- Backend Laravel ada di `backend/`: panel admin di `/admin`, API publik di `/api/v1`, dan penyajian hasil build web beserta judul tiap halaman serta sitemap.
- Nama, data, dan gambar cabang lama sudah tidak ada di kode. Komponen dan paket yang tidak dipakai sudah dihapus.
- Jejak Lovable sudah dihapus.
- Test (20 Desember 2026): backend 118 lolos, frontend 73 lolos. Lint, cek tipe, dan build lolos.
- `npm audit` (paket yang dipakai pengunjung) dan `composer audit`: tidak ada kerentanan yang diketahui (20 Desember 2026).
- Daftar di bagian 3 menggambarkan kondisi awal.

## 3. Daftar masalah yang harus diperbaiki

Kolom **Bukti**: *Browser* berarti sudah diuji di browser, *Kode* berarti terbaca dari kode atau alat pemeriksa. Kolom **Fase** merujuk ke bagian 8.

### Kritis

| ID | Masalah | Bukti | Perbaikan | Fase |
|---|---|---|---|---|
| B01 | Pencarian dan filter di Berita, Event, Dokumen tidak bekerja: kotak cari kembali kosong, filter kembali ke "Semua". Penyebab di `use-url-query-state.ts`: perubahan kedua (reset halaman) menimpa yang pertama. Urutkan dan pindah halaman berfungsi. | Browser | Ubah beberapa parameter dalam satu pembaruan, tambah test | 1 |
| B02 | Formulir kontak menampilkan "Pesan berhasil dikirim" padahal tidak mengirim apa pun | Browser | Kirim ke API, simpan, tampil di panel admin | 4 |
| B03 | Login palsu: email dan password apa pun yang formatnya benar diterima | Browser | Hapus form publik; login asli hanya di `/admin` | 4 |
| B04 | Unduh AD/ART rusak: file tidak ada, yang terunduh halaman web | Browser | File diunggah lewat admin; tombol disembunyikan bila belum ada | 4 |

### Tinggi

| ID | Masalah | Bukti | Perbaikan | Fase |
|---|---|---|---|---|
| B27 | Di HP, daftar pengurus tidak pernah muncul: bagiannya sekitar 15.000 px, sedangkan animasi menunggu 16% terlihat (ditemukan saat Fase 1) | Browser | Tampilkan begitu sebagian terlihat | 1 |
| B05 | 40 kelas warna transparan (74 pemakaian, 21 file) tidak menghasilkan CSS. Teks deskripsi di bagian atas halaman nyaris tak terbaca, navbar tembus pandang, banyak latar dan garis hilang. | Browser | Daftarkan nilai opasitas 4, 6, 7, 8, 9, 12, 14, 16, 18, 22, 24, 26, 38, 52, 58, 66, 72, 78, 82, 94, 97 di `tailwind.config.ts`, lalu periksa visual | 1 |
| B06 | Pindah halaman lewat menu tidak kembali ke atas | Browser | Gulir ke atas setiap ganti rute | 1 |
| B07 | Tabel Dokumen terpotong di HP (lebar 492 px dalam kotak 334 px), kolom aksi tidak terjangkau | Browser | Tampilan kartu di layar kecil | 1 |
| B08 | Membuka alamat seperti `/pengurus` langsung bisa 404 di hosting | Kode | Rute cadangan di Laravel mengarah ke aplikasi React | 4 |
| B09 | Tidak ada halaman detail. "Baca artikel" menuju Dokumen, "Daftar Event" menuju Kontak, dokumen selain SK tidak bisa diunduh | Kode | Halaman detail berita dan event, tautan pendaftaran, unduhan asli | 4 |
| B10 | `npm audit`: 29 kerentanan paket (2 kritis, 19 tinggi, 7 sedang, 1 rendah); 14 ada di dependensi produksi, termasuk React Router | Kode | `npm audit fix`, hapus paket tak terpakai (misalnya `zod`), uji ulang | 1 |

### Sedang

| ID | Masalah | Bukti | Perbaikan | Fase |
|---|---|---|---|---|
| B11 | Animasi carousel hero tidak mulus karena semua kartu dibuat ulang tiap pergantian | Browser | Identitas kartu dibuat tetap | 1 |
| B12 | Tahun diformat seperti ribuan: "2.025-2028", "2.001", "2.027" | Browser | Tahun tidak diformat sebagai angka | 1 |
| B13 | Tautan `/kontak#faq` tidak menggulir ke FAQ | Browser | Gulir ke bagian tujuan setelah halaman tampil | 1 |
| B14 | Data bertentangan: periode 2025-2027 dan 2025-2028; dua set telepon dan email | Kode | Satu sumber data dari pengaturan cabang | 5 |
| B15 | Statistik tidak sesuai data ("110+ dokumen" padahal 6). Jumlah pengurus 51 menghitung orang yang sama lebih dari sekali | Browser dan kode | Hitung dari database; angka manual hanya bila ada sumbernya | 4 |
| B16 | "Agenda mendatang" berisi acara April sampai Juli 2026 yang sudah lewat dan masih "open"; "Pembaruan terakhir: hari ini" ditulis tetap | Kode | Status dan tanggal dihitung dari data | 4 |
| B17 | Tautan dan tombol semu: newsletter, ikon media sosial (semua ke klikpdpi.com), Kebijakan Privasi dan Syarat (ke AD/ART), "Semua Event", "Seluruh Program", "Galeri Lengkap" (ke bagian itu sendiri) | Kode | Arahkan ke tujuan benar atau hapus | 4 |
| B18 | Beranda dan halaman Event/Berita memakai data berbeda | Kode | Satu sumber data | 4 |
| B19 | Audio Mars adalah contoh 12 detik dari situs lain; partitur "Segera" | Kode | Unggah audio dan partitur asli | 4, 5 |
| B20 | Galeri hanya kotak gradasi; foto carousel pengurus tampak buatan AI dengan tulisan kacau | Browser | Foto asli dari admin | 4, 5 |

### Rendah

| ID | Masalah | Perbaikan | Fase |
|---|---|---|---|
| B21 | Bahasa halaman `en`, satu judul untuk semua halaman, tanpa gambar pratinjau dan sitemap | Meta per halaman dan per berita, `lang="id"`, sitemap | 4 |
| B22 | Halaman 404 berbahasa Inggris | Terjemahkan, samakan desain | 1 |
| B23 | Sekitar 2 MB aset tak terpakai; hanya 3 dari 49 komponen UI yang diimpor langsung oleh aplikasi | Hapus yang tidak dipakai | 5 |
| B24 | Lint 3 error dan 7 peringatan; `@playwright/test` terdaftar tanpa test | Bersihkan | 1 |
| B25 | Kolom isian tanpa label; carousel tidak bisa dijeda | Tambah label dan jeda otomatis saat disorot | 1 |
| B26 | Anggota muda adalah data contoh, satu di antaranya bertanggal Januari 2027 | Ganti data asli | 5 |

## 4. Arsitektur tujuan

```text
Pengunjung ──► satu domain (Laravel)
                 ├── /            tampilan React (hasil build)
                 ├── /api/v1/...  data publik (JSON)
                 ├── /admin       panel admin (satu akun)
                 └── /storage     file unggahan
                          │
                        MySQL
```

| Bagian | Pilihan |
|---|---|
| Backend | Laravel 13 (PHP 8.3 ke atas) |
| Panel admin | Filament 5 (perlu ekstensi PHP `intl`) |
| Database | MySQL 8 |
| Tampilan publik | React dan Vite yang ada; pengambilan data memakai TanStack Query (sudah terpasang) |
| Satu domain | Tidak perlu pengaturan CORS, cocok untuk VPS maupun cPanel |

Komputer Anda sudah siap: PHP 8.3.30, Composer 2.9.5, MySQL 8.4.3 (Laragon), Node 24.

Struktur folder:

```text
pdpi banyumas/
├── frontend/   kode React (dipindahkan dari akar proyek)
├── backend/    Laravel, API, panel admin
└── docs/       rencana dan panduan
```

## 5. Database

| Tabel | Isi utama |
|---|---|
| `users` | Satu admin |
| `site_settings` | Nama, tagline, kontak, jam layanan, peta, media sosial, logo, foto hero, tautan keanggotaan, sambutan dan foto ketua, audio Mars |
| `milestones` | Tahun dan peristiwa sejarah |
| `management_periods` | Masa bakti, nomor dan tanggal SK, file SK, penanda aktif |
| `management_members` | Nama, jabatan, bidang, foto, urutan |
| `young_members` | Nama, asal S1, mulai PPDS, foto, tampil atau tidak |
| `programs`, `roadmap_items` | Program per pilar dan peta jalan |
| `events` | Judul, jadwal, tempat, format, kategori, kuota, SKP, poster, tautan daftar |
| `news` | Judul, isi, sampul, penulis, kategori, draf atau terbit |
| `documents` | Judul, kategori, file, versi, tanggal |
| `galleries` | Album: judul, kategori, tanggal, daftar foto (kolom JSON `photos`, foto pertama jadi sampul) |
| `partners`, `faqs`, `stats` | Mitra, tanya jawab, angka statistik |
| `contact_messages` | Pesan masuk dan status tindak lanjut |
| `slides` | Gambar slider beranda (lebar dan ponsel), judul, teks pendamping, tombol, tautan, urutan |
| `popups` | Semua halaman popup: jenis (sambutan ketua atau pengumuman bergambar), gambar, judul, teks, tombol, tanggal akhir, urutan |

## 6. API publik

Semua hanya-baca kecuali kontak.

| Alamat `/api/v1` | Kegunaan |
|---|---|
| `GET /settings`, `/home` | Identitas dan isi beranda; semua popup ikut di `/settings`, gambar slider di `/home` |
| `GET /management`, `/young-members`, `/milestones` | Organisasi |
| `GET /programs`, `/faqs`, `/galleries` | Konten pendukung; mitra ikut dalam `/home` |
| `GET /stats/{penempatan}` | Angka per halaman |
| `GET /management/decree` | File SK, hanya bila diizinkan |
| `GET /events`, `/events/{slug}` | Agenda, dengan cari, filter, halaman |
| `GET /news`, `/news/{slug}` | Berita |
| `GET /documents`, `/documents/{id}/download` | Dokumen |
| `POST /contact` | Pesan, dengan validasi, batas frekuensi, dan penangkal spam |

## 7. Peta konversi halaman

| Halaman | Perubahan | Sumber data |
|---|---|---|
| Beranda | Identitas, hero, carousel, sambutan ketua, ringkasan pengurus, program, statistik, event, berita, galeri, mitra, kontak | Admin |
| Profil | Data organisasi, daftar subhalaman | Pengaturan |
| Sejarah | Sejarah cabang Banyumas; sejarah nasional dipertahankan setelah dicek | Admin |
| Visi dan Misi | Teks nasional dipertahankan, sebutan cabang diganti | Kode |
| AD/ART | Unduhan asli | Dokumen |
| Mars | Audio, lirik, partitur asli; ditambah navbar | Pengaturan |
| Pengurus | Susunan baru, unduh SK | Admin |
| Program | Program dan peta jalan | Admin |
| Event dan **detail (baru)** | Cari, filter, pendaftaran | Admin |
| Berita dan **detail (baru)** | Artikel lengkap | Admin |
| Dokumen | Unduhan asli | Admin |
| **Galeri (baru)** | Daftar foto | Admin |
| Anggota Muda | Profil asli | Admin |
| Kontak | Kontak Banyumas, formulir berfungsi, FAQ | Admin |
| Login | Dihapus dari menu publik, diganti `/admin` | - |
| 404 | Bahasa Indonesia | Kode |

Pencarian istilah wilayah dan data cabang lama menemukan **140 kemunculan di 32 file** dalam `src`, belum termasuk `index.html`. Yang terbanyak: `Footer.tsx` (16), `TentangPage.tsx` (14), `ContactSection.tsx` (9). Nama variabel seperti `SK_PENGURUS_SURAKARTA_PDF` dan `HERO_BG_SURAKARTA` ikut diganti.

Aset:

| Keadaan | File |
|---|---|
| Sudah dihapus (Fase 0) | PDF SK Surakarta, `ketua-pdpi.jpeg`, `ikon-surabaya.jpg`, `SK-Kepengurusan-PDPI-Jatim.doc`, `bg-kepengurusan.jpeg`, `patung-keris.jpg`, `logo-pdpi.png` |
| Sudah dihapus (Fase 5) | `keraton-solo.jpg`, empat gambar `carousel-*`, enam `anggota-muda-*`, `logo-pdpi.jpg` |
| Dipakai | `logo-pdpi-hd.png`, `favicon.ico` dan `apple-touch-icon.png` (dibuat ulang dari logo), `lirik-mars-pdpi.txt` |
| Diunggah lewat admin | Foto beranda, kartu geser, ketua, galeri, logo mitra, audio dan partitur Mars, PDF SK |

## 8. Tahapan pengerjaan

Setiap fase diakhiri laporan hasil dan menunggu persetujuan sebelum lanjut.

### Fase 0. Mengamankan dasar (kecil)

- [x] Hapus jejak Lovable dan file cabang lain
- [x] Buat repo GitHub baru `pdpi-banyumas`
- [x] Ganti remote, putuskan kaitan dengan repo lama
- [x] Commit awal dengan riwayat baru dan push

**Selesai bila:** `git remote -v` hanya menunjuk repo baru dan repo lama tidak berubah.

### Fase 1. Memperbaiki tampilan publik (sedang)

- [x] B01, B05, B06, B07, B11, B12, B13, B27
- [x] B10 (sebagian, lihat bagian 2), B22, B24, B25
- [x] Test untuk pencarian, filter, dan halaman
- [x] Naik versi mayor React Router, Vite, dan Vitest (dikerjakan di Fase 6)

**Selesai bila:** build, lint, dan test lolos; semua halaman diperiksa di desktop dan HP.

### Fase 2. Menyiapkan backend (sedang)

- [x] Pindahkan React ke `frontend/`, pasang Laravel di `backend/`
- [x] Database, migrasi, model, data awal (diuji dari nol di MySQL 8.4)
- [x] Akun admin dibuat lewat perintah; password diisi sendiri oleh Anda dan tidak disimpan di repo
- [x] Database kerja `pdpi_banyumas` dibuat dan data SK serta kontak dimuat

Catatan untuk fase berikutnya:

- Nomor narahubung dan PDF SK tertutup secara bawaan (`show_contact_person`, `decree_is_public`).
- File unggahan yang tertutup harus disimpan di penyimpanan privat, bukan `/storage` publik (Fase 3 dan 4).

**Selesai bila:** migrasi berjalan dari nol dan test dasar lolos.

### Fase 3. Panel admin (besar)

Menu: Dasbor · Berita · Event · Pengurus · Anggota Muda · Dokumen · Galeri · Program · Peta Jalan · Mitra · FAQ · Sejarah · Statistik · Pengaturan Cabang · Pesan Masuk.

- [x] Form dengan validasi, unggah file dengan batas jenis dan ukuran
- [x] Draf dan terbit untuk berita

**Selesai bila:** setiap konten bisa ditambah, diubah, dan dihapus; `/admin` tertolak tanpa login.

Batas unggahan: gambar JPG, PNG, WebP 10 MB (diperkecil otomatis di browser); dokumen PDF, Word, Excel 10 MB; audio MP3 12 MB. SVG ditolak.

Catatan untuk Fase 4:

- Dokumen dan SK tersimpan privat (`storage/app/private`). API hanya boleh memberikannya bila `is_published` atau `decree_is_public` aktif.
- Isi berita berupa HTML dari editor; bersihkan (sanitasi) sebelum ditampilkan di web publik.
- Nomor narahubung hanya dikirim API bila `show_contact_person` aktif.

### Fase 4. Menghubungkan web publik ke data (besar)

- [x] API pada bagian 6
- [x] React memakai API, dengan tampilan memuat, kosong, dan gagal
- [x] Halaman detail berita dan event, halaman galeri
- [x] B02, B03, B04, B08, B09, B15 sampai B18, B21
- [x] B19 dan B20 di sisi kode: audio, partitur, dan foto diambil dari admin. File aslinya menunggu Fase 5.

**Selesai bila:** perubahan di admin langsung terlihat di web dan tidak ada lagi data contoh di kode.

Catatan untuk Fase 5:

- Unggah foto kartu geser, foto beranda, foto ketua, logo mitra, galeri, audio dan partitur Mars lewat admin.
- Cocokkan "pokok bahasan" di halaman AD/ART dan teks sejarah nasional dengan dokumen resmi.
- Tonggak sejarah lama tidak dipindahkan karena belum ada sumbernya; isi lewat menu Sejarah.

### Fase 5. Mengisi identitas dan data Banyumas (sedang, butuh data Anda)

- [x] Ganti identitas, teks, dan ikon
- [x] Hapus aset, komponen, dan paket yang tidak dipakai (B23)
- [x] Satu sumber data kontak dan masa bakti (B14)
- [x] Muat data resmi yang sudah diterima: identitas, kontak, pengurus, file SK (tertutup)
- [x] Hapus data contoh anggota muda (B26, bagian kode)
- [ ] Isi foto asli, sambutan ketua, dan data lain (lihat [data-pdpi-banyumas.md](data-pdpi-banyumas.md))
- [ ] Profil anggota muda asli (B26)
- [ ] Persetujuan isi oleh Anda

**Selesai bila:** pencarian "Surakarta", "Solo", "Jatim", "Jawa Timur", "Moewardi", dan "Lamongan" tidak menemukan sisa data lama (sudah terpenuhi di kode); Anda menyetujui isi.

Data boleh dikirim kapan saja, atau diisi sendiri lewat panel admin. Fase 6 bisa berjalan tanpa menunggunya.

### Fase 6. Pengujian akhir (sedang)

- [x] Test API, login admin, dan unggah file
- [x] Telusuri semua halaman dan alur admin di desktop dan HP
- [x] Keamanan: contoh pengaturan produksi dengan debug mati, batas percobaan login, batas kirim formulir, validasi unggahan, header pelindung, akses lintas domain ditutup
- [x] Kecepatan dan ukuran gambar: foto diperkecil otomatis, logo diringankan, file build disimpan browser (kunjungan pertama sekitar 170 KB di Apache)

**Selesai bila:** tidak ada masalah kritis atau tinggi yang tersisa.

Naik versi: Vite 8, Vitest 5, React Router 7, jsdom 28; plugin React diganti ke `@vitejs/plugin-react`.

### Fase 7. Hosting dan serah terima (sedang)

- [x] Pilih hosting dan HTTPS (Vercel dan Railway)
- [ ] Pasang domain sendiri
- [x] Pengaturan server diisi lewat variabel Railway
- [x] Proxy tepercaya diatur; batas kirim dihitung per pengunjung
- [ ] Bila memakai Nginx: tiru aturan `public/.htaccess` (tolak skrip di `/storage`, simpan lama file `/web`, kompresi)
- [x] Unggah, migrasi database (otomatis tiap penerbitan), tautkan penyimpanan
- [ ] Cadangan database dan file otomatis
- [ ] Panduan singkat pemakaian admin dan cara memperbarui web

| | cPanel | VPS |
|---|---|---|
| Syarat | PHP 8.3 ke atas, ekstensi `intl`, `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `gd`, `zip`; `upload_max_filesize` minimal 12M dan `post_max_size` minimal 16M; MySQL 8; akses terminal sangat disarankan | Nginx, PHP-FPM, MySQL |
| Kelebihan | Murah, perawatan ringan | Kendali penuh, pembaruan lebih mudah |
| Kekurangan | Bergantung dukungan penyedia | Perlu merawat server sendiri |

## 9. Risiko

| Risiko | Penanganan |
|---|---|
| Perubahan terdorong ke repo atau proyek Lovable lama | Fase 0 dikerjakan paling awal |
| Hosting tidak mendukung PHP 8.3 | Cek syarat sebelum membeli |
| Data atau nama dokter keliru | Hanya memakai data yang Anda kirim; Anda memeriksa sebelum terbit |
| Foto dan data pribadi tanpa izin | Pastikan persetujuan anggota; tampilkan seperlunya |
| Cakupan melebar | Fitur di bagian 10 dikerjakan terpisah |

## 10. Di luar cakupan

Akun anggota, pendaftaran dan pembayaran event di dalam web, langganan newsletter (formulirnya dihapus), dan versi dua bahasa.

## 11. Pertanyaan terbuka

| No | Pertanyaan | Saran saya |
|---|---|---|
| Q1 | Nama "Cabang Banyumas" atau "Korwil"? SK menyebut penyesuaian dalam 1 tahun | Pakai "Cabang Banyumas"; ubah lewat admin bila sudah ditetapkan |
| Q2 | Nomor narahubung boleh tampil di web? | Tetap tersembunyi sampai yang bersangkutan setuju |
| Q3 | File SK boleh diunduh pengunjung? | Tetap tertutup karena memuat tanda tangan dan nomor anggota |
| Q5 | Pesan kontak juga diteruskan ke email? Perlu akun SMTP | Simpan di panel dulu, email menyusul saat hosting siap |
| Q6 | Sudah punya domain? | Belum; web masih memakai alamat Vercel |
