import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Building2, CheckCircle2, Info, Loader2, MapPin, XCircle } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { uid, useStore } from "@/lib/store";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { SafeImage } from "@/components/site/SafeImage";
import { Container, SectionHeading } from "@/components/site/Section";
import { CTASection } from "@/components/site/CTASection";
import { emptyEnquiry as empty, validateEnquiry as validate, type EnquiryForm as F } from "@/lib/validate";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us | SOLBHA ENERGY LLP", "Send a construction enquiry to SOLBHA ENERGY LLP, serving Mumbai and Pune, Maharashtra."),
  component: Contact,
});

function Contact() {
  const { services, enquiries, set } = useStore();
  const [f, setF] = useState<F>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof F, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) { setStatus("error"); return; }
    setStatus("loading");
    setTimeout(() => {
      set("enquiries", [{ ...f, id: uid(), status: "New", date: new Date().toISOString().slice(0, 10) }, ...enquiries]);
      setStatus("success");
      setF(empty);
    }, 1200);
  };
  const field = (k: keyof F, label: string, type = "text") => (
    <div>
      <label htmlFor={k} className="text-sm font-semibold text-charcoal">{label} <span className="text-accent">*</span></label>
      <input id={k} type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 outline-hidden transition focus:border-accent focus:ring-2 focus:ring-accent/30" />
      {errors[k] && <p id={`${k}-err`} className="mt-1 text-xs text-destructive">{errors[k]}</p>}
    </div>
  );
  const select = (k: "service" | "location", label: string, opts: string[]) => (
    <div>
      <label htmlFor={k} className="text-sm font-semibold text-charcoal">{label} <span className="text-accent">*</span></label>
      <select id={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 outline-hidden focus:border-accent focus:ring-2 focus:ring-accent/30">
        <option value="">Select…</option>
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
      {errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's talk about your project." text="Share your construction requirements and the SOLBHA ENERGY LLP team will be in touch." image={IMAGES.contactHero} alt="Modern building facade" />
      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Get In Touch" title="Send us an enquiry" text="Fill in the form with a few details about your requirement. We serve clients in Mumbai and Pune, Maharashtra." />
            <div className="mt-10 space-y-5">
              {["Mumbai", "Pune"].map((c) => (
                <div key={c} className="flex gap-4 rounded-sm bg-secondary p-6">
                  <MapPin className="h-6 w-6 shrink-0 text-accent" />
                  <div><h3 className="font-bold text-primary">{c} Location</h3><p className="text-sm text-muted-foreground">{c}, Maharashtra, India</p></div>
                </div>
              ))}
              <div className="flex gap-4 rounded-sm bg-primary p-6 text-primary-foreground">
                <Building2 className="h-6 w-6 shrink-0 text-accent" />
                <div><h3 className="font-bold">SOLBHA ENERGY LLP</h3><p className="text-sm text-primary-foreground/75">Business activity: all construction activities.</p></div>
              </div>
            </div>
          </div>
          <form onSubmit={submit} noValidate className="rounded-sm bg-card p-7 shadow-elegant md:p-10">
            <div className="mb-6 flex items-start gap-2 rounded-sm bg-secondary p-3 text-xs text-muted-foreground"><Info className="h-4 w-4 shrink-0 text-accent" /> Demo form: enquiries are stored in this browser only and are not sent to a real server.</div>
            <div className="grid gap-5 sm:grid-cols-2">
              {field("name", "Full Name")}
              {field("email", "Email Address", "email")}
              {field("phone", "Phone Number", "tel")}
              {select("service", "Select Service", services.map((s) => s.title))}
              <div className="sm:col-span-2">{select("location", "Location", ["Mumbai", "Pune", "Other"])}</div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-sm font-semibold text-charcoal">Message <span className="text-accent">*</span></label>
                <textarea id="message" rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-invalid={!!errors.message} className="mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 outline-hidden focus:border-accent focus:ring-2 focus:ring-accent/30" />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
            </div>
            {status === "success" && <p role="status" className="mt-6 flex items-center gap-2 rounded-sm bg-whatsapp/10 p-3 text-sm font-semibold text-charcoal"><CheckCircle2 className="h-5 w-5 text-whatsapp" /> Thank you! Your enquiry has been recorded (demo).</p>}
            {status === "error" && <p role="alert" className="mt-6 flex items-center gap-2 rounded-sm bg-destructive/10 p-3 text-sm font-semibold text-destructive"><XCircle className="h-5 w-5" /> Please correct the highlighted fields.</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="submit" disabled={status === "loading"} className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 font-bold text-accent-foreground transition hover:brightness-110 disabled:opacity-70">
                {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />} {status === "loading" ? "Submitting…" : "Submit Enquiry"}
              </button>
              <button type="button" onClick={() => { setF(empty); setErrors({}); setStatus("idle"); }} className="rounded-sm border border-input px-7 py-3.5 font-bold text-charcoal hover:bg-secondary">Reset Form</button>
            </div>
          </form>
        </Container>
      </section>
      <section className="pb-24">
        <Container><SafeImage src={IMAGES.cta} alt="Construction site panorama" className="aspect-[21/7] w-full rounded-sm object-cover" /></Container>
      </section>
      <CTASection title="We look forward to building with you." text="SOLBHA ENERGY LLP – construction activities across Mumbai and Pune." image={IMAGES.servicesHero} />
    </>
  );
}
