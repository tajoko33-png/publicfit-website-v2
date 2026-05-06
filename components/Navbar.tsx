"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#0b3d2e]/90 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="container-pf flex h-20 items-center justify-between">
          <div>
            <p className="text-xl font-bold tracking-wide text-white">
              PublicFit
            </p>

            <p className="text-xs uppercase tracking-[0.3em] text-[#d6a328]">
              Outdoor Solutions
            </p>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#packages"
              className="text-white/80 transition hover:text-white"
            >
              Packages
            </a>

            <a
              href="#process"
              className="text-white/80 transition hover:text-white"
            >
              Process
            </a>

            <a
              href="#grants"
              className="text-white/80 transition hover:text-white"
            >
              Grants
            </a>

            <a
              href="#quote"
              className="text-white/80 transition hover:text-white"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#quote"
              className="hidden rounded-full bg-[#d6a328] px-5 py-3 font-semibold text-[#121514] transition hover:scale-105 md:block"
            >
              Request a Quote
            </a>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white md:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] transition duration-300 md:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        <div
          className={`absolute right-0 top-0 h-full w-[82%] max-w-[380px] bg-[#121514] p-8 transition duration-500 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-2xl font-black text-white">PublicFit</p>

              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-[#d6a328]">
                Outdoor Solutions
              </p>
            </div>

            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
            >
              <X size={22} />
            </button>
          </div>

          <div className="mt-14 flex flex-col gap-5">
            {[
              {
                label: "Packages",
                href: "#packages",
              },
              {
                label: "Process",
                href: "#process",
              },
              {
                label: "Grants",
                href: "#grants",
              },
              {
                label: "Request Quote",
                href: "#quote",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-lg font-semibold text-white transition hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-[#d6a328]">
              Contact
            </p>

            <p className="mt-4 text-white/80">
              info@publicfit.com.au
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
