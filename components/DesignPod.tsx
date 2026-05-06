"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, Palette, Shield } from "lucide-react";
import Reveal from "./Reveal";

export default function DesignPod() {
  return (
    <section className="section-padding bg-white">
      <div className="container-pf grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
              Design Your Pod
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#121514] md:text-5xl">
              A smarter way to plan premium outdoor gym spaces.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#5f665f]">
              The long-term PublicFit vision is to help clients customise their
              outdoor gym pod by choosing equipment colours, surfacing, shade,
              fencing and layout preferences before requesting a quote.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Palette, label: "Colours" },
                { icon: SlidersHorizontal, label: "Layout" },
                { icon: Shield, label: "Finishes" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-black/5 bg-[#f4f4f1] p-4"
                >
                  <item.icon className="text-[#d6a328]" size={24} />
                  <p className="mt-3 font-bold text-[#0b3d2e]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#quote"
              className="premium-button mt-9 inline-flex rounded-full bg-[#0b3d2e] px-7 py-4 font-semibold text-white transition hover:scale-105"
            >
              Start With A Quote
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <motion.div
            whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
            transition={{ type: "spring", stiffness: 170, damping: 18 }}
            className="premium-card soft-border-glow rounded-[38px] bg-[#f4f4f1] p-6"
          >
            <div className="relative overflow-hidden rounded-[30px] border border-black/5 bg-white p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,40,0.16),transparent_32%)]" />

              <div className="relative z-10 mb-7 flex items-center justify-between">
                <p className="font-black text-[#0b3d2e]">
                  Outdoor Gym Pod Preview
                </p>

                <span className="rounded-full bg-[#d6a328]/20 px-4 py-2 text-xs font-black text-[#0b3d2e]">
                  Concept
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-6 gap-3">
                <motion.div
                  animate={{ opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="col-span-6 h-24 rounded-[24px] bg-[#0b3d2e]"
                />
                <div className="col-span-3 h-32 rounded-[24px] bg-[#d6a328]" />
                <div className="col-span-3 h-32 rounded-[24px] bg-[#145a42]" />
                <div className="col-span-2 h-24 rounded-[24px] bg-[#cfd3cc]" />
                <div className="col-span-2 h-24 rounded-[24px] bg-[#121514]" />
                <div className="col-span-2 h-24 rounded-[24px] bg-[#cfd3cc]" />
              </div>

              <div className="relative z-10 mt-7 grid gap-3 sm:grid-cols-3">
                {["Equipment", "Flooring", "Shade"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-[#f4f4f1] p-4 text-sm font-bold text-[#0b3d2e]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
