---
version: 1
slug: "frontend"
primary_target: "frontend"
related_targets: []
---

# Web publik PDPI Cabang Banyumas

Surface: seluruh halaman publik di `frontend/`. Visitor mode: persuade (beranda), pola yang sama dipakai halaman baca dan daftar.
Audience: dokter dan anggota cabang, sering lewat ponsel, mencari agenda, dokumen, pengurus, berita.
Job: temukan dan daftar acara terdekat; cari anggota di Direktori PDPI; unduh dokumen; hubungi sekretariat.
Content: semua dari panel admin; bagian tanpa data disembunyikan. Foto beranda bawaan bisa diganti admin.
Constraints: logo PDPI dipertahankan; harus jelas berbeda dari klikpdpi.com; CSP hanya huruf Google Fonts.
Decision (2026-12-08): klien meminta landing page berfoto Banyumas seperti gambar referensi; motif batik jahe dibuang. Mockup disetujui, foto D dipilih. Build path: code-led.

## Direction contract

THESIS: Web cabang yang dibuka lewat pemandangan daerahnya sendiri: Gunung Slamet dari Stasiun Purwokerto, lalu isi yang lugas. Menolak panel samping, motif hias, dan kartu geser.

OWN-WORLD: Malam 219 47% 11% (teks, footer, bidang gelap), slamet 214 46% 27% (biru gunung), kabut 213 32% 95%, putih, senja 23 84% 59% hanya untuk aksi, dengan teks malam. Schibsted Grotesk untuk semua. Tombol pil, garis tipis, foto penuh.

STORY: Anggota mengenali daerahnya, melihat acara terdekat, mendaftar, mencari anggota, lalu mengambil dokumen.

FIRST VIEWPORT: Foto selebar layar; menu transparan (merek kiri, tautan dan tombol senja "Direktori Anggota" kanan); judul besar kiri, kalimat pendukung, tombol senja "Lihat Agenda" dan bergaris "Cari Dokter Paru"; kartu putih acara terdekat menumpang di tepi bawah foto. Ponsel: tombol menu di kanan atas, tombol ditumpuk.

FORM: Landing page berfoto sesuai referensi klien. seed: none (pinned): "client meminta webnya dibuat begini jadi landing page dibelakangnya gambar banyumas tapi sisanya disesuaikan dengan web ini". Signature: foto mengendap sekali saat dibuka; menu menjadi bidang malam saat digulir.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
