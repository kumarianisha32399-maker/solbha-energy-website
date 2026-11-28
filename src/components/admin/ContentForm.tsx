import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/data";
import { useStore } from "@/lib/store";

export function ContentForm({ title, keys }: { title: string; keys: { key: keyof SiteContent; label: string; long?: boolean; hint?: string }[] }) {
  const { content, set } = useStore();
  const [draft, setDraft] = useState(content);
  const [saved, setSaved] = useState(false);
  useEffect(() => setDraft(content), [content]);
  return (
    <form onSubmit={(e) => { e.preventDefault(); set("content", draft); setSaved(true); setTimeout(() => setSaved(false), 2500); }} className="max-w-2xl space-y-5">
      <h2 className="text-xl font-extrabold text-primary">{title}</h2>
      {keys.map((k) => (
        <label key={k.key} className="block text-sm font-semibold text-charcoal">
          {k.label}
          {k.long ? (
            <textarea rows={4} value={draft[k.key]} onChange={(e) => setDraft({ ...draft, [k.key]: e.target.value })} className="mt-1.5 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm" />
          ) : (
            <input value={draft[k.key]} placeholder={k.hint} onChange={(e) => setDraft({ ...draft, [k.key]: e.target.value })} className="mt-1.5 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm" />
          )}
        </label>
      ))}
      <div className="flex items-center gap-4">
        <button type="submit" className="rounded-sm bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Save Changes</button>
        {saved && <span role="status" className="text-sm font-semibold text-whatsapp">Saved (demo, this browser only)</span>}
      </div>
    </form>
  );
}
