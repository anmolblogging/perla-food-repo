"use client";

const NAV = [
  { label: "Explore Range", href: "#products-range" },
  { label: "Our Heritage", href: "#heritage" },
  { label: "Manufacturing", href: "#manufacturing" },
  { label: "Quality", href: "#quality" },
  { label: "Innovation", href: "#innovation" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com/@PerlaFoodQatar" },
  { label: "WhatsApp", href: "https://wa.me/97440001234" },
];

export default function Footer() {
  return (
    <footer
      className="w-full bg-white"
      style={{ paddingBottom: "clamp(8px, 1.1vw, 14px)", paddingLeft: "clamp(8px, 1.1vw, 14px)", paddingRight: "clamp(8px, 1.1vw, 14px)", paddingTop: 0 }}
    >
      <div
        className="relative w-full rounded-b-[32px] rounded-t-none bg-[#0C3057] overflow-hidden pt-16 pb-10 px-6 sm:px-10 lg:px-16 text-white"
        style={{ fontFamily: "'Poppins', ui-sans-serif, system-ui, sans-serif" }}
      >
        {/* Ambient gold glow at bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vh] bg-[#F9B418]/5 blur-[100px] rounded-full pointer-events-none" />

        {/* ── Top Row ── */}
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-start justify-between gap-12 pb-12 border-b border-white/8">

          {/* Brand column */}
          <div className="max-w-xs flex flex-col gap-4">
            <img
              src="https://perla-food.com/wp-content/uploads/2025/09/Logo-scaled-e1757521826407-768x448.webp"
              alt="Perla Food"
              className="h-10 md:h-12 w-auto object-contain self-start"
            />
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Premium Zabiha Halal frozen chicken products, crafted in Doha for discerning families and restaurant partners across Qatar.
            </p>
          </div>

          {/* Nav + Socials row */}
          <div className="flex flex-wrap gap-x-16 gap-y-8">
            {/* Navigation */}
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#F9B418] mb-4 ">
                Site
              </p>
              <ul className="flex flex-col gap-2">
                {NAV.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-white/60 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#F9B418] mb-4 ">
                Follow
              </p>
              <ul className="flex flex-col gap-2">
                {SOCIALS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white/60 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[#F9B418] mb-4 ">
                Contact
              </p>
              <ul className="flex flex-col gap-2 text-xs text-white/60 font-light">
                <li>enquiries@perla-food.com</li>
                <li>+974 4000 1234</li>
                <li>Salwa Road, Doha</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── Giant Wordmark ── */}
        <div className="max-w-7xl mx-auto mt-10 mb-8 overflow-hidden select-none pointer-events-none">
          <p
            className="text-white font-serif font-black leading-[0.85] tracking-[-0.03em] text-[clamp(64px,13vw,180px)] opacity-[0.04]"
            aria-hidden="true"
          >
            PERLA
          </p>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-white/8 pt-6 text-[10px] text-white/30  tracking-widest uppercase">
          <span>© 2026 Perla Food, Doha — Qatar</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
