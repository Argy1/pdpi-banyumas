import { Link } from "react-router-dom";
import { CalendarDays, ChevronRight, FileUp, PenSquare, Plus, Settings as SettingsIcon } from "lucide-react";
import { formatDate } from "@/lib/format";
import { StatusTag } from "@/demo/admin/MessagesPage";
import { resources } from "@/demo/admin/resources";
import { panel } from "@/demo/admin/ui";
import { useDemoState, type DemoState } from "@/demo/store";

function salam(jam: number) {
  if (jam < 11) return "Selamat pagi";
  if (jam < 15) return "Selamat siang";
  if (jam < 18) return "Selamat sore";
  return "Selamat malam";
}

/** Isian yang dibutuhkan web publik, sama dengan dasbor panel asli. */
function kesiapan({ settings: s, members, news, galleries }: DemoState) {
  const atur = (tab: string) => `/admin/pengaturan?tab=${tab}`;
  const item = (label: string, done: boolean, url: string) => ({ label, done, url });

  return [
    item("Susunan pengurus aktif", members.length > 0, "/admin/pengurus"),
    item("Alamat sekretariat", !!s.address, atur("kontak")),
    item("Email sekretariat", !!s.email, atur("kontak")),
    item("Telepon atau WhatsApp", !!(s.phone || s.whatsapp), atur("kontak")),
    item("Jam layanan", !!s.serviceHours, atur("kontak")),
    item("Tautan Google Maps", !!s.mapsUrl, atur("tautan")),
    item("Wilayah cakupan", !!s.coverageArea, atur("identitas")),
    item("Tahun cabang berdiri", !!s.foundedYear, atur("identitas")),
    item("Tautan keanggotaan", !!s.membershipUrl, atur("tautan")),
    item("Sambutan ketua", !!s.chairman.greeting, atur("ketua")),
    item("Sejarah cabang", !!s.history, atur("profil")),
    item("Berita pertama terbit", news.some((row) => row.shown), "/admin/berita"),
    item("Foto galeri", galleries.some((row) => row.shown), "/admin/galeri"),
  ];
}

