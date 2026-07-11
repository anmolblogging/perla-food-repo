"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

/**
 * Nav — the single site-wide navbar, styled after the reference hero: it sits
 * transparently *over* the hero panel (cream text on maroon) while you're at
 * the top, then fades to a solid cream bar with maroon text once you scroll
 * past the hero, so the sections below stay readable. Fixed to the top so it
 * overlays the full-height hero the way the reference nav sits inside its panel.
 */

const MAROON = "#6E1F30";
const CREAM = "#F4EBDC";
const DISPLAY = "'Poppins', ui-sans-serif, system-ui, sans-serif";

const LINKS = [
  { href: "#range", label: "Our Range" },
  { href: "#heritage", label: "Our Story" },
  { href: "#manufacturing", label: "Manufacturing" },
  { href: "#quality", label: "Quality" },
  { href: "#products", label: "Products" },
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

  const fg = solid ? MAROON : CREAM; // text / icon colour

  return (
    <header
      className="hidden md:block fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out"
      style={{
        background: solid ? "rgba(244,235,220,0.92)" : "transparent",
        backdropFilter: solid ? "blur(10px)" : "none",
        WebkitBackdropFilter: solid ? "blur(10px)" : "none",
        boxShadow: solid ? "0 1px 0 rgba(110,31,48,0.12)" : "none",
        fontFamily: DISPLAY,
      }}
    >
      <div className="relative mx-auto flex items-center justify-between gap-4 px-[clamp(20px,3vw,48px)] py-[18px]">
        {/* ---------- Logo (circular mark + wordmark) ---------- */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 no-underline"
          style={{ color: fg, transition: "color 0.5s ease" }}
        >
          <span
            className="relative flex h-9 w-9 items-center justify-center rounded-full"
            style={{ border: `1.5px solid ${fg}`, transition: "border-color 0.5s ease" }}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: fg, transition: "background-color 0.5s ease" }} />
          </span>
          <span className="text-[15px] font-bold tracking-[0.14em]">DNFI FACTORY</span>
        </a>

        {/* ---------- Centered links ---------- */}
        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[clamp(18px,2vw,34px)] lg:flex"
          style={{ color: fg, transition: "color 0.5s ease" }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hero-navlink relative whitespace-nowrap text-[14px] font-medium tracking-[0.01em] no-underline opacity-90 transition-opacity duration-200 hover:opacity-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* ---------- Outlined CTA pill with arrow ---------- */}
        <a
          href="#contact"
          className="group flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-[0.03em] no-underline transition-all duration-300 ease-out hover:gap-3"
          style={{ color: fg, border: `1.5px solid ${fg}`, transition: "color 0.5s ease, border-color 0.5s ease, background-color 0.3s ease" }}
        >
          ORDER NOW
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
        </a>
      </div>
    </header>
  );
}
