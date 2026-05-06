export default function Footer() {
    return (
      <footer className="relative overflow-hidden bg-[#121514] py-14 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,163,40,0.12),transparent_32%)]" />
  
        <div className="container-pf relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-2xl font-black">PublicFit</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-[#d6a328]">
              Outdoor Solutions
            </p>
          </div>
  
          <div className="flex flex-wrap gap-5 text-sm text-white/70">
            <a href="#packages" className="hover:text-white">
              Packages
            </a>
            <a href="#process" className="hover:text-white">
              Process
            </a>
            <a href="#grants" className="hover:text-white">
              Grants
            </a>
            <a href="#quote" className="hover:text-white">
              Request a Quote
            </a>
          </div>
  
          <p className="text-sm text-white/50">
            © 2026 PublicFit Outdoor Solutions
          </p>
        </div>
      </footer>
    );
  }
  