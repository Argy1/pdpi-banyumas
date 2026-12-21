# Catatan Revisi dan Progres

Diperbarui: **21 Desember 2026**

Dokumen ini mencatat apa yang diminta, apa yang berubah, dan apa yang masih tersisa. Rencana awal ada di [rencana-konversi-pdpi-banyumas.md](rencana-konversi-pdpi-banyumas.md), daftar data yang diperlukan di [data-pdpi-banyumas.md](data-pdpi-banyumas.md). Repositori ini publik, jadi data pribadi dan sandi tidak ditulis di sini.

## Status sekarang

| Hal | Keadaan |
|---|---|
| Web publik | Tayang di https://pdpi-banyumas.vercel.app (Vercel) |
| Backend, database, unggahan | Railway |
| Login admin | `/login` di domain web publik; sudah dicoba pemilik dan berhasil |
| Mesin pencari | Masih **ditolak** (`noindex`), karena masa uji |
| Domain sendiri | Belum ada |
| Test otomatis | Backend 115 lolos, frontend 79 lolos; lint, cek tipe, dan build lolos (21 Desember) |
| Pustaka | Backend bersih (`composer audit`, diperbarui 20 Desember). Frontend: paket yang dipakai pengunjung bersih, alat pengembangan masih punya 2 peringatan |

## Riwayat revisi

### 21 Desember 2026

| Permintaan | Yang dikerjakan | Commit |
|---|---|---|
| Slider bergerak dan ganti otomatis | Pergantian memudar tiap 6 detik, gambar membesar sangat pelan, garis kecil di penanda yang terisi sampai slide berikutnya. Tidak lagi berhenti saat kursor lewat atau tombol difokus (hanya tombol jeda). Tetap jalan bagi pengunjung yang mematikan animasi di perangkatnya, tanpa gerak zoom | `feat: slider bergerak…` |
| Judul slide ikut tampil | Judul, teks pendamping, dan tombol bertautan ditulis di kiri bawah gambar di atas bayangan biru malam, muncul bergantian dari bawah. Isian baru di **Slider Beranda**: teks pendamping, tulisan tombol, saklar "Tulis judul di atas gambar" (matikan untuk poster bertulisan). Panah dan jeda dipindah ke satu kapsul di kanan bawah supaya tidak menimpa tulisan | sama |
| Popup sambutan disatukan dengan popup lain | Satu menu **Popup** dengan dua jenis: "Sambutan ketua" (teks kiri, foto kanan; foto dan nama dari tab Ketua) dan "Pengumuman" (gambar di atas). Urutan bebas diseret, sambutan juga punya tanggal akhir. Kolom "Tampilkan popup sambutan" dan "Teks popup" dihapus dari tab Ketua; teks yang sudah ada dipindah otomatis oleh migrasi menjadi popup pertama | sama |
| Slider disatukan dengan Agenda, menu yang tidak terpakai dihapus | Menu **Slider Beranda** dihapus; Agenda (dulu "Event") dan Berita punya saklar "Tampilkan di slider beranda". Gambar slide dari poster atau sampul, menekannya membuka halamannya, agenda lewat turun sendiri. Poster tampil utuh di samping tulisan (di ponsel di atasnya). Kartu besar "Acara terdekat" dihapus. Menu **Peta Jalan, Statistik, Mitra, FAQ** dihapus berikut tampilannya di web, termasuk deretan angka otomatis di kepala halaman. Menu admin dari 16 jadi 11. Tabel lama tetap ada di database | `feat: slider dari agenda…` |

### 20 Desember 2026

| Permintaan | Yang dikerjakan | Commit |
|---|---|---|
| Beranda seperti papdipurwokerto.or.id: gambar geser yang diatur admin, tanpa judul besar | Menu admin **Slider Beranda** (gambar lebar, gambar ponsel, tautan, tampil utuh, urutan). Judul "PDPI Cabang Banyumas", kalimat, dan dua tombol di beranda dihapus. Bilah menu di beranda menjadi biru malam | `3858829` |
| Popup bisa banyak, digeser kanan-kiri, sambutan selalu pertama, gambar diatur admin | Menu admin **Popup** (gambar, judul, teks, tombol, tanggal akhir) | `3858829` |
| Header terlalu penuh | Menu atas tinggal Agenda, Dokumen, Berita, Profil, Kontak. Pengurus masuk ke Profil; Beranda lewat logo | `c643cce` |
| Halaman bisa dibaca berurutan tanpa naik ke header | Blok "Selanjutnya/Sebelumnya" di bawah tiap halaman, tab halaman Profil serta Berita dan Galeri, daftar "lainnya" di halaman isi berita dan agenda | `c643cce` |
| Cek apakah semua menu admin tersambung ke web | Audit (lihat di bawah). Tombol "Jadikan acara utama" yang tidak berpengaruh dihapus | `56f807a` |
| Perbarui pustaka backend yang punya peringatan keamanan | 28 paket PHP naik versi kecil (termasuk Laravel 13.48 dan Symfony 7.4.27); 118 test lolos, `composer audit` bersih | pembaruan `composer.lock` |

### 18 Desember 2026

