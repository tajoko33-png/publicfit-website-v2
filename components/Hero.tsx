"use client";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="noise-bg relative overflow-hidden green-gradient pb-32 pt-44 text-white">
      <div className="absolute inset-0 opacity-20">
      <motion.div
  animate={{
    y: [0, -25, 0],
    x: [0, 10, 0],
  }}
  transition={{
    duration: 8,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute left-[10%] top-[20%] h-[220px] w-[220px] rounded-full bg-[#d6a328]/20 blur-3xl"
/>

<motion.div
  animate={{
    y: [0, 20, 0],
    x: [0, -15, 0],
  }}
  transition={{
    duration: 10,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute bottom-[10%] right-[12%] h-[280px] w-[280px] rounded-full bg-[#145a42]/40 blur-3xl"
/>
        <div className="absolute left-[-100px] top-[-100px] h-[400px] w-[400px] rounded-full bg-[#d6a328] blur-3xl" />
        <div className="absolute bottom-[-150px] right-[-100px] h-[450px] w-[450px] rounded-full bg-[#145a42] blur-3xl" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,40,0.18),transparent_35%)]" />

      <div className="container-pf relative z-10">
        <Reveal>
          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#f2cf68]">
            Premium Outdoor Fitness Infrastructure
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="max-w-5xl text-5xl font-black leading-[1.05] md:text-7xl">
            Transform Empty Spaces Into Active Communities
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            PublicFit Outdoor Solutions designs and delivers premium outdoor
            fitness spaces for councils, schools, workplaces, resorts and
            community developments across Australia.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap gap-5">
            <a
              href="#quote"
              className="premium-button gold-glow group flex items-center gap-2 rounded-full bg-[#d6a328] px-8 py-4 font-semibold text-[#121514] transition hover:scale-105 hover:bg-[#f2cf68]"
            >
              Request a Quote
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>

            <a
              href="#packages"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Packages
            </a>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Complete Turnkey Solutions",
              text: "Equipment, flooring, shade, fencing and installation support.",
            },
            {
              title: "Built For Australian Conditions",
              text: "Durable outdoor fitness spaces designed for long-term use.",
            },
            {
              title: "Grant & Funding Support",
              text: "Helping councils and organisations shape stronger projects.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={0.12 * index}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/10">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-white/70">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
