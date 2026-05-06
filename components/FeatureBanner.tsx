"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function FeatureBanner() {
  return (
    <section className="relative overflow-hidden bg-[#0b3d2e] py-28 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,40,0.18),transparent_30%)]" />

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-120px] top-[-120px] h-[380px] w-[380px] rounded-full bg-[#d6a328]/10 blur-3xl"
      />

      <div className="container-pf relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f2cf68]">
                Outdoor Fitness Infrastructure
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
                Designed to feel premium before the first workout even begins.
              </h2>

              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75">
                PublicFit focuses on creating outdoor environments that look
                modern, organised and welcoming — not just functional gym
                equipment placed in open space.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                {[
                  "Modern layouts",
                  "Architectural feel",
                  "Premium finishes",
                  "Built for public spaces",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm backdrop-blur-xl"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              <div className="premium-card overflow-hidden rounded-[38px] border border-white/10 bg-[#121514] p-5">
                <div className="relative overflow-hidden rounded-[30px] bg-[#f4f4f1] p-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,40,0.15),transparent_30%)]" />

                  <div className="grid h-[420px] grid-cols-6 gap-3">
                    <div className="col-span-6 rounded-[28px] bg-[#0b3d2e]" />

                    <div className="col-span-2 rounded-[24px] bg-[#d6a328]" />

                    <div className="col-span-2 rounded-[24px] bg-[#145a42]" />

                    <div className="col-span-2 rounded-[24px] bg-[#121514]" />

                    <div className="col-span-3 rounded-[24px] bg-white" />

                    <div className="col-span-3 rounded-[24px] bg-[#cfd3cc]" />

                    <div className="col-span-2 rounded-[24px] bg-[#145a42]" />

                    <div className="col-span-4 rounded-[24px] bg-[#0b3d2e]" />
                  </div>

                  <div className="absolute bottom-6 left-6 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#121514] shadow-xl">
                    Concept Outdoor Gym Pod
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
