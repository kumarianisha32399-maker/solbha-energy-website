import { Link } from "@tanstack/react-router";
import { SafeImage } from "./SafeImage";

export function PageHero({ eyebrow, title, text, image, alt }: { eyebrow: string; title: string; text: string; image: string; alt: string }) {
  return (
    <section className="relative flex min-h-[460px] items-end overflow-hidden bg-primary pt-20">
      <SafeImage src={image} alt={alt} loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="animate-rise text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
          <Link to="/" className="hover:text-accent">Home</Link> <span className="mx-2">/</span> <span className="text-accent">{eyebrow}</span>
        </nav>
        <h1 className="animate-rise mt-4 max-w-3xl text-4xl font-extrabold text-primary-foreground md:text-6xl" style={{ animationDelay: "100ms" }}>{title}</h1>
        <p className="animate-rise mt-5 max-w-2xl text-lg text-primary-foreground/80" style={{ animationDelay: "200ms" }}>{text}</p>
      </div>
    </section>
  );
}
