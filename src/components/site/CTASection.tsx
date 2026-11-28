import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { SafeImage } from "./SafeImage";

export function CTASection({ title = "Let's Build Something Great Together.", text = "Have a construction project in mind? Connect with SOLBHA ENERGY LLP to discuss your requirements.", image = IMAGES.cta }: { title?: string; text?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary">
      <SafeImage src={image} alt="Construction site at dusk" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-primary-foreground md:text-4xl">{title}</h2>
          <p className="mt-4 text-primary-foreground/80">{text}</p>
        </div>
        <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-accent px-7 py-4 font-bold text-accent-foreground transition hover:gap-3 hover:brightness-110">Contact Us <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
