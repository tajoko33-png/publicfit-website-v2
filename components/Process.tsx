import { processSteps } from "@/lib/data";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-[#0b3d2e] py-28 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,40,0.16),transparent_30%)]" />

      <div className="container-pf relative z-10">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f2cf68]">
              Our Process
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              A clear pathway from first idea to finished outdoor gym.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-white/75">
              We keep the process simple, professional and quote-focused so your
              team can move from concept to decision with confidence.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.08}>
              <div className="soft-border-glow h-full rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/10">
                <p className="text-5xl font-black text-[#d6a328]">{item.step}</p>

                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                <p className="mt-3 leading-relaxed text-white/70">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
