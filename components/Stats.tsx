"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const stats = [
  {
    number: "100%",
    label: "Customisable Solutions",
  },
  {
    number: "WA",
    label: "Australian-Focused Vision",
  },
  {
    number: "5+",
    label: "Outdoor Fitness Categories",
  },
  {
    number: "End-to-End",
    label: "Project Thinking",
  },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#121514] py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(214,163,40,0.14),transparent_30%)]" />

      <div className="container-pf relative z-10">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
              PublicFit Vision
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Building outdoor fitness spaces designed for long-term community
              value.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <motion.div
                whileHover={{
                  y: -6,
                }}
                className="soft-border-glow rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <p className="text-5xl font-black text-[#d6a328]">
                  {stat.number}
                </p>

                <p className="mt-4 text-lg text-white/75">
                  {stat.label}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
