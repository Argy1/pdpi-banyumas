# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dokter paru dan anggota PDPI Cabang Banyumas adalah pengunjung utama. Mereka membuka web di sela praktik, sering lewat ponsel, untuk mencari agenda ilmiah, dokumen, susunan pengurus, dan berita organisasi. Masyarakat umum adalah pengunjung sekunder.

## Product Purpose

Web resmi cabang: satu tempat untuk agenda, dokumen, pengurus, berita, galeri, dan kontak sekretariat, yang diisi sendiri oleh satu admin lewat panel. Berhasil bila anggota cepat menemukan yang dicari dan web ini tidak tertukar dengan web pusat PDPI (klikpdpi.com).

## Positioning

Ini web cabang daerah Banyumas, bukan salinan web pusat: identitas daerahnya terlihat, dan isinya urusan anggota cabang ini.

## Operating Context

Frontend React (folder `frontend/`) membaca API Laravel (folder `backend/`). Halaman: beranda, tentang, sejarah, visi misi, AD/ART, Mars, pengurus, anggota muda, program, event, berita, galeri, dokumen, kontak. Bagian yang datanya belum diisi tidak ditampilkan. Web publik tayang di Vercel; backend, database, dan panel admin di Railway.

## Capabilities and Constraints

- Semua isi berasal dari panel admin; desain harus tetap rapi saat data masih sedikit atau kosong.
- Nama menu dan susunan beranda boleh diubah. Alamat halaman yang sudah ada sebaiknya tetap berfungsi.
- Web publik hanya memuat sumber yang diizinkan `CONTENT_POLICY` di backend (huruf dari Google Fonts, tanpa skrip luar).
- Panel admin memakai warna dan huruf yang sama dengan web publik.

## Brand Commitments

- Nama: PDPI Cabang Banyumas (Perhimpunan Dokter Paru Indonesia).
- Logo resmi PDPI dipakai apa adanya. Hanya logo ini yang wajib dipertahankan.
- Ciri khas Banyumas boleh dan sebaiknya diangkat sebagai pembeda.
- Permintaan klien (8 Desember 2026): beranda berupa landing page dengan foto Banyumas di latar; motif batik jahe tidak dipakai lagi.
- Permintaan klien (20 Desember 2026): layar pertama beranda menjadi slider gambar yang diatur admin, seperti papdipurwokerto.or.id, tanpa judul besar; popup saat web dibuka bisa beberapa halaman. Revisi 21 Desember 2026: slider bergerak otomatis dengan judul di atas gambar; sambutan ketua digabung ke menu Popup (jenis Sambutan) supaya admin tidak berpindah menu. Revisi berikutnya (21 Desember 2026): slider disatukan dengan Agenda dan Berita, dan menu yang tidak terpakai (Peta Jalan, Statistik, Mitra, FAQ) dihapus berikut tampilannya di web.
- Anggota cabang dapat dicari lewat Direktori PDPI (direktoripdpi.com) dari web ini; datanya tidak disalin.
- Anti-acuan yang diminta pengguna: tampilan klikpdpi.com (blok logo di tengah, kartu geser melengkung, hijau tua dengan jingga, judul serif, menu berbentuk pil mengambang).

## Evidence on Hand

- Nyata: identitas dan alamat cabang, visi dan misi, 22 pengurus masa bakti berjalan (data lokal, tidak disimpan di repositori), logo PDPI, foto ketua, sekretaris, dan bendahara, teks popup sambutan, satu berita, satu album galeri.
- Belum ada: agenda, dokumen, sejarah cabang, sambutan lengkap. Selama belum ada agenda atau berita di slider dipakai foto bawaan berlisensi CC BY-SA 4.0 dari Wikimedia Commons.
- Jangan mengarang angka, mitra, kutipan, atau peristiwa sebagai informasi resmi.

## Product Principles

1. Agenda, dokumen, dan pengurus dicapai dalam satu langkah dari beranda.
2. Identitas Banyumas membedakan, tetapi kesan organisasi dokter tetap terjaga.
3. Halaman kosong atau berisi sedikit harus tetap terlihat disengaja.
4. Teks terbaca jelas di ponsel.
5. Yang belum nyata diberi tanda, bukan dianggap fakta.
