// Gambar motif bergaya batik Banyumasan, tafsiran sendiri (bukan salinan batik asli).
import { useEffect, useId, useState } from "react";

// Rimpang tumbuh sekali saja, bukan tiap kali pindah halaman.
let sudahTumbuh = false;

/** Rimpang jahe bercabang dengan isen titik, sekaligus mengingatkan pada percabangan bronkus. */
export function Rimpang({ className = "" }: { className?: string }) {
  const cecek = `cecek-${useId().replace(/:/g, "")}`;
  const [tumbuh] = useState(() => !sudahTumbuh);

  useEffect(() => {
    sudahTumbuh = true;
  }, []);

  return (
    <svg className={className} viewBox="0 0 352 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={cecek} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill="#f4b60d" opacity=".45" />
          <circle cx="12" cy="12" r="1.4" fill="#fff" opacity=".22" />
        </pattern>
      </defs>
      <rect y="40" width="352" height="380" fill={`url(#${cecek})`} />
      <g fill="none" stroke="#15162a" strokeLinecap="round" strokeLinejoin="round">
        <path d="M176 440 C172 372 188 330 176 270 C168 232 172 205 176 180" strokeWidth="38" />
        <path d="M176 318 C140 300 112 282 96 246 C84 218 62 212 36 214" strokeWidth="29" />
        <path d="M178 268 C214 248 238 232 250 196 C262 166 292 156 322 160" strokeWidth="29" />
        <path d="M104 262 C74 292 56 318 22 326 M244 214 C280 244 298 270 340 272" strokeWidth="20" />
        <path d="M176 196 C148 172 140 148 142 116 M176 200 C206 176 220 152 218 120" strokeWidth="20" />
      </g>
      <g className={tumbuh ? "rimpang" : undefined} fill="none" stroke="#f4b60d" strokeLinecap="round" strokeLinejoin="round">
        <path d="M176 440 C172 372 188 330 176 270 C168 232 172 205 176 180" strokeWidth="24" />
        <path d="M176 318 C140 300 112 282 96 246 C84 218 62 212 36 214" strokeWidth="17" />
        <path d="M178 268 C214 248 238 232 250 196 C262 166 292 156 322 160" strokeWidth="17" />
        <path d="M104 262 C74 292 56 318 22 326 M244 214 C280 244 298 270 340 272" strokeWidth="10" />
        <path d="M176 196 C148 172 140 148 142 116 M176 200 C206 176 220 152 218 120" strokeWidth="10" />
      </g>
      <g fill="none" stroke="#6a2415" strokeLinecap="round">
        <path d="M176 420 C172 372 188 330 176 270 C168 232 172 205 176 186" strokeWidth="6" strokeDasharray="0 16" />
        <path d="M170 314 C138 298 112 280 96 246 C84 218 62 212 40 214" strokeWidth="5" strokeDasharray="0 13" />
        <path d="M184 264 C214 246 238 230 250 196 C262 166 292 156 318 160" strokeWidth="5" strokeDasharray="0 13" />
      </g>
      <g fill="#fbfbf9" stroke="#15162a" strokeWidth="4">
        <ellipse cx="36" cy="214" rx="14" ry="11" />
        <ellipse cx="322" cy="160" rx="14" ry="11" />
        <ellipse cx="22" cy="326" rx="10" ry="8" />
        <ellipse cx="338" cy="272" rx="10" ry="8" />
        <ellipse cx="142" cy="114" rx="9" ry="13" />
        <ellipse cx="218" cy="118" rx="9" ry="13" />
      </g>
      <g fill="#1f3d78" stroke="#f4b60d" strokeWidth="3">
        <path d="M62 392c34-34 64-30 82-8-30 22-60 24-82 8z" />
        <path d="M290 372c-34-34-64-30-82-8 30 22 60 24 82 8z" />
        <path d="M52 154c26 2 46 18 48 42-28 0-46-16-48-42z" />
        <path d="M300 96c-26 2-46 18-48 42 28 0 46-16 48-42z" />
      </g>
    </svg>
  );
}

const latar = ["#451509", "#1f3d78", "#15162a"];
const daun = ["#1f3d78", "#6a2415", "#6a2415"];

/** Bidang daun talas dan garis aliran, pengganti foto yang belum ada. */
export function BidangMotif({ className = "", urutan = 0 }: { className?: string; urutan?: number }) {
  const pilihan = Math.abs(urutan) % latar.length;

  return (
    <svg className={className} viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="600" height="300" fill={latar[pilihan]} />
      <g fill="none" stroke="#f4b60d" strokeWidth="3" opacity=".85">
        <path d="M-20 300C80 190 150 250 230 150S400 90 460 30 580 40 640-20" />
        <path d="M-20 340C90 230 170 290 260 190S430 130 490 70 590 80 660 20" />
      </g>
      <g fill={daun[pilihan]} stroke="#fbfbf9" strokeWidth="3">
        <path d="M90 150c50-80 130-70 160-20-60 46-120 50-160 20z" />
        <path d="M360 220c50-80 130-70 160-20-60 46-120 50-160 20z" />
      </g>
    </svg>
  );
}

/** Foto bila ada; bila belum, bidang motif. */
export function Sampul({ src, alt = "", className = "", urutan = 0 }: { src: string | null; alt?: string; className?: string; urutan?: number }) {
  return src ? (
    <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
  ) : (
    <BidangMotif urutan={urutan} className={className} />
  );
}

/** Foto orang bila ada; bila belum, huruf pertama namanya (gelar di depan dilewati). */
export function Potret({ nama, src, className = "" }: { nama: string; src: string | null; className?: string }) {
  if (src) return <img src={src} alt={`Foto ${nama}`} loading="lazy" className={`shrink-0 rounded-full object-cover ${className}`} />;

  const huruf = nama.replace(/^((dr|drg|prof)\.?\s+)+/i, "").charAt(0).toUpperCase();

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-soga font-judul text-xl font-extrabold text-white ${className}`}>
      {huruf}
    </span>
  );
}
