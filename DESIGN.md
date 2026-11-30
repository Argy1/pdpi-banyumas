---
name: PDPI Cabang Banyumas
description: Web cabang sebagai sehelai kain batik Banyumasan - kepala kain untuk navigasi, badan kain untuk isi.
colors:
  soga: "hsl(11 67% 25%)"
  soga-tua: "hsl(12 77% 15%)"
  soga-pucat: "hsl(17 60% 88%)"
  wulung: "hsl(237 33% 12%)"
  wulung-terang: "hsl(234 24% 24%)"
  wedelan: "hsl(220 59% 30%)"
  wedelan-pucat: "hsl(222 44% 92%)"
  kunyit: "hsl(44 91% 50%)"
  kunyit-muda: "hsl(47 94% 86%)"
  kunyit-tua: "hsl(41 100% 18%)"
  mori: "hsl(60 20% 98%)"
  abu: "hsl(220 21% 95%)"
  redup: "hsl(233 15% 35%)"
  garis: "hsl(229 17% 87%)"
  merah: "hsl(2 70% 42%)"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "4.1rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.08
  body:
    fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
rounded:
  field: "0.75rem"
  row: "1rem"
  panel: "1.5rem"
  pill: "9999px"
spacing:
  gutter-phone: "1.25rem"
  gutter-desktop: "3rem"
  section: "3.5rem"
  rail: "19rem"
components:
  button-kunyit:
    backgroundColor: "{colors.kunyit}"
    textColor: "{colors.wulung}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.5rem"
    height: "2.9rem"
  button-wulung:
    backgroundColor: "{colors.wulung}"
    textColor: "{colors.mori}"
    rounded: "{rounded.pill}"
  button-garis:
    backgroundColor: "{colors.mori}"
    textColor: "{colors.wulung}"
    rounded: "{rounded.pill}"
  field:
    backgroundColor: "{colors.mori}"
    textColor: "{colors.wulung}"
    rounded: "{rounded.field}"
    padding: "0.625rem 1rem"
  nav-item-active:
    backgroundColor: "{colors.kunyit}"
    textColor: "{colors.wulung}"
    rounded: "{rounded.field}"
---

# Design System: PDPI Cabang Banyumas

## Overview

**Creative North Star: "Sehelai kain Banyumasan"**

Web disusun seperti kain batik: **kepala kain** (panel soga bermotif) memegang navigasi, **tumpal** (deretan segitiga) menjadi tepinya, dan **badan kain** memuat isi sebagai daftar yang rapat dan mudah dipindai dokter di sela praktik. Warna hadir sebagai bidang utuh, bukan aksen kecil. Motif adalah gambar SVG buatan sendiri yang terilhami rimpang jahe (Jahe Srimpang) dan daun talas (Lumbon); bukan salinan batik asli.

Ditolak atas permintaan pengguna: kemiripan dengan klikpdpi.com (blok logo di tengah, kartu geser melengkung, hijau tua dengan jingga, judul serif, menu pil mengambang).

**Key Characteristics:**
- Panel navigasi soga tetap di kiri; di ponsel menjadi pita atas dan bilah menu bawah.
- Daftar berbaris dengan garis pemisah menggantikan deretan kartu.
- Satu warna aksi: kunyit.
- Keadaan tanpa foto atau tanpa data diisi bidang motif.

## Colors

Warna pekat pewarna batik di atas putih mori yang netral.

### Primary
- **Soga** (cokelat kemerahan): kepala kain, ikon unduh, angka tanggal pada baris agenda, bidang penutup.
- **Kunyit** (kuning): satu-satunya warna aksi utama dan penanda menu aktif.

### Secondary
- **Wedelan** (biru indigo): bidang kedua (tanggal acara, pengurus, formulir), tautan teks, cincin fokus.

### Neutral
- **Wulung** (hitam kebiruan): teks, blok acara utama, footer, bilah menu ponsel.
- **Mori** (putih): latar halaman. **Abu**: wadah saringan. **Redup**: teks sekunder. **Garis**: pemisah.
- **Merah**: hanya pesan galat.

