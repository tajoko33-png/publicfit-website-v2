import { BadgeCheck, MapPinned, Sparkles, Wrench } from "lucide-react";
import Reveal from "./Reveal";

const reasons = [
  {
    icon: Sparkles,
    title: "Premium Presentation",
    text: "Modern outdoor fitness spaces that look professional, inviting and built for long-term community value.",
  },
  {
    icon: Wrench,
    title: "Complete Project Thinking",
    text: "We think beyond equipment — surfacing, shade, fencing, access, layout and project flow all matter.",
  },
  {
    icon: MapPinned,
    title: "Australian Conditions",
    text: "Solutions shaped for heat, UV, public use, open spaces and practical long-term maintenance.",
  },
  {
    icon: BadgeCheck,
    title: "Approval-Friendly Packages",
    text: "Clear package structures designed to help councils, schools and organisations understand the full scope.",
  },
];

export default function WhyPublicFit() {
  return (
    <section className="section-padding bg-white">
      <div className="container-pf">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
                Why PublicFit
              </p>

              <h2 className="mt-4 text-4xl font-black leading-tight text-[#121514] md:text-5xl">
                Built to make outdoor fitness projects easier to approve, plan
                and deliver.
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-[#5f665f]">
              PublicFit Outdoor Solutions is designed for clients who want more
              than a catalogue of equipment. We help shape complete outdoor gym
              spaces that feel considered, functional and visually premium.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="premium-card h-full rounded-[30px] border border-black/5 bg-[#f4f4f1] p-7 transition duration-300 hover:-translate-y-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
                  <item.icon className="text-[#d6a328]" size={30} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#0b3d2e]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-relaxed text-[#5f665f]">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
