import { FileText, Landmark, Users } from "lucide-react";
import Reveal from "./Reveal";

export default function GrantSupport() {
  return (
    <section id="grants" className="section-padding bg-[#f4f4f1]">
      <div className="container-pf">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
              Grant & Funding Support
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#121514] md:text-5xl">
              Helping organisations build stronger project proposals.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#5f665f]">
              Outdoor fitness spaces often align with community health,
              recreation, school wellbeing and workplace wellness goals.
              PublicFit can support the project story, inclusions and quote
              structure needed for internal approvals or funding applications.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Landmark,
              title: "Council & Community Projects",
              text: "Support for parks, public spaces and local recreation upgrades.",
            },
            {
              icon: Users,
              title: "Schools & Organisations",
              text: "Clear package information for wellbeing and active lifestyle programs.",
            },
            {
              icon: FileText,
              title: "Quote-Ready Documentation",
              text: "Structured project inclusions to help decision-makers understand the full scope.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="premium-card h-full rounded-[30px] bg-[linear-gradient(to_bottom_right,#ffffff,#fafaf7)] p-8 transition duration-300 hover:-translate-y-2">
                <item.icon className="text-[#d6a328]" size={34} />

                <h3 className="mt-5 text-xl font-bold text-[#0b3d2e]">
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
