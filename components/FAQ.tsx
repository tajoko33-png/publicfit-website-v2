import { faqs } from "@/lib/data";
import Reveal from "./Reveal";

export default function FAQ() {
  return (
    <section className="section-padding bg-[#f4f4f1]">
      <div className="container-pf grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
              FAQ
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#121514] md:text-5xl">
              Questions before you build?
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#5f665f]">
              These answers can be updated later once pricing, supplier terms
              and official partnership details are confirmed.
            </p>
          </div>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.08}>
              <div className="premium-card rounded-[28px] border border-black/5 bg-white p-6 transition duration-300 hover:-translate-y-1">
                <h3 className="text-xl font-bold text-[#0b3d2e]">
                  {item.question}
                </h3>

                <p className="mt-3 leading-relaxed text-[#5f665f]">
                  {item.answer}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
