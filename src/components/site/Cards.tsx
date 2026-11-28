import { Link } from "@tanstack/react-router";
import { ArrowUpRight, User } from "lucide-react";
import type { Founder, Project, Service } from "@/lib/data";
import { SafeImage } from "./SafeImage";

export function ServiceCard({ s, onMore }: { s: Service; onMore?: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-elegant">
      <div className="aspect-[4/3] overflow-hidden">
        <SafeImage src={s.image} alt={s.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col border-b-2 border-transparent p-6 transition group-hover:border-accent">
        <h3 className="text-lg font-bold text-primary">{s.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
        {onMore ? (
          <button type="button" onClick={onMore} className="mt-5 inline-flex items-center gap-1 self-start text-sm font-bold text-accent">Read More <ArrowUpRight className="h-4 w-4" /></button>
        ) : (
          <Link to="/services" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-accent">Read More <ArrowUpRight className="h-4 w-4" /></Link>
        )}
      </div>
    </article>
  );
}

export function ProjectCard({ p, onView }: { p: Project; onView?: () => void }) {
  const inner = (
    <>
      <SafeImage src={p.images[0]} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/40 to-transparent" />
      <span className="absolute left-4 top-4 rounded-sm bg-background/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal">Illustrative demo</span>
      <div className="absolute inset-x-0 bottom-0 p-6 text-left">
        <p className="eyebrow">{p.category}</p>
        <h3 className="mt-2 text-xl font-bold text-primary-foreground">{p.title}</h3>
        <p className="mt-1 text-sm text-primary-foreground/75">{p.description}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary-foreground">View Details <ArrowUpRight className="h-4 w-4 text-accent" /></span>
      </div>
    </>
  );
  const cls = "group relative block aspect-[4/5] w-full overflow-hidden rounded-sm bg-primary";
  return onView ? <button type="button" onClick={onView} className={cls}>{inner}</button> : <Link to="/projects" className={cls}>{inner}</Link>;
}

export function FounderCard({ f, large = false }: { f: Founder; large?: boolean }) {
  return (
    <article className="group overflow-hidden rounded-sm bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-elegant">
      <div className={`relative grid place-items-center overflow-hidden bg-linear-to-br from-primary to-charcoal ${large ? "aspect-[4/3]" : "aspect-[5/4]"}`}>
        {f.image ? (
          <SafeImage src={f.image} alt={f.name} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-28 w-28 place-items-center rounded-full border-2 border-accent/60 text-primary-foreground/70"><User className="h-12 w-12" aria-hidden /><span className="sr-only">Profile photo placeholder</span></div>
        )}
        <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
      </div>
      <div className="p-7">
        <p className="eyebrow">{f.designation || "Designation"}</p>
        <h3 className="mt-2 text-xl font-extrabold text-primary">{f.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.bio}</p>
      </div>
    </article>
  );
}
