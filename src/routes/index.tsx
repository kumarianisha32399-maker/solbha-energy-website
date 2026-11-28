import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ClipboardCheck, HardHat, Ruler, Users } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { useStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { SafeImage } from "@/components/site/SafeImage";
import { Reveal } from "@/components/site/Reveal";
import { Container, SectionHeading } from "@/components/site/Section";
import { FounderCard, ProjectCard, ServiceCard } from "@/components/site/Cards";
import { CTASection } from "@/components/site/CTASection";
import { LocationCards } from "@/components/site/LocationCards";

export const Route = createFileRoute("/")({
  head: () => seo("SOLBHA ENERGY LLP | Construction Company in Mumbai & Pune", "SOLBHA ENERGY LLP brings professional, quality-focused construction and infrastructure execution to Mumbai and Pune, Maharashtra."),
  component: Home,
});

const WHY = [
  { icon: CheckCircle2, t: "Commitment to Quality", d: "Quality-oriented practices guide every stage of construction work." },
  { icon: HardHat, t: "Professional Execution", d: "Disciplined, organised site execution carried out responsibly." },
  { icon: ClipboardCheck, t: "Reliable Project Coordination", d: "Clear coordination of materials, manpower and schedules." },
  { icon: Ruler, t: "Attention to Detail", d: "Careful focus on workmanship, finish and specifications." },
  { icon: Users, t: "Client-Focused Approach", d: "Work shaped around the requirements of each client." },
];

function Home() {
  const { services, projects, founders, content } = useStore();
  return (
    <>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-primary">
        <SafeImage src={IMAGES.hero} alt="Cranes and high-rise construction against the sky" loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <Container className="relative w-full pt-24">
          <p className="eyebrow animate-rise">Construction · Mumbai & Pune</p>
          <h1 className="animate-rise mt-5 max-w-4xl text-4xl font-extrabold leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl" style={{ animationDelay: "120ms" }}>{content.heroTitle}</h1>
          <p className="animate-rise mt-6 max-w-2xl text-lg text-primary-foreground/80" style={{ animationDelay: "240ms" }}>{content.heroText}</p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "360ms" }}>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-4 font-bold text-accent-foreground transition hover:gap-3 hover:brightness-110">Explore Our Services <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/contact" className="inline-flex items-center rounded-sm border border-primary-foreground/40 px-7 py-4 font-bold text-primary-foreground transition hover:bg-primary-foreground hover:text-primary">Get In Touch</Link>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <SafeImage src={IMAGES.intro} alt="Construction workers on site" className="aspect-[4/5] w-full rounded-sm object-cover" />
            <div className="absolute -bottom-6 -right-2 hidden rounded-sm bg-accent p-7 text-accent-foreground shadow-elegant sm:block">
              <p className="font-display text-xl font-extrabold">Mumbai · Pune</p>
              <p className="text-sm">Maharashtra, India</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="About SOLBHA ENERGY LLP" title="Building with Purpose. Creating with Vision." />
            <p className="mt-6 leading-relaxed text-muted-foreground">{content.aboutIntro}</p>
            <ul className="mt-6 space-y-3 text-charcoal">
              {["All construction activities", "Operating in Mumbai, Maharashtra", "Operating in Pune, Maharashtra"].map((x) => (
                <li key={x} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-accent" />{x}</li>
              ))}
            </ul>
            <Link to="/about" className="mt-9 inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-4 font-bold text-primary-foreground transition hover:gap-3">About Us <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="What We Do" title="Our Services" text="Construction activities across residential, commercial, industrial and infrastructure work." />
            <Link to="/services" className="inline-flex shrink-0 items-center gap-2 font-bold text-primary hover:text-accent">View All Services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => <Reveal key={s.id} delay={(i % 3) * 100}><ServiceCard s={s} /></Reveal>)}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Portfolio" title="Featured Projects" text="Sample projects shown below are illustrative demo projects for presentation purposes only." />
            <Link to="/projects" className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground">View All Projects <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((p, i) => <Reveal key={p.id} delay={i * 90}><ProjectCard p={p} /></Reveal>)}
          </div>
        </Container>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">A disciplined approach to every build.</h2>
            <SafeImage src={IMAGES.why} alt="Steel reinforcement work on a construction site" className="mt-8 aspect-[16/10] w-full rounded-sm object-cover" />
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-sm bg-primary-foreground/10 sm:grid-cols-2">
            {WHY.map((w, i) => (
              <Reveal key={w.t} delay={i * 80} className={`bg-primary p-8 transition hover:bg-sidebar-accent ${i === 4 ? "sm:col-span-2" : ""}`}>
                <w.icon className="h-8 w-8 text-accent" />
                <h3 className="mt-5 text-lg font-bold">{w.t}</h3>
                <p className="mt-2 text-sm text-primary-foreground/70">{w.d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading center eyebrow="Leadership" title="Our Founders" text="SOLBHA ENERGY LLP is led by its two founders." />
          <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
            {founders.map((f, i) => <Reveal key={f.id} delay={i * 120}><FounderCard f={f} /></Reveal>)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/founders" className="inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-4 font-bold text-primary-foreground transition hover:gap-3">Meet Our Founders <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container>
          <SectionHeading eyebrow="Where We Work" title="Our Locations" />
          <div className="mt-12"><LocationCards /></div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
