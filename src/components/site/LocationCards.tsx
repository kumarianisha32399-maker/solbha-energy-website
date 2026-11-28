import { MapPin } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { SafeImage } from "./SafeImage";
import { Reveal } from "./Reveal";

export function LocationCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {[{ c: "Mumbai", img: IMAGES.mumbai }, { c: "Pune", img: IMAGES.pune }].map((l, i) => (
        <Reveal key={l.c} delay={i * 120}>
          <div className="group relative aspect-[16/10] overflow-hidden rounded-sm bg-primary">
            <SafeImage src={l.img} alt={`${l.c} cityscape`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/30 to-transparent" />
            <div className="absolute bottom-0 p-7">
              <MapPin className="h-6 w-6 text-accent" />
              <h3 className="mt-2 text-3xl font-extrabold text-primary-foreground">{l.c}</h3>
              <p className="text-primary-foreground/80">Maharashtra, India</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

