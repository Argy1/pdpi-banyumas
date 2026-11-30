import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { contactTopics } from "@/lib/options";
import { formatDate } from "@/lib/format";
import { labelDari } from "@/demo/admin/resources";
import { panel, plainButton, primaryButton } from "@/demo/admin/ui";
import { saveRow, useDemoState, type DemoMessage, type Row } from "@/demo/store";

export function StatusTag({ status }: { status: DemoMessage["status"] }) {
  const tone = status === "baru" ? "bg-gold-light text-navy" : status === "selesai" ? "bg-teal-subtle text-teal" : "bg-ivory-warm text-slate-brand";
  const label = { baru: "Baru", dibaca: "Dibaca", selesai: "Selesai" }[status];

  return <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{label}</span>;
}

export function MessagesPage() {
  const { messages } = useDemoState();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const opened = messages.find((item) => item.key === openKey);

  const open = (message: Row<DemoMessage>) => {
    setOpenKey(message.key);
    if (message.status === "baru") saveRow("messages", { ...message, status: "dibaca" });
  };

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold text-navy">Pesan Masuk</h1>

      <ul className={`${panel} divide-y divide-ivory-deep overflow-hidden`}>
        {messages.map((message) => (
          <li key={message.key}>
            <button type="button" onClick={() => open(message)} className="flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-ivory">
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-navy">{message.name}</span>
                <span className="mt-0.5 block text-sm text-slate-brand">{message.message}</span>
                <span className="mt-1 block text-xs text-slate-brand">
                  {labelDari(contactTopics, message.topic)} · {formatDate(message.receivedAt)}
                </span>
              </span>
              <StatusTag status={message.status} />
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={opened !== undefined} onOpenChange={(value) => !value && setOpenKey(null)}>
        <DialogContent className="max-w-lg bg-white">
          <DialogTitle className="text-navy">{opened?.name}</DialogTitle>
          <DialogDescription>
            {opened && `${opened.email} · ${labelDari(contactTopics, opened.topic)} · ${formatDate(opened.receivedAt)}`}
          </DialogDescription>
          <p className="text-sm leading-relaxed text-slate-dark">{opened?.message}</p>
          <div className="flex justify-end gap-2">
            <button type="button" className={plainButton} onClick={() => setOpenKey(null)}>
              Tutup
            </button>
            {opened && opened.status !== "selesai" && (
              <button type="button" className={primaryButton} onClick={() => saveRow("messages", { ...opened, status: "selesai" })}>
                Tandai selesai
              </button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
