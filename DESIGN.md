---
name: PDPI Cabang Banyumas
description: Web cabang yang dibuka lewat pemandangan daerahnya sendiri, lalu isi yang lugas.
colors:
  malam: "hsl(219 47% 11%)"
  malam-terang: "hsl(217 36% 22%)"
  slamet: "hsl(214 46% 27%)"
  slamet-pucat: "hsl(213 44% 92%)"
  senja: "hsl(23 84% 59%)"
  senja-muda: "hsl(27 92% 72%)"
  senja-pucat: "hsl(27 92% 91%)"
  senja-tua: "hsl(19 82% 36%)"
  langit: "hsl(214 40% 83%)"
  dasar: "hsl(0 0% 100%)"
  kabut: "hsl(213 32% 95%)"
  redup: "hsl(217 17% 38%)"
  garis: "hsl(214 28% 87%)"
  merah: "hsl(2 70% 42%)"
typography:
  display:
    fontFamily: "'Schibsted Grotesk', system-ui, sans-serif"
    fontSize: "4.75rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Schibsted Grotesk', system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.1
  body:
    fontFamily: "'Schibsted Grotesk', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Schibsted Grotesk', system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
rounded:
  field: "0.75rem"
  row: "1rem"
  panel: "1.5rem"
  pill: "9999px"
spacing:
  gutter-phone: "1.25rem"
  gutter-desktop: "2.5rem"
  section: "5rem"
  container: "73.75rem"
components:
  button-senja:
    backgroundColor: "{colors.senja}"
    textColor: "{colors.malam}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.5rem"
    height: "3rem"
  button-malam:
    backgroundColor: "{colors.malam}"
    textColor: "{colors.dasar}"
    rounded: "{rounded.pill}"
  button-garis:
    backgroundColor: "{colors.dasar}"
    textColor: "{colors.malam}"
    rounded: "{rounded.pill}"
  field:
    backgroundColor: "{colors.dasar}"
    textColor: "{colors.malam}"
    rounded: "{rounded.field}"
    padding: "0.625rem 1rem"
---

# Design System: PDPI Cabang Banyumas

## Overview

**Creative North Star: "Senja di bawah Slamet"**

Layar pertama adalah foto daerah (bawaan: Gunung Slamet dari Stasiun Purwokerto) dengan menu transparan, nama cabang besar, dan dua tombol. Di bawahnya isi disusun lugas di atas putih: daftar bergaris tipis, bidang kabut, dan satu bidang malam untuk pencarian anggota. Arah ini mengikuti gambar referensi klien (disetujui 8 Desember 2026) dan menggantikan desain batik sebelumnya.

Tetap ditolak: kemiripan dengan klikpdpi.com (blok logo di tengah, kartu geser melengkung, hijau tua dengan jingga, judul serif, menu pil mengambang).

**Key Characteristics:**
- Foto selebar layar di beranda; foto yang sama, lebih pendek, di tiap halaman dalam.
- Menu di atas foto, berubah menjadi bidang malam saat digulir; di bawah 1280px menjadi tombol menu.
- Daftar berbaris untuk agenda dan dokumen; kartu hanya untuk orang, berita, dan foto.
- Satu warna aksi: senja.

## Colors

Warna diambil dari foto: biru malam, biru gunung, dan jingga senja.

- **Malam:** teks, footer, bidang pencarian anggota, menu saat digulir, kotak tanggal.
- **Slamet:** bidang kedua (angka cabang, pengurus inti, formulir kontak), huruf pengganti foto.
- **Senja:** tombol utama dan garis menu aktif. Teks di atasnya selalu malam, bukan putih.
- **Senja tua:** tautan teks di latar terang. **Senja muda:** teks sorot di bidang gelap.
- **Kabut, garis, redup:** latar bergantian, pemisah, dan teks sekunder.

### Named Rules
**The One Action Rule.** Senja hanya untuk aksi utama, posisi aktif, dan tautan; bukan bidang besar.

