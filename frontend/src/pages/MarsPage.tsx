import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Download, FileText, Music2, Pause, Play, type LucideIcon } from "lucide-react";
import { PageShell } from "@/components/pdpi/PageShell";
import { PageHero } from "@/components/pdpi/PageHero";
import { SectionShell } from "@/components/pdpi/SectionShell";
import { useSettings } from "@/hooks/use-api";

const lyrics = [
  "Bersatu padu, berkarya nyata",
  "Kami warga PDPI",
  "Tingkatkan ilmu terus mengabdi",
  "Untuk sesama manusia",
  "",
  "Dengan berazaskan Pancasila",
  "Kami warga PDPI",
  "Melangkah maju mengemban cita",
  "Untuk sesama bangsa dan negara",
  "",
  "Perhimpunan Dokter Paru Indonesia",
  "Bakti untuk sesama",
  "Menyongsong masa depan nan jaya",
  "Dharma bakti negara",
  "",
  "Perhimpunan Dokter Paru Indonesia",
  "Bakti untuk sesama",
  "Menyongsong masa depan nan jaya",
  "Dharma bakti negara",
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

function AudioPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration || 0);
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [src]);

  const progress = duration ? (currentTime / duration) * 100 : 0;

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.pause();
    // Peramban boleh menolak memutar; tombol tetap pada keadaan semula.
    else void audio.play()?.catch(() => setIsPlaying(false));
  };

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = (Number(event.target.value) / 100) * duration;
    setCurrentTime(audio.currentTime);
  };

  return (
    <div className="rounded-3xl bg-kabut p-6 sm:p-8">
      <audio ref={audioRef} src={src} preload="metadata" />
      <h2 className="text-2xl">Dengarkan Mars PDPI</h2>
      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Jeda Mars" : "Putar Mars"}
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-senja text-malam hover:bg-senja-muda"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} className="translate-x-[1px]" />}
        </button>
        <div className="flex-1">
          <input type="range" min={0} max={100} value={progress} onChange={seek} aria-label="Posisi lagu" className="h-2 w-full cursor-pointer accent-slamet" />
          <div className="mt-2 flex justify-between text-sm tabular-nums text-redup">
            <span>{formatTime(currentTime)}</span>
            <span>{duration ? formatTime(duration) : "--:--"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Rekaman bawaan web; dipakai selama admin belum mengunggah rekaman sendiri. */
const MARS_BAWAAN = "/assets/mars-pdpi.mp3";

export default function MarsPage() {
  const mars = useSettings().data?.mars;
  const audioUrl = mars?.audioUrl ?? MARS_BAWAAN;
  const bawaan = !mars?.audioUrl;

  const materials: Array<{ title: string; desc: string; icon: LucideIcon; href: string }> = [
    { title: "Audio", desc: "Rekaman Mars PDPI", icon: Music2, href: audioUrl },
    ...(mars?.scoreUrl ? [{ title: "Partitur PDF", desc: "Not lagu lengkap", icon: Music2, href: mars.scoreUrl }] : []),
    { title: "Lirik Teks", desc: "Berkas lirik", icon: FileText, href: "/assets/lirik-mars-pdpi.txt" },
  ];

  return (
    <PageShell title="Mars PDPI" description="Lirik dan lagu Mars PDPI.">
      <PageHero
        config={{
          title: "Mars PDPI",
          description: "Lagu kebanggaan Perhimpunan Dokter Paru Indonesia.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Profil", href: "/tentang" }, { label: "Mars PDPI" }],
        }}
      />

      <SectionShell tone="slamet">
        <h2 className="text-2xl text-senja-muda">Lirik Mars PDPI</h2>
        <div className="mt-5 font-judul text-xl font-bold leading-relaxed sm:text-2xl">
          {lyrics.map((line, idx) =>
            line ? (
              <p key={`${line}-${idx}`} className={line === "Perhimpunan Dokter Paru Indonesia" ? "text-senja-muda" : ""}>
                {line}
              </p>
            ) : (
              <div key={`break-${idx}`} className="h-5" />
            ),
          )}
        </div>
        <p className="mt-6 text-langit">(Perhimpunan ... diulangi lagi 1x)</p>
      </SectionShell>

      <SectionShell>
        <AudioPlayer src={audioUrl} />
        {bawaan ? <p className="mt-3 text-sm text-redup">Aransemen: Tenno Ukaga dan Erwin Hadinata.</p> : null}

        <h2 className="mt-9 text-[2rem] first:mt-0">Unduh materi</h2>
        <ul className="mt-3 border-t border-garis">
          {materials.map(({ title, desc, icon: Icon, href }) => (
            <li key={title} className="border-b border-garis">
              <a href={href} download className="group flex items-center gap-4 py-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-kabut text-slamet">
                  <Icon size={20} aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block font-bold group-hover:text-slamet group-hover:underline">{title}</span>
                  <span className="block text-sm text-redup">{desc}</span>
                </span>
                <Download size={20} className="text-slamet" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </SectionShell>
    </PageShell>
  );
}
