import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ClipboardList, Gauge, HardHat, ShieldCheck } from "lucide-react";
import { IMAGES, img, type Service } from "@/lib/data";
import { useStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { SafeImage } from "@/components/site/SafeImage";
import { Reveal } from "@/components/site/Reveal";
import { Container, SectionHeading } from "@/components/site/Section";
import { ServiceCard } from "@/components/site/Cards";
import { CTASection } from "@/components/site/CTASection";
import { Modal } from "@/components/site/Modal";

export const Route = createFileRoute("/services")({
  head: () => seo("Construction Services | SOLBHA ENERGY LLP", "Residential, commercial, industrial, civil, structural and infrastructure construction services by SOLBHA ENERGY LLP in Mumbai and Pune."),
  component: Services,
});

function Services() {
  const { services } = useStore();
  const [open, setOpen] = useState<Service | null>(null);
  return (
    <>
      <PageHero eyebrow="Services" title="Construction services for every stage of the build." text="An overview of the construction activity categories SOLBHA ENERGY LLP is engaged in." image={IMAGES.servicesHero} alt="Tower cranes over a building site" />

      <section className="py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <SectionHeading eyebrow="Our Services" title="What we can help you build" />
            <p className="text-muted-foreground">The categories below are suggested service areas based on the company's construction business activities. Speak with us to confirm the scope suited to your project.</p>
          </div>
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <Reveal key={s.id} delay={(i % 3) * 100}><ServiceCard s={s} onMore={() => setOpen(s)} /></Reveal>)}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our Construction Approach" title="Quality-focused execution, from groundwork to handover." text="Each project is approached with careful planning, organised site management and close attention to workmanship." />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[{ i: ClipboardList, t: "Structured Planning" }, { i: HardHat, t: "Safe Site Practices" }, { i: ShieldCheck, t: "Quality Checks" }, { i: Gauge, t: "Coordinated Timelines" }].map((x) => (
                <div key={x.t} className="flex items-center gap-4 rounded-sm bg-background p-5"><x.i className="h-7 w-7 shrink-0 text-accent" /><span className="font-bold text-primary">{x.t}</span></div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}><SafeImage src={img("1621905251189-08b45d6a269e", 1200)} alt="Heavy excavator at work" className="aspect-[4/5] w-full rounded-sm object-cover" /></Reveal>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading center eyebrow="Why Choose Our Services" title="Built around your requirements" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[["Professional Team Approach", "Construction work handled with a professional, organised approach."], ["Transparent Communication", "Clear communication with clients through the project."], ["Mumbai & Pune Focus", "Construction activities across two key Maharashtra cities."]].map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full border-t-4 border-accent bg-card p-8 shadow-sm transition hover:shadow-elegant">
                  <span className="font-display text-4xl font-extrabold text-primary/15">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold text-primary">{t}</h3>
                  <p className="mt-2 text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection title="Have a service enquiry?" text="Tell us about your construction requirement and the SOLBHA ENERGY LLP team will get back to you." />

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""}>
        {open && (
          <>
            <SafeImage src={open.image} alt={open.title} className="aspect-video w-full rounded-sm object-cover" />
            <p className="mt-5 leading-relaxed text-muted-foreground">{open.description}</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 font-bold text-accent-foreground">Enquire About This Service <ArrowRight className="h-4 w-4" /></Link>
          </>
        )}
      </Modal>
    </>
  );
}
