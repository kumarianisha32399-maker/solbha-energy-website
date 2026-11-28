import { createFileRoute } from "@tanstack/react-router";
import { Award, Eye, Handshake, HeartHandshake, ShieldCheck, Target, ThumbsUp } from "lucide-react";
import { IMAGES, img } from "@/lib/data";
import { useStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { SafeImage } from "@/components/site/SafeImage";
import { Reveal } from "@/components/site/Reveal";
import { Container, SectionHeading } from "@/components/site/Section";
import { CTASection } from "@/components/site/CTASection";
import { LocationCards } from "@/components/site/LocationCards";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us | SOLBHA ENERGY LLP", "Learn about SOLBHA ENERGY LLP, its vision, mission, core values and construction approach in Mumbai and Pune."),
  component: About,
});

const VALUES = [
  { i: Award, t: "Quality" }, { i: ShieldCheck, t: "Integrity" }, { i: Handshake, t: "Professionalism" },
  { i: Target, t: "Commitment" }, { i: HeartHandshake, t: "Responsibility" }, { i: ThumbsUp, t: "Client Satisfaction" },
];
const ACTIVITIES = ["Residential construction", "Commercial construction", "Industrial construction", "Civil & structural works", "Infrastructure development", "Renovation & general contracting"];
const STEPS = [
  { n: "01", t: "Understand", d: "Study the client's requirements, site and scope of work." },
  { n: "02", t: "Plan", d: "Organise resources, materials and a practical execution sequence." },
  { n: "03", t: "Execute", d: "Carry out construction with responsible, disciplined site practices." },
  { n: "04", t: "Deliver", d: "Review workmanship and hand over with attention to detail." },
];

function About() {
  const { content } = useStore();
  return (
    <>
      <PageHero eyebrow="About Us" title="A construction firm built on responsible execution." text="Get to know SOLBHA ENERGY LLP – who we are, what we do and how we approach construction." image={IMAGES.aboutHero} alt="Modern glass office tower" />

      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Company Introduction" title="About SOLBHA ENERGY LLP" />
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            <p>{content.aboutIntro}</p>
            <p>Operating from Mumbai and Pune, the firm works across the construction value chain – from building and civil works to infrastructure and renovation – with a commitment to professional, quality-focused delivery.</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal><SafeImage src={IMAGES.aboutSide} alt="Architectural drawings and planning tools" className="aspect-[5/4] w-full rounded-sm object-cover" /></Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="Business Activities" title="Engaged in all construction activities." />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {ACTIVITIES.map((a) => <li key={a} className="border-l-2 border-accent bg-background px-4 py-3 font-semibold text-charcoal">{a}</li>)}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {[{ i: Eye, t: "Our Vision", d: content.vision }, { i: Target, t: "Our Mission", d: content.mission }].map((x, k) => (
            <Reveal key={x.t} delay={k * 120}>
              <div className={`h-full rounded-sm p-10 ${k === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
                <x.i className="h-9 w-9" />
                <h2 className="mt-6 text-2xl font-extrabold">{x.t}</h2>
                <p className="mt-4 text-lg leading-relaxed opacity-90">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container>
          <SectionHeading center eyebrow="What Guides Us" title="Our Core Values" />
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 60}>
                <div className="group h-full rounded-sm bg-background p-6 text-center transition hover:-translate-y-1 hover:shadow-elegant">
                  <v.i className="mx-auto h-8 w-8 text-accent transition group-hover:scale-110" />
                  <h3 className="mt-4 font-bold text-primary">{v.t}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="How We Work" title="Our Approach to Construction" />
            <div className="mt-10 space-y-8">
              {STEPS.map((s) => (
                <div key={s.n} className="flex gap-6">
                  <span className="font-display text-3xl font-extrabold text-accent">{s.n}</span>
                  <div><h3 className="text-lg font-bold text-primary">{s.t}</h3><p className="mt-1 text-muted-foreground">{s.d}</p></div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <SafeImage src={IMAGES.approach} alt="Engineer inspecting industrial construction" className="col-span-2 aspect-[16/9] w-full rounded-sm object-cover" />
            <SafeImage src={img("1574958269340-fa927503f3dd", 800)} alt="Construction materials on site" className="aspect-square w-full rounded-sm object-cover" />
            <SafeImage src={img("1590069261209-f8e9b8642343", 800)} alt="Building facade under construction" className="aspect-square w-full rounded-sm object-cover" />
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-24">
        <Container>
          <SectionHeading eyebrow="Our Presence" title="Mumbai & Pune" />
          <div className="mt-12"><LocationCards /></div>
        </Container>
      </section>

      <CTASection title="Ready to discuss your construction requirements?" />
    </>
  );
}
