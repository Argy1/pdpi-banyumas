---
version: 1
slug: "frontend"
primary_target: "frontend"
related_targets: []
---

# Web publik PDPI Cabang Banyumas

Surface: seluruh halaman publik di `frontend/`. Visitor mode: persuade (beranda), pola yang sama dipakai halaman baca dan daftar.
Audience: dokter dan anggota cabang, sering lewat ponsel, mencari agenda, dokumen, pengurus, berita.
Job: temukan dan daftar acara terdekat; unduh dokumen; hubungi sekretariat.
Content: semua dari panel admin; bagian tanpa data disembunyikan. Foto asli menyusul.
Constraints: hanya logo PDPI wajib dipertahankan; harus jelas berbeda dari klikpdpi.com; CSP hanya huruf Google Fonts.
Approved comp: `.impeccable/mocks/decision/a-jahe-srimpang.html` (disetujui pengguna: "Kerjakan A"). Build path: code-led.

## Direction contract

THESIS: Web ini adalah sehelai kain batik Banyumas: kepala kain sebagai navigasi, badan kain sebagai agenda yang bisa langsung didaftari. Menolak susunan hero foto, kartu geser, dan deretan kartu ikon.

OWN-WORLD: Soga 11 67% 25% (kepala kain), wedelan 220 59% 30% (bidang kedua), wulung 237 33% 12% (teks dan blok acara), kunyit 44 91% 50% (aksi), mori hampir putih. Bricolage Grotesque tebal untuk judul, Atkinson Hyperlegible untuk isi. Motif rimpang jahe srimpang dengan isen titik, tepi tumpal sebagai pembatas.

STORY: Anggota melihat acara terdekat, mendaftar, lalu menemukan dokumen, pengurus, dan kabar tanpa berpindah banyak langkah.

FIRST VIEWPORT: Panel soga selebar 19rem di kiri berisi logo, menu besar, motif rimpang di bawah; tepi tumpal; di kanan judul "Agenda dokter paru Banyumas" dan blok acara terdekat (tanggal raksasa di wedelan, rincian di wulung, tombol kunyit "Daftar Sekarang"), disusul tabel agenda. Ponsel: pita motif di atas, menu di bilah bawah.

FORM: Batik Banyumasan (kepala, tumpal, badan), posisi 3 daftar kandidat. seed:51ae9fc417a08a03. Signature: rimpang tumbuh sekali saat halaman dibuka; keadaan kosong digambar sebagai kain mori bergaris motif.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
