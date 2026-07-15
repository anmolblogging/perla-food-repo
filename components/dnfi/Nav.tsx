"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { NAVY, YELLOW_TEXT, WHITE } from "./theme";

/**
 * Nav — the single site-wide navbar. It sits transparently *over* the hero
 * panel (white links on navy) while you're at the top, then fades to a solid
 * white bar with navy links once you scroll past the hero, so the sections
 * below stay readable. Brand gold is the hover accent in both states rather
 * than a resting colour — it can't carry text on white. Rendered inside the
 * fixed header stack in app/page.tsx (below the Ticker), which pins it over
 * the hero.
 *
 * Colours are the brand palette sampled from perla-food.com — see theme.ts.
 */

const DISPLAY = "'Poppins', ui-sans-serif, system-ui, sans-serif";

const LINKS = [
  { href: "#range", label: "Our Range" },
  { href: "#heritage", label: "Our Story" },
  { href: "#manufacturing", label: "Manufacturing" },
  { href: "#quality", label: "Quality" },
  { href: "#packs", label: "Products" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 110);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Resting colour: white over the dark hero, navy once the bar goes white.
  // Brand gold can't carry resting text on white — it measures ~1.7:1 against
  // the 4.5:1 AA floor — so gold is the hover accent instead (see --nav-accent).
  const fg = solid ? NAVY : WHITE; // text / icon colour

  return (
    <header
      className="hidden md:block transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out"
      style={{
        background: solid ? WHITE : "transparent",
        backdropFilter: solid ? "blur(10px)" : "none",
        WebkitBackdropFilter: solid ? "blur(10px)" : "none",
        boxShadow: solid ? "0 1px 0 rgba(12,48,87,0.18)" : "none",
        fontFamily: DISPLAY,
        // Vars, not plain inline colours: :hover can't be expressed inline.
        ["--nav-fg" as string]: fg,
        ["--nav-accent" as string]: YELLOW_TEXT,
      }}
    >
      <div className="relative mx-auto flex items-center justify-between gap-4 px-[clamp(20px,3vw,48px)] py-[18px]">
        <a
          href="#top"
          className="flex shrink-0 items-center no-underline"
          style={{ transition: "opacity 0.3s ease" }}
        >
          <img
            src="https://perla-food.com/wp-content/uploads/2025/09/Logo-scaled-e1757521826407-768x448.webp"
            alt="Perla Food Logo"
            className="h-10 md:h-12 w-auto object-contain"
          />
        </a>

        {/* ---------- Centered links ---------- */}
        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[clamp(18px,2vw,34px)] lg:flex"
          style={{ color: "var(--nav-fg)", transition: "color 0.5s ease" }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hero-navlink relative whitespace-nowrap text-[14px] font-medium tracking-[0.01em] no-underline opacity-90 transition-[color,opacity] duration-200 hover:opacity-100 hover:text-[var(--nav-accent)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* ---------- Outlined CTA pill with arrow ---------- */}
        <a
          href="#contact"
          className="group flex shrink-0 items-center gap-2 rounded-full border-[1.5px] border-solid border-[var(--nav-fg)] px-5 py-2.5 text-[13px] font-semibold tracking-[0.03em] text-[var(--nav-fg)] no-underline transition-[color,border-color,gap] duration-300 ease-out hover:gap-3 hover:border-[var(--nav-accent)] hover:text-[var(--nav-accent)]"
        >
          ORDER NOW
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
        </a>
      </div>
    </header>
  );
}
