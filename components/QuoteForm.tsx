import Reveal from "./Reveal";

export default function QuoteForm() {
  const inputClass =
    "w-full rounded-2xl border border-black/10 bg-white px-4 py-4 outline-none transition focus:border-[#d6a328] focus:ring-4 focus:ring-[#d6a328]/15";

  return (
    <section id="quote" className="section-padding bg-white">
      <div className="container-pf grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#d6a328]">
              Request A Quote
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#121514] md:text-5xl">
              Tell us about your outdoor fitness project.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#5f665f]">
              Share a few details about your site, organisation and goals. We
              will use this information to understand the best-fit package and
              next steps.
            </p>

            <div className="premium-card mt-8 rounded-[28px] bg-[#f4f4f1] p-6">
              <p className="font-bold text-[#0b3d2e]">Email placeholder</p>
              <p className="mt-2 text-[#5f665f]">info@publicfit.com.au</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form className="premium-card rounded-[36px] border border-black/5 bg-[#f4f4f1] p-6 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              {[
                ["Name", "Your name", "text"],
                ["Email", "your@email.com", "email"],
                ["Phone", "Phone number", "text"],
                ["Organisation", "Council, school, company...", "text"],
                ["Location", "City / suburb / region", "text"],
              ].map(([label, placeholder, type]) => (
                <div key={label}>
                  <label className="mb-2 block text-sm font-bold text-[#0b3d2e]">
                    {label}
                  </label>
                  <input
                    type={type}
                    className={inputClass}
                    placeholder={placeholder}
                  />
                </div>
              ))}

              <div>
                <label className="mb-2 block text-sm font-bold text-[#0b3d2e]">
                  Preferred Package
                </label>
                <select className={inputClass}>
                  <option>Community Fitness Pod</option>
                  <option>School Active Zone</option>
                  <option>Workforce Wellness Hub</option>
                  <option>Resort Wellness Space</option>
                  <option>Custom Outdoor Gym</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#0b3d2e]">
                  Project Type
                </label>
                <select className={inputClass}>
                  <option>Council / public space</option>
                  <option>School</option>
                  <option>Workplace / mine site</option>
                  <option>Resort / hotel</option>
                  <option>Residential</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#0b3d2e]">
                  Budget Range
                </label>
                <select className={inputClass}>
                  <option>Not sure yet</option>
                  <option>Under $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k - $250k</option>
                  <option>$250k+</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#0b3d2e]">
                  Project Details
                </label>
                <textarea
                  rows={6}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us about the space, users, goals, flooring, shade or any other requirements..."
                />
              </div>
            </div>

            <button
              type="button"
              className="premium-button gold-glow mt-6 w-full rounded-full bg-[#d6a328] px-8 py-4 font-bold text-[#121514] transition hover:scale-[1.02] hover:bg-[#f2cf68]"
            >
              Submit Quote Request
            </button>

            <p className="mt-4 text-center text-sm text-[#5f665f]">
              Form connection will be added later before the website goes live.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
