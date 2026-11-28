import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Info } from "lucide-react";
import { IMAGES, PROJECT_CATEGORIES, type Project } from "@/lib/data";
import { useStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { SafeImage } from "@/components/site/SafeImage";
import { Container } from "@/components/site/Section";
import { ProjectCard } from "@/components/site/Cards";
import { CTASection } from "@/components/site/CTASection";
import { Modal } from "@/components/site/Modal";

export const Route = createFileRoute("/projects")({
  head: () => seo("Projects | SOLBHA ENERGY LLP", "Explore construction and infrastructure project categories represented in the SOLBHA ENERGY LLP portfolio."),
  component: Projects,
});

function Projects() {
  const { projects } = useStore();
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  const [active, setActive] = useState(0);
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <PageHero eyebrow="Projects" title="Our Projects" text="Explore construction and infrastructure project categories represented in our portfolio." image={IMAGES.projectsHero} alt="City buildings and construction" />
      <section className="py-24">
        <Container>
          <div className="flex items-start gap-3 rounded-sm border border-accent/40 bg-accent/10 p-4 text-sm text-charcoal">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <p>All projects shown are <strong>illustrative demo projects</strong> for presentation only and are not completed works of SOLBHA ENERGY LLP. They will be replaced with actual company projects.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {["All", ...PROJECT_CATEGORIES].map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`rounded-sm px-4 py-2.5 text-sm font-semibold transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-charcoal hover:bg-border"}`}>{c}</button>
            ))}
          </div>
          <div key={cat} className="mt-10 grid animate-in fade-in gap-6 duration-500 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <div key={p.id} className={i % 3 === 1 ? "lg:translate-y-8" : ""}>
                <ProjectCard p={p} onView={() => { setOpen(p); setActive(0); }} />
              </div>
            ))}
            {list.length === 0 && <p className="text-muted-foreground">No projects in this category yet.</p>}
          </div>
        </Container>
      </section>
      <CTASection title="Planning a construction project?" />
      <Modal wide open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""}>
        {open && (
          <div>
            <SafeImage src={open.images[active]} alt={`${open.title} image ${active + 1}`} className="aspect-video w-full rounded-sm object-cover" />
            {open.images.length > 1 && (
              <div className="mt-3 flex gap-3">
                {open.images.map((im, i) => (
                  <button key={im + i} type="button" onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`} className={`h-16 w-24 overflow-hidden rounded-sm ring-2 ${i === active ? "ring-accent" : "ring-transparent"}`}>
                    <SafeImage src={im} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <p className="eyebrow mt-6">{open.category}</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">{open.description}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent">Illustrative demo project</p>
            <Link to="/contact" className="mt-6 inline-flex rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground">Discuss a Similar Project</Link>
          </div>
        )}
      </Modal>
    </>
  );
}
