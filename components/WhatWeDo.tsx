import { Dumbbell, Hammer, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

export default function WhatWeDo() {
  return (
    <section className="section-padding bg-white">
      <div className="container-pf grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
              What We Do
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#121514] md:text-5xl">
              From empty land to a complete outdoor fitness destination.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#5f665f]">
              PublicFit Outdoor Solutions brings together premium outdoor gym
              equipment, safe surfacing, shade, fencing and installation
              planning into one complete project pathway.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5">
          {[
            {
              icon: Dumbbell,
              title: "Premium Outdoor Equipment",
              text: "Modern strength, cardio and mobility equipment suitable for public outdoor environments.",
            },
            {
              icon: Hammer,
              title: "Complete Site Fit-Out",
              text: "Concrete slab, rubber surface or turf, shade structures, fencing and finishing details.",
            },
            {
              icon: ShieldCheck,
              title: "Built For Long-Term Use",
              text: "A practical focus on durability, safety, accessibility and low-maintenance operation.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <div className="rounded-[28px] border border-black/5 bg-[#f4f4f1] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <item.icon className="text-[#d6a328]" size={32} />
                <h3 className="mt-4 text-xl font-bold text-[#0b3d2e]">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-[#5f665f]">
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
