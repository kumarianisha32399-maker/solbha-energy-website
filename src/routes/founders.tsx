import { createFileRoute } from "@tanstack/react-router";
import { IMAGES } from "@/lib/data";
import { useStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Container, SectionHeading } from "@/components/site/Section";
import { FounderCard } from "@/components/site/Cards";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/founders")({
  head: () => seo("Our Founders | SOLBHA ENERGY LLP", "Meet the founders of SOLBHA ENERGY LLP – Mujib Abdulkhalique Sayed and Qamer Iqbal Abdul Khalique Sayed."),
  component: Founders,
});

function Founders() {
  const { founders } = useStore();
  return (
    <>
      <PageHero eyebrow="Our Founders" title="Our Leadership" text="Meet the founders behind SOLBHA ENERGY LLP." image={IMAGES.foundersHero} alt="Modern corporate office interior" />
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-x-0 top-0 h-72 bg-secondary" />
        <Container className="relative">
          <SectionHeading center eyebrow="Founders" title="The people behind SOLBHA ENERGY LLP" text="Profile details, designations and biographies will be updated once verified information is provided." />
          <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-2">
            {founders.map((f, i) => <Reveal key={f.id} delay={i * 140}><FounderCard f={f} large /></Reveal>)}
          </div>
        </Container>
      </section>
      <CTASection title="Connect with our leadership." text="Reach out to SOLBHA ENERGY LLP to discuss your construction requirements." />
    </>
  );
}