| Permintaan | Yang dikerjakan | Commit |
|---|---|---|
| Galeri bisa unggah lebih dari satu foto | Satu entri galeri menjadi **album** (sampai 40 foto); foto lama dipindahkan otomatis | `8ccca96` |
| Masukkan Mars PDPI dari video YouTube | Rekaman bawaan di halaman Mars; unggahan admin menggantikannya | `8ccca96` |
| Popup: teks di kiri, foto di kanan | Dibalik, juga di ponsel | `8ccca96` |
| Login satu domain dan tombol login di header | `/login` diteruskan ke panel admin; tombol **Masuk** di header | `4c05693`, `753a503` |
| Tulisan header bertumpuk dan tombol Masuk hanya gembok di sebagian laptop | Header dirapikan, tulisan "Masuk" selalu tampil di desktop | `b77934e` |

### 8 sampai 16 Desember 2026

| Tanggal | Yang dikerjakan | Commit |
|---|---|---|
| 8 Des | Permintaan klien: desain batik diganti landing page berfoto Gunung Slamet; tautan Direktori Anggota | `4f5735d` |
| 9 Des | Foto ketua, sekretaris, dan bendahara (versi demo) | `b536c50` |
| 15 Des | Produksi: Railway untuk backend, Vercel untuk web; kode demo dihapus; popup sambutan ketua | `5670104` sampai `d094313` |
| 16 Des | Popup sambutan diperkecil | `db1a39d` |

### 30 November sampai 1 Desember 2026

Awal proyek: web React, backend Laravel dengan panel admin dan API, mode demo untuk presentasi, lalu desain batik Banyumasan (kemudian diganti).

## Audit panel admin dan web (20 Desember 2026)

Tabel di bawah sudah disesuaikan dengan revisi 21 Desember.

Tiap menu diisi lewat form admin yang sebenarnya di lingkungan uji, lalu diperiksa tampil di halaman web. Semua halaman admin terbuka, semua isian keluar di API, dan unduhan dokumen serta SK berfungsi.

| Menu admin | Tampil di web |
|---|---|
| Popup (sambutan ketua dan pengumuman) | Saat web dibuka |
| Berita | Slider (bila dipilih), beranda, Berita, isi berita |
| Agenda | Slider (bila dipilih), beranda, Agenda, rincian |
| Dokumen | Beranda, Dokumen, AD/ART |
| Galeri | Beranda, Galeri |
| Pengurus | Beranda, Pengurus |
| Anggota Muda | Anggota Muda |
| Program | Program Kerja |
| Sejarah | Sejarah |
| Pesan Masuk | Menerima kiriman formulir Kontak |
| Pengaturan Cabang | Header, footer, profil, foto dan nama ketua (dipakai popup sambutan), Mars |

Hal yang perlu diketahui admin:

- Bagian yang datanya kosong **disembunyikan** di web, bukan rusak.
- Halaman AD/ART hanya menampilkan dokumen berkategori Tata Kelola yang judulnya memuat "AD", "ART", atau "Anggaran".
- Slider memuat paling banyak 8 slide; agenda mendatang didahulukan.

Teks yang **tidak bisa diubah lewat admin** (tertulis di kode): sejarah PDPI nasional, nilai-nilai PDPI, ringkasan isi AD/ART, lirik Mars, dan kalimat pengantar tiap halaman.

Batas audit: diuji otomatis di lingkungan lokal, bukan dengan mengklik panel produksi.

## Isi web yang masih kosong (per 20 Desember 2026)

Sudah terisi: pengurus, identitas dan alamat, email, visi dan misi, foto ketua, popup sambutan, satu berita, satu album galeri.

Belum terisi:

- Popup tambahan
- Agenda dan dokumen (termasuk AD/ART)
- Program, sejarah cabang dan tonggaknya
- Anggota muda
- Telepon, WhatsApp, jam layanan, kode pos, tautan peta, tahun berdiri, wilayah cakupan
- Media sosial dan tautan keanggotaan
- Sambutan lengkap dan kutipan ketua
- Partitur Mars

## Pekerjaan yang tersisa

| Prioritas | Pekerjaan | Siapa |
|---|---|---|
| Tinggi | Cadangan otomatis database dan file unggahan di Railway (belum diatur) | Pengembang, pemilik akun |
| Sedang | Mengisi isi web di atas lewat panel admin | Pengurus cabang |
| Sedang | Memastikan rekaman Mars boleh dipakai, atau mengganti dengan rekaman resmi | Pengurus cabang |
| Sedang | Panduan singkat pemakaian panel admin | Pengembang |
| Saat diresmikan | Domain sendiri; hapus `X-Robots-Tag` di `frontend/vercel.json`; ganti `WEB_URL` dan `APP_URL` di Railway | Pengembang, pemilik akun |
| Nanti | Pesan kontak diteruskan ke email (perlu akun SMTP) | Menunggu keputusan |

## Cara mencatat revisi berikutnya

Tambahkan baris di **Riwayat revisi** (permintaan, yang dikerjakan, nomor commit), lalu perbarui **Status sekarang** dan **Pekerjaan yang tersisa**. Bila revisinya mengubah tampilan atau cara mengisi, perbarui juga `README.md`, `DESIGN.md`, dan `PRODUCT.md`.