export function DashboardPage() {
  const state = useDemoState();
  const now = new Date();
  const checklist = kesiapan(state);
  const missing = checklist.filter((item) => !item.done);
  const percent = Math.floor(((checklist.length - missing.length) / checklist.length) * 100);
  const unread = state.messages.filter((item) => item.status === "baru").length;
  const upcoming = state.events.filter((item) => !item.hasEnded).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const divisions = [...state.members.reduce((map, member) => map.set(member.division, (map.get(member.division) ?? 0) + 1), new Map<string, number>())];
  const largest = Math.max(1, ...divisions.map(([, count]) => count));

  const figures = [
    { label: "Pesan belum dibaca", value: unread, url: "/admin/pesan" },
    { label: "Berita terbit", value: state.news.filter((item) => item.shown).length, url: "/admin/berita" },
    { label: "Event mendatang", value: upcoming.filter((item) => item.shown).length, url: "/admin/event" },
    { label: "Pengurus aktif", value: new Set(state.members.map((item) => item.name)).size, url: "/admin/pengurus" },
  ];
  const actions = [
    { label: "Tulis berita", icon: PenSquare, url: "/admin/berita?tambah" },
    { label: "Tambah event", icon: CalendarDays, url: "/admin/event?tambah" },
    { label: "Unggah dokumen", icon: FileUp, url: "/admin/dokumen?tambah" },
    { label: "Pengaturan cabang", icon: SettingsIcon, url: "/admin/pengaturan" },
  ];
  const more = "text-xs font-semibold text-teal hover:underline";

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white shadow-soft">
        <div className="flex items-center justify-between gap-6 px-5 pb-5 pt-6 sm:px-8">
          <div>
            <h1 className="font-display text-2xl font-bold sm:text-4xl">{salam(now.getHours())}, Admin</h1>
            <p className="mt-2 text-sm text-white/82">
              {unread ? `Ada ${unread} pesan belum dibaca.` : `Tidak ada pekerjaan mendesak. ${missing.length} isian web masih perlu dilengkapi.`}
            </p>
            <p className="mt-1 text-xs text-white/66">
              {now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · {state.settings.name}
            </p>
          </div>
          <img src="/logo-pdpi.webp" alt="" className="hidden h-24 w-24 shrink-0 rounded-full bg-white p-1 sm:block" />
        </div>

        <nav aria-label="Tindakan cepat" className="grid grid-cols-2 gap-2 px-5 pb-6 sm:flex sm:flex-wrap sm:px-8">
          {actions.map((action, index) => (
            <Link
              key={action.label}
              to={action.url}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                index === 0 ? "border-gold-light bg-gold-light text-navy hover:brightness-105" : "border-white/22 bg-white/8 text-white hover:bg-white/16"
              }`}
            >
              <action.icon size={17} aria-hidden />
              {action.label}
            </Link>
          ))}
        </nav>

        <div className="grid grid-cols-2 gap-px border-t border-white/12 bg-white/12 lg:grid-cols-4">
          {figures.map((figure) => (
            <Link key={figure.label} to={figure.url} className="flex items-baseline gap-3 bg-navy px-5 py-4 hover:bg-navy-light sm:px-8">
              <span className="text-2xl font-bold tabular-nums">{figure.value}</span>
              <span className="text-xs text-white/72">{figure.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-3">
        <section className={`${panel} p-5 xl:col-span-2`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-bold text-navy">Kesiapan web publik</h2>
              <p className="text-xs text-slate-brand">
                {checklist.length - missing.length} dari {checklist.length} isian sudah lengkap
              </p>
            </div>
            <strong className="text-3xl font-bold text-teal tabular-nums">{percent}%</strong>
          </div>
          <div role="progressbar" aria-label="Kesiapan web publik" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="mt-3 h-2.5 overflow-hidden rounded-full bg-ivory-warm">
            <div className="h-full rounded-full bg-teal" style={{ width: `${percent}%` }} />
          </div>
          <ul className="mt-3 grid gap-x-4 sm:grid-cols-2">
            {missing.map((item) => (
              <li key={item.label}>
                <Link to={item.url} className="flex items-center gap-2.5 rounded-lg py-2 text-sm text-navy hover:bg-teal-subtle">
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-gold" aria-hidden />
                  {item.label}
                  <ChevronRight size={15} className="ml-auto text-slate-light" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${panel} p-5`}>
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-navy">Pesan terbaru</h2>
            <Link to="/admin/pesan" className={more}>
              Semua pesan
            </Link>
          </div>
          <ul className="mt-2 divide-y divide-ivory-deep">
            {state.messages.slice(0, 5).map((message) => (
              <li key={message.key} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy">{message.name}</p>
                  <p className="line-clamp-2 text-xs text-slate-brand">{message.message}</p>
                </div>
                <StatusTag status={message.status} />
              </li>
            ))}
          </ul>
        </section>

        <section className={`${panel} p-5 xl:col-span-2`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-bold text-navy">Pengurus per bidang</h2>
              <p className="text-xs text-slate-brand">{state.period ? `Masa bakti ${state.period.label}, jumlah jabatan` : "Belum ada masa bakti aktif"}</p>
            </div>
            <Link to="/admin/pengurus" className={more}>
              Kelola pengurus
            </Link>
          </div>
          <table className="mt-3 w-full text-sm">
            <thead className="sr-only">
              <tr>
                <th scope="col">Bidang</th>
                <th scope="col">Jumlah jabatan</th>
              </tr>
            </thead>
            <tbody>
              {divisions.map(([division, count]) => (
                <tr key={division} title={`${division}: ${count} jabatan`} className="block sm:table-row">
                  <th scope="row" className="block pt-2 text-left font-medium text-navy sm:table-cell sm:w-2/5 sm:py-2 sm:pr-4">
                    {division}
                  </th>
                  <td className="flex items-center gap-3 py-1 sm:table-cell sm:py-2">
                    <div className="flex flex-1 items-center gap-3">
                      <div className="h-3 flex-1">
                        <div className="h-full rounded-r bg-teal" style={{ width: `${(count / largest) * 100}%` }} />
                      </div>
                      <span className="w-6 text-right font-bold tabular-nums text-navy">{count}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={`${panel} p-5`}>
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-navy">Event mendatang</h2>
            <Link to="/admin/event" className={more}>
              Semua event
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="mt-3 text-sm text-slate-brand">Belum ada event mendatang.</p>
          ) : (
            <ul className="mt-2 divide-y divide-ivory-deep">
              {upcoming.slice(0, 4).map((event) => (
                <li key={event.key} className="py-3">
                  <p className="text-sm font-semibold text-navy">{event.title}</p>
                  <p className="text-xs text-slate-brand">{[formatDate(event.startsAt), event.city].filter(Boolean).join(" · ")}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={`${panel} p-5 xl:col-span-3`}>
          <h2 className="font-bold text-navy">Isi web</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {resources
              .filter((resource) => ["berita", "event", "dokumen", "galeri", "anggota-muda", "program"].includes(resource.slug))
              .map((resource) => {
                const rows = state[resource.collection] as { shown: boolean }[];
                const shown = rows.filter((row) => row.shown).length;
                return (
                  <li key={resource.slug} className="flex items-center gap-2 rounded-xl border border-ivory-deep p-3 hover:border-teal hover:bg-teal-subtle">
                    <Link to={`/admin/${resource.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy text-gold-light">
                        <resource.icon size={18} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-navy">{resource.label}</span>
                        <span className="block text-xs text-slate-brand">
                          {shown} tampil{rows.length - shown ? ` · ${rows.length - shown} disembunyikan` : ""}
                        </span>
                      </span>
                    </Link>
                    <Link to={`/admin/${resource.slug}?tambah`} aria-label={`Tambah ${resource.one}`} className="rounded-lg p-2 text-slate-brand hover:bg-teal hover:text-white">
                      <Plus size={17} aria-hidden />
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      </div>
    </div>
  );
}
