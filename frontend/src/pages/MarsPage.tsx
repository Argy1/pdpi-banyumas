import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Download, FileText, Music2, Pause, Play, Volume2, type LucideIcon } from "lucide-react";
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
    <div className="mx-auto max-w-5xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <audio ref={audioRef} src={src} preload="metadata" />
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/12 text-teal">
          <Volume2 size={30} aria-hidden />
        </div>
        <h2 className="font-display text-2xl font-bold text-navy">Dengarkan Mars PDPI</h2>
      </div>

      <div className="mt-5 rounded-3xl bg-slate-100 px-4 py-5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Jeda Mars" : "Putar Mars"}
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal text-white shadow-teal transition-transform hover:scale-105"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} className="translate-x-[1px]" />}
          </button>
          <div className="flex-1">
            <input type="range" min={0} max={100} value={progress} onChange={seek} aria-label="Posisi lagu" className="h-2 w-full cursor-pointer accent-teal" />
            <div className="mt-2 flex justify-between text-sm text-slate-brand">
              <span>{formatTime(currentTime)}</span>
              <span>{duration ? formatTime(duration) : "--:--"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarsPage() {
  const mars = useSettings().data?.mars;

  const materials: Array<{ title: string; desc: string; icon: LucideIcon; href: string }> = [
    ...(mars?.audioUrl ? [{ title: "Audio", desc: "Rekaman Mars PDPI", icon: Music2, href: mars.audioUrl }] : []),
    ...(mars?.scoreUrl ? [{ title: "Partitur PDF", desc: "Not lagu lengkap", icon: Music2, href: mars.scoreUrl }] : []),
    { title: "Lirik Teks", desc: "Berkas lirik", icon: FileText, href: "/assets/lirik-mars-pdpi.txt" },
  ];

  return (
    <PageShell title="Mars PDPI" description="Lirik dan lagu Mars PDPI.">
      <PageHero
        config={{
          label: "Mars PDPI",
          title: "Mars PDPI",
          description: "Lagu kebanggaan Perhimpunan Dokter Paru Indonesia.",
          breadcrumbs: [{ label: "Beranda", href: "/" }, { label: "Organisasi" }, { label: "Mars PDPI" }],
        }}
      />

      <section className="bg-dark-gradient px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-4xl rounded-[36px] border border-white/16 bg-white/8 p-8 text-center shadow-elevated sm:p-12">
          <h2 className="mb-8 text-xl font-semibold tracking-wide text-gold-light sm:text-3xl">Lirik Mars PDPI</h2>
          <div className="space-y-2 text-lg leading-relaxed text-white/94 sm:text-2xl">
            {lyrics.map((line, idx) =>
              line ? (
                <p key={`${line}-${idx}`} className={line === "Perhimpunan Dokter Paru Indonesia" ? "font-display font-bold text-gold-light" : ""}>
                  {line}
                </p>
              ) : (
                <div key={`break-${idx}`} className="h-5" />
              ),
            )}
          </div>
          <p className="mt-8 text-base italic text-white/72">(Perhimpunan ... diulangi lagi 1x)</p>
        </div>
      </section>

      <SectionShell tone="ivory">
        {mars?.audioUrl ? <AudioPlayer src={mars.audioUrl} /> : null}

        <div className="mx-auto mt-12 max-w-5xl text-center first:mt-0">
          <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Unduh Materi</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {materials.map(({ title, desc, icon: Icon, href }) => (
              <a
                key={title}
                href={href}
                download
                className="w-full rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-card md:w-[30%]"
              >
                <Icon size={40} className="mx-auto text-teal" aria-hidden />
                <p className="mt-4 font-display text-2xl font-bold text-navy">{title}</p>
                <p className="mt-2 text-sm text-slate-brand">{desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-2 text-sm font-semibold text-navy">
                  <Download size={16} aria-hidden />
                  Unduh
                </span>
              </a>
            ))}
          </div>
        </div>
      </SectionShell>
    </PageShell>
  );
}
