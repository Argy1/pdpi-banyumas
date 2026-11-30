import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { ArrowLeft, Download, FileText, Music2, Pause, Play, Volume2 } from "lucide-react";

const AUDIO_SRC = "https://samplelib.com/lib/preview/mp3/sample-12s.mp3";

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

export default function MarsPage() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration || 0);
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const progress = useMemo(() => {
    if (!duration) return 0;
    return (currentTime / duration) * 100;
  }, [currentTime, duration]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const nextPercent = Number(event.target.value);
    audio.currentTime = (nextPercent / 100) * duration;
    setCurrentTime(audio.currentTime);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <audio ref={audioRef} src={AUDIO_SRC} preload="metadata" />

      <section className="relative overflow-hidden bg-dark-gradient px-5 pb-14 pt-8 sm:px-8">
        <div className="dot-grid-dark pointer-events-none absolute inset-0 opacity-35" />
        <div className="mx-auto max-w-6xl">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-white/15"
          >
            <ArrowLeft size={16} />
            Kembali ke Beranda
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={togglePlay}
              className="inline-flex items-center gap-2 rounded-2xl bg-gold-gradient px-7 py-3 text-base font-semibold text-white shadow-gold transition-opacity hover:opacity-90"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              {isPlaying ? "Jeda Mars" : "Dengarkan Mars"}
            </button>
            <a
              href={AUDIO_SRC}
              download
              className="inline-flex items-center gap-2 rounded-2xl border border-white/35 bg-white/80 px-7 py-3 text-base font-medium text-navy transition-all hover:bg-white"
            >
              <Download size={18} />
              Unduh Audio
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#5f806f] px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-[36px] border border-white/20 bg-white/8 p-8 text-center shadow-elevated sm:p-12">
          <p className="mb-9 text-xl font-semibold tracking-wide text-gold-light sm:text-3xl">Lirik Mars PDPI</p>
          <div className="space-y-2 text-[1.7rem] leading-[1.4] text-white/95 sm:text-[2rem]">
            {lyrics.map((line, idx) =>
              line ? (
                <p key={`${line}-${idx}`} className={line.includes("Perhimpunan Dokter Paru Indonesia") ? "font-display font-bold text-gold-light" : ""}>
                  {line}
                </p>
              ) : (
                <div key={`break-${idx}`} className="h-6" />
              ),
            )}
          </div>
          <p className="mt-8 text-xl italic text-white/70">(Perhimpunan ... diulangi lagi 1x)</p>
        </div>
      </section>

      <section className="bg-ivory px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/10 text-teal">
              <Volume2 size={30} />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-navy">Mars PDPI - Audio</p>
              <p className="text-slate-brand">{formatTime(duration || 118)}</p>
            </div>
          </div>

          <div className="mt-5 rounded-3xl bg-slate-100 px-4 py-5">
            <div className="flex items-center gap-4">
              <button
                onClick={togglePlay}
                className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white shadow-teal transition-transform hover:scale-105"
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} className="translate-x-[1px]" />}
              </button>
              <div className="flex-1">
                <input type="range" min={0} max={100} value={progress} onChange={seek} className="h-2 w-full cursor-pointer accent-teal" />
                <div className="mt-2 flex justify-between text-[1rem] text-slate-brand">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration || 118)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-6xl text-center">
          <h2 className="font-display text-5xl font-bold text-navy">Unduh Material</h2>
          <p className="mt-3 text-[1.8rem] text-slate-brand">Download berbagai format Mars PDPI</p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <a className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-card" href={AUDIO_SRC} download>
              <Music2 size={46} className="mx-auto text-teal" />
              <p className="mt-5 font-display text-4xl font-bold text-navy">Audio MP3</p>
              <p className="mt-2 text-[1.35rem] text-slate-brand">Format audio standar</p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 px-8 py-2 text-[1.35rem] font-semibold text-navy">
                <Download size={18} />
                Unduh
              </span>
            </a>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-soft">
              <Music2 size={46} className="mx-auto text-gold" />
              <p className="mt-5 font-display text-4xl font-bold text-navy">Partitur PDF</p>
              <p className="mt-2 text-[1.35rem] text-slate-brand">Not balok lengkap</p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 px-8 py-2 text-[1.35rem] font-semibold text-slate-light">
                <Download size={18} />
                Segera
              </span>
            </div>

            <a
              className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
              href="/assets/lirik-mars-pdpi.txt"
              download
            >
              <FileText size={46} className="mx-auto text-teal" />
              <p className="mt-5 font-display text-4xl font-bold text-navy">Lirik Teks</p>
              <p className="mt-2 text-[1.35rem] text-slate-brand">Dokumen lirik resmi</p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 px-8 py-2 text-[1.35rem] font-semibold text-navy">
                <Download size={18} />
                Unduh
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