### Named Rules
**The One Action Rule.** Kunyit dipakai untuk aksi utama dan posisi aktif, bukan hiasan teks di bidang terang.

**The Mori Rule.** Latar tetap putih netral; jangan digeser menjadi krem.

## Typography

**Display Font:** Bricolage Grotesque (system-ui)
**Body Font:** Atkinson Hyperlegible (system-ui)

**Character:** judul tebal dan lugas; isi dipilih demi keterbacaan di ponsel.

### Hierarchy
- **Display** (800, sampai 4.1rem, 1.02): judul beranda.
- **Headline** (800, 2 - 2.5rem): judul bagian. Judul halaman sampai 3.5rem.
- **Title** (800, 1.25 - 1.75rem): judul acara, berita, dokumen.
- **Body** (400, 1rem, 1.55): panjang baris dibatasi 60 - 70ch.
- **Label** (700, 0.82 - 0.95rem): tombol dan cap status. Angka memakai tabular numerals.

### Named Rules
**The No-Eyebrow Rule.** Tidak ada label kecil di atas judul; judul berdiri sendiri.

## Layout

Panel kiri 19rem + tumpal 30px mulai 1024px. Isi memakai wadah 68rem dengan ruang tepi 1.25rem (ponsel) sampai 3rem. Bagian berselang antara latar mori dan bidang penuh (wedelan, soga, abu). Susunan dua atau tiga kolom baru dipakai mulai 1280px karena lebar sudah dikurangi panel. Ponsel: ruang bawah 4.4rem untuk bilah menu.

## Elevation & Depth

Datar. Kedalaman datang dari bidang warna dan garis 2px, tanpa bayangan pada isi web publik.

## Shapes

Tombol dan cap berbentuk pil. Isian 0.75rem, baris putih 1rem, bidang besar 1.5rem. Tepi segitiga tumpal adalah siluet khas.

## Components

### Buttons
- **Primary:** kunyit, teks wulung; hover kunyit muda.
- **Secondary:** wulung pekat, atau bergaris 2px garis dengan hover wedelan.
- **Di bidang gelap:** bergaris putih; tombol kunyit yang nonaktif berubah putih transparan.
- **Fokus:** garis 3px wedelan, kunyit di bidang gelap.

### Chips
Cap status pil: dibuka (kunyit muda), terbatas (soga pucat), selesai atau tutup (abu).

### Inputs / Fields
Garis 2px, latar putih, fokus bergaris wedelan. Saringan dikumpulkan dalam wadah abu.

### Navigation
Judul menu 1.6rem tebal; aktif berlatar kunyit dengan panah. Subhalaman muncul di bawah bagian yang dibuka. Ponsel: Agenda, Dokumen, Pengurus, Menu; Menu membuka lembar bawah.

### Daftar agenda (signature)
Blok acara terdekat: kolom tanggal besar di wedelan, rincian di wulung, tombol Daftar. Di bawahnya baris tanggal soga, judul, kota, status.

### Motif
Rimpang tumbuh sekali saat web pertama dibuka (1,4 detik, dimatikan bila gerak dikurangi). Bidang daun menggantikan foto yang belum ada.

## Do's and Don'ts

### Do:
- **Do** tampilkan isi sebagai daftar berbaris, dengan satu aksi jelas per baris atau blok.
- **Do** tandai isi rekaan sebagai "Contoh".
- **Do** samakan token warna dengan panel admin (`backend/app/Support/BrandColors.php`; dijaga test).

### Don't:
- **Don't** kembali ke blok logo di tengah, kartu geser, deretan kartu ikon, hijau-jingga, atau judul serif.
- **Don't** memakai teks bergradasi, kaca buram, atau garis aksen di satu sisi kotak.
- **Don't** menyebut gambar motif sebagai batik Banyumas asli.
