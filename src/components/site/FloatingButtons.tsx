import { Instagram, MessageCircle, Phone } from "lucide-react";
import { useStore } from "@/lib/store";

export function FloatingButtons() {
  const { content } = useStore();
  const wa = content.whatsapp.replace(/\D/g, "");
  const items = [
    { label: "Instagram", icon: Instagram, href: content.instagram, cls: "bg-instagram" },
    { label: "WhatsApp", icon: MessageCircle, href: wa ? `https://wa.me/${wa}` : "", cls: "bg-whatsapp" },
    { label: "Call", icon: Phone, href: content.phone ? `tel:${content.phone}` : "", cls: "bg-accent" },
  ];
  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      {items.map(({ label, icon: Icon, href, cls }) => (
        <a
          key={label}
          href={href || undefined}
          target={href && !href.startsWith("tel:") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={href ? label : `${label} (not configured yet)`}
          onClick={(e) => { if (!href) { e.preventDefault(); alert(`${label} link is not configured yet. Add it in Admin → Social Links.`); } }}
          className={`group relative grid h-12 w-12 cursor-pointer place-items-center rounded-full text-primary-foreground shadow-elegant transition hover:-translate-y-0.5 hover:scale-105 ${cls}`}
        >
          <Icon className="h-5 w-5" />
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-sm bg-charcoal px-2.5 py-1 text-xs font-semibold text-primary-foreground opacity-0 transition group-hover:opacity-100 md:block">{label}</span>
        </a>
      ))}
    </div>
  );
}
