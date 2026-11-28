import { Link } from "@tanstack/react-router";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="SOLBHA ENERGY LLP home">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-accent font-display text-lg font-extrabold text-accent-foreground">S</span>
      <span className="leading-tight">
        <span className={`block font-display text-base font-extrabold tracking-wide ${light ? "text-primary-foreground" : "text-primary"}`}>SOLBHA ENERGY</span>
        <span className={`block text-[10px] font-semibold tracking-[0.3em] ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>LLP · CONSTRUCTION</span>
      </span>
    </Link>
  );
}
