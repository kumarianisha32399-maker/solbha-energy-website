import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Modal } from "@/components/site/Modal";
import { SafeImage } from "@/components/site/SafeImage";

export type Field = { key: string; label: string; type?: "text" | "textarea" | "select" | "image" | "images"; options?: string[] };
type Row = { id: string } & Record<string, unknown>;

const show = (v: unknown) => (Array.isArray(v) ? v.join(", ") : String(v ?? ""));

export function CrudTable<T extends Row>({
  title, rows, onChange, fields, columns, newRow, filterKey, filterOptions, canCreate = true,
}: {
  title: string; rows: T[]; onChange: (rows: T[]) => void; fields: Field[]; columns: string[];
  newRow: () => T; filterKey?: string; filterOptions?: string[]; canCreate?: boolean;
}) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [mode, setMode] = useState<"view" | "edit" | null>(null);
  const [cur, setCur] = useState<T | null>(null);
  const [del, setDel] = useState<T | null>(null);
  const label = (k: string) => fields.find((f) => f.key === k)?.label ?? k;

  const list = rows.filter((r) =>
    (!filter || !filterKey || r[filterKey] === filter) &&
    JSON.stringify(r).toLowerCase().includes(q.toLowerCase()),
  );
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!cur) return;
    const exists = rows.some((r) => r.id === cur.id);
    onChange(exists ? rows.map((r) => (r.id === cur.id ? cur : r)) : [cur, ...rows]);
    setMode(null);
  };
  const setVal = (k: string, v: unknown) => cur && setCur({ ...cur, [k]: v });

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-extrabold text-primary">{title}</h2>
        {canCreate && <button type="button" onClick={() => { setCur(newRow()); setMode("edit"); }} className="inline-flex items-center gap-2 self-start rounded-sm bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground"><Plus className="h-4 w-4" /> Add New</button>}
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" aria-label="Search" className="w-full rounded-sm border border-input bg-background py-2.5 pl-9 pr-3 text-sm" />
        </label>
        {filterOptions && (
          <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter" className="rounded-sm border border-input bg-background px-3 py-2.5 text-sm">
            <option value="">All</option>
            {filterOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        )}
      </div>
      <div className="mt-5 overflow-x-auto rounded-sm border bg-background">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-secondary text-xs uppercase tracking-wider text-muted-foreground">
            <tr>{columns.map((c) => <th key={c} className="px-4 py-3">{label(c)}</th>)}<th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id} className="border-t">
                {columns.map((c) => <td key={c} className="max-w-[260px] truncate px-4 py-3">{show(r[c])}</td>)}
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button type="button" title="View" aria-label="View" onClick={() => { setCur(r); setMode("view"); }} className="rounded-sm border p-2 text-primary hover:bg-secondary"><Eye className="h-4 w-4" /></button>
                    <button type="button" title="Edit" aria-label="Edit" onClick={() => { setCur(r); setMode("edit"); }} className="rounded-sm border p-2 text-accent hover:bg-secondary"><Pencil className="h-4 w-4" /></button>
                    <button type="button" title="Delete" aria-label="Delete" onClick={() => setDel(r)} className="rounded-sm border p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && <tr><td colSpan={columns.length + 1} className="px-4 py-8 text-center text-muted-foreground">No records found.</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={mode === "view" && !!cur} onClose={() => setMode(null)} title="View details">
        {cur && (
          <dl className="space-y-4">
            {fields.map((f) => (
              <div key={f.key}>
                <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{f.label}</dt>
                {f.type === "image" || f.type === "images" ? (
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {(Array.isArray(cur[f.key]) ? (cur[f.key] as string[]) : [String(cur[f.key] ?? "")]).map((u, i) => <SafeImage key={i} src={u} alt="" className="h-20 w-28 rounded-sm object-cover" />)}
                  </dd>
                ) : <dd className="mt-1 text-charcoal">{show(cur[f.key]) || "—"}</dd>}
              </div>
            ))}
          </dl>
        )}
      </Modal>

      <Modal open={mode === "edit" && !!cur} onClose={() => setMode(null)} title={cur && rows.some((r) => r.id === cur.id) ? "Edit record" : "Add new record"}>
        {cur && (
          <form onSubmit={save} className="space-y-4">
            {fields.map((f) => {
              const v = cur[f.key];
              const cls = "mt-1.5 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm";
              return (
                <label key={f.key} className="block text-sm font-semibold text-charcoal">
                  {f.label}{f.type === "images" && " (one URL per line)"}{f.type === "image" && " (image URL)"}
                  {f.type === "textarea" || f.type === "images" ? (
                    <textarea rows={f.type === "images" ? 3 : 4} className={cls} value={f.type === "images" ? (v as string[]).join("\n") : String(v ?? "")} onChange={(e) => setVal(f.key, f.type === "images" ? e.target.value.split("\n").filter(Boolean) : e.target.value)} />
                  ) : f.type === "select" ? (
                    <select className={cls} value={String(v ?? "")} onChange={(e) => setVal(f.key, e.target.value)}>
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input required={f.key === "title" || f.key === "name"} className={cls} value={String(v ?? "")} onChange={(e) => setVal(f.key, e.target.value)} />
                  )}
                </label>
              );
            })}
            <p className="text-xs text-muted-foreground">Demo: changes are saved in this browser only. Real image uploads need a backend.</p>
            <div className="flex gap-3">
              <button type="submit" className="rounded-sm bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Save</button>
              <button type="button" onClick={() => setMode(null)} className="rounded-sm border px-5 py-2.5 text-sm font-bold">Cancel</button>
            </div>
          </form>
        )}
      </Modal>

      <Modal open={!!del} onClose={() => setDel(null)} title="Confirm delete">
        <p className="text-charcoal">Are you sure you want to delete this record? This cannot be undone.</p>
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={() => { if (del) onChange(rows.filter((r) => r.id !== del.id)); setDel(null); }} className="rounded-sm bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground">Delete</button>
          <button type="button" onClick={() => setDel(null)} className="rounded-sm border px-5 py-2.5 text-sm font-bold">Cancel</button>
        </div>
      </Modal>
    </div>
  );
}
