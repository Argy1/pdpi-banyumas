import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formValues, toRow, type AnyRow, type Field, type Resource, type Values } from "@/demo/admin/resources";
import { input, panel, plainButton, primaryButton } from "@/demo/admin/ui";
import { removeRow, saveRow, useDemoState } from "@/demo/store";

function Control({ field, value, onChange }: { field: Field; value: string | boolean; onChange: (value: string | boolean) => void }) {
  const id = `isian-${field.key}`;

  if (field.type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm font-medium text-navy">
        <input type="checkbox" className="h-4 w-4 accent-teal" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
        {field.label}
      </label>
    );
  }

  const props = { id, required: field.required, value: String(value), className: input };

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-navy">
        {field.label}
        {field.required && <span className="text-destructive"> *</span>}
      </label>
      {field.type === "textarea" ? (
        <textarea {...props} rows={field.key === "body" ? 7 : 3} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === "select" ? (
        <select {...props} onChange={(e) => onChange(e.target.value)}>
          <option value="">Pilih…</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...props} type={field.type ?? "text"} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

function RowForm({ resource, row, onDone }: { resource: Resource; row: AnyRow | undefined; onDone: () => void }) {
  const [values, setValues] = useState<Values>(() => formValues(resource, row));
  const set = (key: string) => (value: string | boolean) => setValues((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    saveRow(resource.collection, toRow(resource, values, row) as never);
    onDone();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {resource.fields.map((field) => (
        <Control key={field.key} field={field} value={values[field.key]} onChange={set(field.key)} />
      ))}
      {resource.shownLabel && (
        <Control field={{ key: "shown", label: resource.shownLabel, type: "checkbox" }} value={values.shown} onChange={set("shown")} />
      )}
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className={plainButton} onClick={onDone}>
          Batal
        </button>
        <button type="submit" className={primaryButton}>
          Simpan
        </button>
      </div>
    </form>
  );
}

export function ResourcePage({ resource }: { resource: Resource }) {
  const rows = useDemoState()[resource.collection] as unknown as AnyRow[];
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  // "baru" membuka formulir tambah; selain itu berisi kunci baris yang diubah.
  const [editing, setEditing] = useState<string | null>(() => (params.has("tambah") ? "baru" : null));
  const [deleting, setDeleting] = useState<AnyRow | null>(null);

  const shown = rows.filter((row) =>
    resource.columns.map((column) => column.value(row)).join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const current = rows.find((row) => row.key === editing);
  const close = () => {
    setEditing(null);
    if (params.has("tambah")) setParams({}, { replace: true });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold text-navy">{resource.label}</h1>
        <button type="button" className={primaryButton} onClick={() => setEditing("baru")}>
          <Plus size={16} aria-hidden />
          Tambah {resource.one}
        </button>
      </div>

      <div className={`${panel} overflow-hidden`}>
        <div className="border-b border-ivory-deep p-3">
          <label className="relative block max-w-xs">
            <span className="sr-only">Cari {resource.one}</span>
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-light" aria-hidden />
            <input className={`${input} pl-9`} placeholder="Cari…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>

        {shown.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-brand">
            {rows.length === 0 ? `Belum ada ${resource.one}. Tekan "Tambah ${resource.one}" untuk mengisi.` : "Tidak ada yang cocok."}
          </p>
        ) : (
          // "relative" menahan teks tersembunyi di kepala tabel agar tidak melebarkan halaman.
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-ivory text-xs font-semibold text-slate-dark">
                <tr>
                  {resource.columns.map((column) => (
                    <th key={column.label} scope="col" className="px-4 py-3">
                      {column.label}
                    </th>
                  ))}
                  {resource.shownLabel && (
                    <th scope="col" className="px-4 py-3">
                      Tampil
                    </th>
                  )}
                  <th scope="col" className="px-4 py-3">
                    <span className="sr-only">Tindakan</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-deep">
                {shown.map((row) => (
                  <tr key={row.key} className="hover:bg-ivory">
                    {resource.columns.map((column, index) => (
                      <td key={column.label} className={`px-4 py-3 align-top ${index === 0 ? "font-semibold text-navy" : "text-slate-dark"}`}>
                        {column.value(row)}
                      </td>
                    ))}
                    {resource.shownLabel && (
                      <td className="px-4 py-3 align-top">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${row.shown ? "bg-teal-subtle text-teal" : "bg-ivory-warm text-slate-brand"}`}>
                          {row.shown ? "Ya" : "Tidak"}
                        </span>
                      </td>
                    )}
                    <td className="whitespace-nowrap px-4 py-2 text-right align-top">
                      <button
                        type="button"
                        className="rounded-lg p-2 text-slate-brand hover:bg-teal-subtle hover:text-teal"
                        aria-label={`Ubah ${resource.columns[0].value(row)}`}
                        onClick={() => setEditing(row.key)}
                      >
                        <Pencil size={16} aria-hidden />
                      </button>
                      <button
                        type="button"
                        className="rounded-lg p-2 text-slate-brand hover:bg-destructive/8 hover:text-destructive"
                        aria-label={`Hapus ${resource.columns[0].value(row)}`}
                        onClick={() => setDeleting(row)}
                      >
                        <Trash2 size={16} aria-hidden />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog open={editing !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto bg-white">
          <DialogTitle className="text-navy">
            {current ? "Ubah" : "Tambah"} {resource.one}
          </DialogTitle>
          <DialogDescription>Mode demo: perubahan hanya tersimpan di browser ini.</DialogDescription>
          {editing !== null && <RowForm key={editing} resource={resource} row={current} onDone={close} />}
        </DialogContent>
      </Dialog>

      <Dialog open={deleting !== null} onOpenChange={(open) => !open && setDeleting(null)}>
        <DialogContent className="max-w-md bg-white">
          <DialogTitle className="text-navy">Hapus {resource.one}?</DialogTitle>
          <DialogDescription>
            “{deleting && resource.columns[0].value(deleting)}” akan hilang dari demo di browser ini.
          </DialogDescription>
          <div className="flex justify-end gap-2">
            <button type="button" className={plainButton} onClick={() => setDeleting(null)}>
              Batal
            </button>
            <button
              type="button"
              className="rounded-lg bg-destructive px-4 py-2 text-sm font-semibold text-white"
              onClick={() => {
                removeRow(resource.collection, deleting!.key);
                setDeleting(null);
              }}
            >
              Hapus
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
