"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Community Park Upgrade",
    type: "Council Recreation Space",
    location: "Western Australia",
  },
  {
    title: "School Active Zone",
    type: "Student Wellness Area",
    location: "Perth Region",
  },
  {
    title: "Workforce Wellness Hub",
    type: "Mining Camp Fitness Area",
    location: "Pilbara",
  },
];

export default function ProjectShowcase() {
  return (
    <section className="section-padding bg-white">
      <div className="container-pf">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
              Concept Projects
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#121514] md:text-5xl">
              Designed for modern communities, schools and workplaces.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#5f665f]">
              PublicFit focuses on creating outdoor fitness spaces that feel
              functional, premium and visually integrated into the surrounding
              environment.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              <motion.div
                whileHover={{
                y: -10,
                rotateX: 2,
                rotateY: -2,
                }}
                transition={{
                type: "spring",
                stiffness: 180,
                damping: 18,
                }}
            className="premium-card group overflow-hidden rounded-[34px] border border-black/5 bg-[#f4f4f1]">
                <div className="relative h-[260px] overflow-hidden bg-[#0b3d2e]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,40,0.25),transparent_35%)]" />

                  <motion.div
                    animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.1, 1],
                    }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    }}
                className="absolute left-[10%] top-[15%] h-28 w-28 rounded-full bg-[#d6a328]/20 blur-3xl"/>
                  <div className="absolute bottom-[10%] right-[10%] h-36 w-36 rounded-full bg-[#145a42]/40 blur-3xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid w-[70%] grid-cols-4 gap-2">
                      <div className="col-span-4 h-12 rounded-xl bg-[#d6a328]" />
                      <div className="col-span-2 h-20 rounded-xl bg-white/80" />
                      <div className="col-span-2 h-20 rounded-xl bg-[#145a42]" />
                      <div className="col-span-1 h-12 rounded-xl bg-white/70" />
                      <div className="col-span-2 h-12 rounded-xl bg-[#121514]" />
                      <div className="col-span-1 h-12 rounded-xl bg-white/70" />
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <p className="text-sm uppercase tracking-[0.25em] text-[#d6a328]">
                    {project.type}
                  </p>

                  <h3 className="mt-4 text-2xl font-black text-[#0b3d2e]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-[#5f665f]">
                    {project.location}
                  </p>

                  <div className="mt-6 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-[#d6a328]" />
                    <div className="h-2 w-2 rounded-full bg-[#d6a328]/60" />
                    <div className="h-2 w-2 rounded-full bg-[#d6a328]/30" />
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
