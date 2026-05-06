import { CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  "Outdoor gym equipment",
  "Concrete slab preparation",
  "Wet-pour rubber surfacing",
  "Artificial grass options",
  "Shade structures",
  "Low fencing or boundary options",
  "Layout planning",
  "Installation coordination",
];

export default function TurnkeySolutions() {
  return (
    <section className="section-padding bg-[#0b3d2e] text-white">
      <div className="container-pf grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="rounded-[36px] border border-white/10 bg-white/5 p-8">
            <div className="grid grid-cols-2 gap-4">
              {items.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-white/8 p-4 text-sm text-white/85 transition hover:bg-white/12"
                >
                  <CheckCircle2 className="mb-3 text-[#d6a328]" size={22} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f2cf68]">
              Turnkey Solutions
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              One partner for the full outdoor gym package.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/75">
              Instead of dealing with separate suppliers for equipment,
              flooring, shade, fencing and installation, PublicFit is designed
              to simplify the full project from first concept to final handover.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
