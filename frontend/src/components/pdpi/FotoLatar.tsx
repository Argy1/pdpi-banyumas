// Foto latar kepala halaman: foto unggahan admin, atau foto bawaan Gunung Slamet.
import { useEffect, useState } from "react";
import fotoLebar from "@/assets/banyumas-lebar.webp";
import fotoTegak from "@/assets/banyumas-tegak.webp";
import { useSettings } from "@/hooks/use-api";

// Foto hanya mengendap sekali, bukan tiap kali pindah halaman.
let sudahEndap = false;

export function FotoLatar({ className = "" }: { className?: string }) {
  const query = useSettings();
  const unggahan = query.data?.hero?.imageUrl;
  const [endap] = useState(() => !sudahEndap);

  useEffect(() => {
    if (!query.isPending) sudahEndap = true;
  }, [query.isPending]);

  // Menunggu pengaturan supaya foto bawaan tidak sempat tampil sebelum foto unggahan.
  if (query.isPending) return null;

  const kelas = `absolute inset-0 -z-20 h-full w-full object-cover ${endap ? "foto-endap" : ""} ${className}`;

  return unggahan ? (
    <img src={unggahan} alt="" className={kelas} />
  ) : (
    <picture>
      <source media="(max-width: 767px)" srcSet={fotoTegak} />
      <img src={fotoLebar} alt="" className={kelas} />
    </picture>
  );
}

/** Nama pemotret wajib tampil selama fotonya dipakai (syarat lisensi). */
export function KreditFoto() {
  const query = useSettings();
  const hero = query.data?.hero;

  if (query.isPending) return null;
  if (hero?.imageUrl) return hero.credit ? <p>Foto: {hero.credit}</p> : null;

  const tautan = "underline underline-offset-4 hover:text-white";

  return (
    <p>
      Foto:{" "}
      <a href="https://commons.wikimedia.org/wiki/File:Gunung_Slamet_dari_Stasiun_Purwokerto.jpg" target="_blank" rel="noopener noreferrer" className={tautan}>
        Gunung Slamet dari Stasiun Purwokerto
      </a>{" "}
      oleh Tyo Satriany (dipotong),{" "}
      <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.id" target="_blank" rel="noopener noreferrer" className={tautan}>
        CC BY-SA 4.0
      </a>
    </p>
  );
}
