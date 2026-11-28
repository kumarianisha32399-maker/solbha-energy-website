import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { useStore } from "@/lib/store";
import { Logo } from "./Logo";
import { NAV } from "./Header";

export function Footer() {
  const { services, content } = useStore();
  const socials = [
    ["Instagram", content.instagram], ["Facebook", content.facebook], ["LinkedIn", content.linkedin],
  ].filter(([, u]) => u);
  return (
    <footer className="bg-primary text-primary-foreground/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">SOLBHA ENERGY LLP is engaged in all construction activities across Mumbai and Pune, Maharashtra, India.</p>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-4 text-sm">
              {socials.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer" className="hover:text-accent">{n}</a>)}
            </div>
          )}
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary-foreground">Quick Links</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-accent">{n.label}</Link></li>)}
            <li><Link to="/admin/login" className="hover:text-accent">Admin Login</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary-foreground">Services</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => <li key={s.id}><Link to="/services" className="hover:text-accent">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary-foreground">Locations</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" /> Mumbai, Maharashtra, India</li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" /> Pune, Maharashtra, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} SOLBHA ENERGY LLP. All rights reserved.</p>
          <p>Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}