**The Scrim Rule.** Tulisan di atas foto selalu memakai tirai gelap (`.tirai`), karena admin bisa mengganti fotonya dengan foto yang terang.

## Typography

Schibsted Grotesk untuk judul dan isi. Judul 800 dengan jarak huruf rapat; angka memakai tabular numerals. Tidak ada label kecil di atas judul.

## Layout

Wadah 73,75rem dengan tepi 1,25rem (ponsel) sampai 2,5rem. Jarak antarbagian beranda 5rem di layar lebar, 3,5rem di ponsel. Kartu acara terdekat menumpang 3,5rem di atas tepi foto. Menu menumpang di atas isi, jadi tiap halaman dibuka dengan foto atau bidang gelap (`RuangMenu`).

## Elevation & Depth

Datar, dengan dua pengecualian: kartu acara terdekat dan menu turun memakai bayangan lembut karena menumpang di atas isi lain.

## Shapes

Tombol dan cap berbentuk pil. Isian 0,75rem, kartu 1rem, bidang besar 1,5rem. Garis pemisah 1px.

## Components

- **Tombol:** senja (utama), malam (kedua di latar terang), bergaris, dan bergaris putih di atas foto.
- **Menu:** garis senja di bawah butir aktif; Berita dan Profil punya menu turun lewat sentuhan penunjuk atau fokus papan tik.
- **Tombol Masuk (admin):** pil bergaris putih dengan ikon gembok, di sebelah kiri tombol senja "Direktori Anggota"; sengaja bergaris dan kecil karena senja hanya untuk aksi utama pengunjung. Tulisan "Masuk" selalu tampil di layar desktop (mulai 1280px); kotak header desktop dilebarkan sampai 88rem (isi halaman tetap 73,75rem) supaya nama cabang, menu, Masuk, dan Direktori Anggota tetap satu baris; di tablet berupa lingkaran bergembok di samping tombol menu; di ponsel ada di dasar laci menu sebagai "Masuk admin" dengan keterangan "Khusus pengurus". Menuju `/login`, di luar aplikasi React, jadi memakai tautan biasa.
- **Pencarian anggota:** kotak putih berbentuk pil di bidang malam; membuka Direktori PDPI di tab baru. Hilang bila alamat direktori dikosongkan.
- **Galeri:** satu entri adalah album; sampulnya foto pertama dan album berisi lebih dari satu foto diberi cap jumlah foto di pojok sampul. Penampil album memakai tombol sebelumnya/berikutnya, panah papan tik, dan deretan gambar kecil.
- **Kredit foto:** selalu ada di footer selama foto yang dipakai mensyaratkannya.
- **Popup sambutan:** muncul sekali tiap web dibuka, hanya bila teksnya diisi di admin. Teks dan satu tombol senja di kiri, potret ketua di kanan (di ponsel: potret kecil di kanan judul, tombol tutup di strip kosong di atasnya). Potret berdiri di depan langit senja dan siluet Slamet yang digambar datar (`PanggungFoto`), dipakai juga di bagian sambutan beranda.
- **Gerak:** foto mengendap sekali (1,8 detik) saat web pertama dibuka; dimatikan bila pengunjung mengurangi gerak.

## Do's and Don'ts

### Do:
- **Do** tampilkan isi sebagai daftar berbaris, dengan satu aksi jelas per baris atau blok.
- **Do** tandai isi rekaan sebagai "Contoh".
- **Do** samakan token warna dengan panel admin (`backend/app/Support/BrandColors.php`; dijaga test).
- **Do** simpan sumber dan lisensi setiap foto bawaan di `frontend/src/assets/SUMBER-FOTO.md`.

### Don't:
- **Don't** memakai panel samping, motif hias, kartu geser, atau deretan kartu ikon.
- **Don't** memakai teks bergradasi, kaca buram, atau garis aksen di satu sisi kotak.
- **Don't** menampilkan gambar buatan AI sebagai foto daerah atau kegiatan.
