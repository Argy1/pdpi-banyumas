# PDPI Banyumas

Website Perhimpunan Dokter Paru Indonesia (PDPI) untuk wilayah Banyumas.

> Konten situs masih memakai data PDPI Cabang Surakarta dan sedang menunggu konversi.

## Teknologi

React 18, TypeScript, Vite 5, Tailwind CSS, shadcn/ui, dan React Router. Situs ini statis: tidak ada backend, database, atau environment variable.

## Menjalankan di komputer

Gunakan npm.

```sh
npm ci
npm run dev
```

Situs terbuka di `http://localhost:8080`.

## Perintah lain

| Perintah | Kegunaan |
|---|---|
| `npm run build` | Membuat versi produksi di folder `dist` |
| `npm run preview` | Mencoba hasil build di komputer |
| `npm test` | Menjalankan test |
| `npm run lint` | Memeriksa gaya kode |

## Hosting

Unggah isi folder `dist` ke hosting statis. Atur server agar semua alamat yang bukan file diarahkan ke `index.html`, supaya membuka halaman seperti `/pengurus` secara langsung tidak menghasilkan 404.
