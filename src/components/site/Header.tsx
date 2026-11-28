import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/founders", label: "Our Founders" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "bg-background/95 shadow-sm backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo light={!solid} />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className={`relative py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100 data-[status=active]:after:scale-x-100 ${solid ? "text-charcoal hover:text-primary" : "text-primary-foreground/90 hover:text-primary-foreground"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden rounded-sm bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition hover:brightness-110 sm:inline-flex">Get a Quote</Link>
          <button
            type="button"
            className={`grid h-10 w-10 place-items-center rounded-sm lg:hidden ${solid ? "text-primary" : "text-primary-foreground"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className={`overflow-hidden bg-background transition-[max-height] duration-300 lg:hidden ${open ? "max-h-[480px] border-t" : "max-h-0"}`}>
        <nav aria-label="Mobile" className="flex flex-col px-5 py-3">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="border-b py-3 font-semibold text-charcoal data-[status=active]:text-accent">{n.label}</Link>
          ))}
          <Link to="/contact" className="mt-4 rounded-sm bg-accent py-3 text-center font-bold text-accent-foreground">Get a Quote</Link>
        </nav>
      </div>
    </header>
  );
}
