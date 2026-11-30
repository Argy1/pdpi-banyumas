import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { ambil, tabs, terapkan } from "@/demo/admin/settings-form";
import { input, panel, primaryButton } from "@/demo/admin/ui";
import { getState, saveSettings } from "@/demo/store";

export function SettingsPage() {
  const [params, setParams] = useSearchParams();
  const active = tabs.find((tab) => tab.id === params.get("tab")) ?? tabs[0];
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(tabs.flatMap((tab) => tab.fields.map((field) => [field.path, ambil(getState().settings, field.path)]))),
  );
  const [saved, setSaved] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    saveSettings(terapkan(getState().settings, values));
    setSaved(true);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <h1 className="font-display text-3xl font-bold text-navy">Pengaturan Cabang</h1>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={tab.id === active.id}
            onClick={() => setParams({ tab: tab.id }, { replace: true })}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab.id === active.id ? "bg-navy text-white" : "border border-ivory-deep bg-white text-slate-dark hover:text-teal"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={`${panel} space-y-4 p-5`}>
        {active.fields.map((field) => {
          const props = {
            id: field.path,
            className: input,
            value: values[field.path],
            onChange: (event: { target: { value: string } }) => {
              setSaved(false);
              setValues((current) => ({ ...current, [field.path]: event.target.value }));
            },
          };
          return (
            <div key={field.path}>
              <label htmlFor={field.path} className="mb-1 block text-sm font-medium text-navy">
                {field.label}
              </label>
              {field.area ? <textarea {...props} rows={field.path === "mission" ? 7 : 3} /> : <input {...props} type={field.type ?? "text"} />}
            </div>
          );
        })}
        <p className="text-xs text-slate-brand">Unggah foto, logo, dan Mars tersedia di panel admin asli.</p>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" className={primaryButton}>
          Simpan
        </button>
        {saved && (
          <p role="status" className="flex items-center gap-1.5 text-sm font-semibold text-teal">
            <CheckCircle2 size={16} aria-hidden />
            Tersimpan di browser ini
          </p>
        )}
      </div>
    </form>
  );
}
