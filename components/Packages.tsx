import { packages } from "@/lib/data";
import Reveal from "./Reveal";

export default function Packages() {
  return (
    <section id="packages" className="section-padding bg-[#f4f4f1]">
      <div className="container-pf">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
            Packages
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-[#121514] md:text-5xl">
            Outdoor Fitness Solutions Designed Around Your Space
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="premium-card group h-full rounded-[32px] border border-black/5 bg-[linear-gradient(to_bottom_right,#ffffff,#fafaf7)] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="mb-6 h-2 w-20 rounded-full bg-[#d6a328] transition group-hover:w-28" />

                <h3 className="text-2xl font-bold text-[#0b3d2e]">
                  {item.title}
                </h3>

                <p className="mt-4 leading-relaxed text-[#5f665f]">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-sm text-[#121514]"
                    >
                      <div className="h-2 w-2 rounded-full bg-[#d6a328]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
