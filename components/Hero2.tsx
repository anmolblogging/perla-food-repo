"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

/**
 * The pack is the hero. Perla's retail packshots are navy-and-gold with
 * transparent backgrounds, so they light far better on the navy stage than
 * the stock food photography this section used to carry — and unlike stock
 * photos, they're the actual product.
 *
 * Everything stated here is printed on the pack itself: protein, net weight,
 * serving count, the flash badge, and the breast-meat claim. That last one is
 * deliberately per-product and NOT templated — the 750g pillow bags (nuggets,
 * fries, popcorn) print "From chicken breast" with no "100%", while the boxes
 * print "100% from chicken breast". Copying the "100%" across the range would
 * invent a composition claim on packs that omit it.
 *
 * `accent` is each pack's own band colour, sampled from the artwork. It drives
 * the glow behind the stage, so selecting a product re-lights the whole scene
 * in that product's colour — background-color is interpolatable, which a
 * gradient wouldn't be, so the transition is a plain CSS one.
 *
 * Stage images mount lazily as they're first viewed (`seen`) rather than all
 * twelve up front — the full set is ~1MB. Once viewed, a pack stays mounted so
 * revisits crossfade instantly with no refetch.
 */

const NAVY = "#1E3A6E";
const NAVY_DEEP = "#13233F";
const GOLD = "#D6A83A";

// The asymmetric corner used across the site — soft, with one sharp bottom-left.
const BLOB = "36px 36px 36px 8px";

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

const ROTATE_MS = 5000;

interface Pack {
  id: string;
  name: string;
  short: string;
  file: string;
  w: number;
  h: number;
  accent: string;
  // The pack's character badge. Null where the pack's badge only repeats the
  // product name (cheesy bites, cheddar jalapeño) — echoing the title back
  // under itself is noise, and inventing a slogan for them would be a lie.
  flash: string | null;
  protein: string;
  weight: string;
  pieces: string;
  breast: string;
}

// Ordered classics first, then the flavoured boxes.
const PACKS: Pack[] = [
  {
    id: "nuggets",
    name: "Chicken Nuggets",
    short: "Nuggets",
    file: "/products/nuggets.webp",
    w: 612,
    h: 760,
    accent: "#E35F25",
    flash: "Extra crispy",
    protein: "21g",
    weight: "750g",
    pieces: "6",
    breast: "From chicken breast",
  },
  {
    id: "strips",
    name: "Chicken Strips",
    short: "Strips",
    file: "/products/strips.webp",
    w: 572,
    h: 760,
    accent: "#E46124",
    flash: "Extra crispy",
    protein: "36g",
    weight: "750g",
    pieces: "4",
    breast: "100% from chicken breast",
  },
  {
    id: "bites",
    name: "Chicken Bites",
    short: "Bites",
    file: "/products/bites.webp",
    w: 602,
    h: 760,
    accent: "#E46124",
    flash: "Extra crispy",
    protein: "36g",
    weight: "750g",
    pieces: "6",
    breast: "100% from chicken breast",
  },
  {
    id: "popcorn",
    name: "Chicken Popcorn",
    short: "Popcorn",
    file: "/products/popcorn.webp",
    w: 682,
    h: 760,
    accent: "#E15D25",
    flash: "Extra crispy",
    protein: "20g",
    weight: "750g",
    pieces: "15",
    breast: "From chicken breast",
  },
  {
    id: "fries",
    name: "Chicken Fries",
    short: "Fries",
    file: "/products/fries.webp",
    w: 602,
    h: 760,
    accent: "#E46124",
    flash: "Extra crispy",
    protein: "17g",
    weight: "750g",
    pieces: "10",
    breast: "From chicken breast",
  },
  {
    id: "cheesy-strips",
    name: "Cheesy Chicken Strips",
    short: "Cheesy strips",
    file: "/products/cheesy-strips.webp",
    w: 741,
    h: 760,
    accent: "#D59D2A",
    flash: "Say cheese",
    protein: "27g",
    weight: "300g",
    pieces: "3",
    breast: "100% from chicken breast",
  },
  {
    id: "cheesy-bites",
    name: "Cheesy Chicken Bites",
    short: "Cheesy bites",
    file: "/products/cheesy-bites.webp",
    w: 758,
    h: 760,
    accent: "#D89E29",
    flash: null,
    protein: "32g",
    weight: "300g",
    pieces: "5",
    breast: "100% from chicken breast",
  },
  {
    id: "cheddar-jalapeno",
    name: "Cheddar Jalapeño Bites",
    short: "Cheddar jalapeño",
    file: "/products/cheddar-jalapeno-bites.webp",
    w: 760,
    h: 751,
    accent: "#6D953C",
    flash: null,
    protein: "32g",
    weight: "300g",
    pieces: "5",
    breast: "100% from chicken breast",
  },
  {
    id: "garlic-herbs",
    name: "Garlic & Herbs Strips",
    short: "Garlic & herbs",
    file: "/products/garlic-herbs-strips.webp",
    w: 760,
    h: 758,
    accent: "#98C777",
    flash: "Garlic & herbs",
    protein: "27g",
    weight: "300g",
    pieces: "3",
    breast: "100% from chicken breast",
  },
  {
    id: "peri-peri",
    name: "Peri Peri Chicken Bites",
    short: "Peri peri",
    file: "/products/peri-peri-bites.webp",
    w: 760,
    h: 743,
    accent: "#DD3226",
    flash: "Very peri",
    protein: "31g",
    weight: "300g",
    pieces: "5",
    breast: "100% from chicken breast",
  },
  {
    id: "buffalo-bites",
    name: "Buffalo Chicken Bites",
    short: "Buffalo bites",
    file: "/products/buffalo-bites.webp",
    w: 760,
    h: 743,
    accent: "#8D181B",
    flash: "Born wild",
    protein: "30g",
    weight: "300g",
    pieces: "5",
    breast: "100% from chicken breast",
  },
  {
    id: "buffalo-fillet",
    name: "Buffalo Chicken Fillet",
    short: "Buffalo fillet",
    file: "/products/buffalo-fillet.webp",
    w: 713,
    h: 760,
    accent: "#8D181B",
    flash: "Born wild",
    protein: "27g",
    weight: "350g",
    pieces: "2",
    breast: "100% from chicken breast",
  },
];

// Fine grain over the whole panel — keeps the large navy field from reading flat.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.42'/%3E%3C/svg%3E\")";

export default function Hero2() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [seen, setSeen] = useState<Set<string>>(() => new Set([PACKS[0].id]));
  const [engaged, setEngaged] = useState(false);

  const railRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = PACKS[activeIdx];

  const select = useCallback((idx: number, fromUser = true) => {
    if (fromUser) setEngaged(true);
    setActiveIdx(idx);
    setSeen((prev) => {
      if (prev.has(PACKS[idx].id)) return prev;
      const next = new Set(prev);
      next.add(PACKS[idx].id);
      return next;
    });
  }, []);

  // Auto-advance shows the breadth of the range without asking for a click, but
  // stops for good once the visitor takes over — and never runs for users who
  // asked for less motion.
  useEffect(() => {
    if (engaged) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActiveIdx((i) => {
        const next = (i + 1) % PACKS.length;
        setSeen((prev) => {
          if (prev.has(PACKS[next].id)) return prev;
          const copy = new Set(prev);
          copy.add(PACKS[next].id);
          return copy;
        });
        return next;
      });
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [engaged]);

  const onRailKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % PACKS.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + PACKS.length) % PACKS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = PACKS.length - 1;
    if (next === null) return;
    e.preventDefault();
    railRefs.current[next]?.focus();
    select(next);
  };

  return (
    <section
      id="packs"
      className="relative w-full overflow-hidden py-16 lg:py-24"
      style={{
        background: `radial-gradient(120% 100% at 15% 0%, ${NAVY} 0%, ${NAVY_DEEP} 70%)`,
        fontFamily: SYSTEM_FONT,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative w-full px-4 sm:px-8 lg:px-12 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-8 items-center">
        {/* ── Left — brand promise, stable; only the spec row answers the stage ── */}
        <div>
          <span
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ color: GOLD }}
          >
            <span className="h-px w-6" style={{ backgroundColor: `${GOLD}80` }} />
            Products of Qatar · Since 2021
          </span>

          <h2 className="mt-5 font-extrabold tracking-[-0.035em] leading-[0.92] text-[clamp(2.25rem,4.5vw,4.5rem)]">
            <span className="block whitespace-nowrap text-white">Bring home</span>
            <span className="block whitespace-nowrap" style={{ color: GOLD }}>
              the restaurant.
            </span>
          </h2>

          <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-white/60">
            Made in Doha. Sealed at peak crisp. Golden in minutes.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{ backgroundColor: GOLD, color: NAVY_DEEP }}
            >
              Order now
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#range"
              className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white/90 transition-colors duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore the range
            </a>
          </div>

          {/* Live spec readout — every figure is printed on the selected pack. */}
          <dl className="mt-10 flex items-start gap-5" aria-live="polite">
            {[
              { v: active.protein, k: "Protein", sub: "per serving" },
              { v: active.weight, k: "Net weight", sub: "per pack" },
              { v: active.pieces, k: "Pieces", sub: "per serving" },
            ].map((stat, i) => (
              <div key={stat.k} className={i > 0 ? "border-l border-white/15 pl-5" : ""}>
                <dt className="sr-only">{`${stat.k} ${stat.sub}`}</dt>
                <dd>
                  <span
                    key={`${active.id}-${stat.k}`}
                    className="spec-value block whitespace-nowrap text-[26px] font-extrabold tracking-tight tabular-nums"
                    style={{ color: GOLD }}
                  >
                    {stat.v}
                  </span>
                  <span className="mt-1 block whitespace-nowrap text-[13px] font-semibold text-white/70">
                    {stat.k}
                  </span>
                  <span className="block whitespace-nowrap text-[12px] text-white/35">
                    {stat.sub}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] text-white/40">
            <span>Halal certified</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span>Qatari product</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span>{active.breast}</span>
          </p>
        </div>

        {/* ── Right — the stage ── */}
        <div>
          <div className="relative flex h-[340px] items-center justify-center sm:h-[420px]">
            {/* Ambient light, tinted by the selected pack's own band colour. */}
            <div
              aria-hidden
              className="pointer-events-none absolute h-[300px] w-[300px] rounded-full blur-[90px] transition-colors duration-700 ease-out sm:h-[380px] sm:w-[380px]"
              style={{ backgroundColor: active.accent, opacity: 0.45 }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border sm:h-[400px] sm:w-[400px]"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}
            />

            {/* Plinth the pack stands on. */}
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[64px] h-8 w-[58%] rounded-[50%] blur-md"
              style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.6), transparent)" }}
            />

            {seen.has(active.id) &&
              PACKS.filter((p) => seen.has(p.id)).map((pack) => {
                const isActive = pack.id === active.id;
                return (
                  <div
                    key={pack.id}
                    className="absolute bottom-[70px] transition-[opacity,transform] duration-500 ease-out"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "scale(1)" : "scale(0.92)",
                      filter: isActive ? "none" : "blur(6px)",
                      zIndex: isActive ? 2 : 1,
                    }}
                  >
                    <Image
                      src={pack.file}
                      alt={isActive ? `${pack.name} — ${pack.weight} pack` : ""}
                      width={pack.w}
                      height={pack.h}
                      priority={pack.id === PACKS[0].id}
                      sizes="(max-width: 640px) 60vw, 420px"
                      className="h-[260px] w-auto sm:h-[330px]"
                      style={{ filter: "drop-shadow(0 34px 46px rgba(0,0,0,0.55))" }}
                    />
                    {/* Reflection: only the first sliver of the flip, or it reads
                        as a ghost second pack rather than a bounce of light. */}
                    <div
                      aria-hidden
                      className="absolute left-0 top-full h-[64px] w-full overflow-hidden opacity-[0.13]"
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent 78%)",
                        maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent 78%)",
                      }}
                    >
                      <Image
                        src={pack.file}
                        alt=""
                        width={pack.w}
                        height={pack.h}
                        sizes="(max-width: 640px) 60vw, 420px"
                        className="h-[260px] w-auto -scale-y-100 sm:h-[330px]"
                      />
                    </div>
                  </div>
                );
              })}

          </div>

          {/* Name plate sits below the stage so nothing crowds the pack itself. */}
          <div className="mt-1 text-center">
            <h3
              key={`${active.id}-name`}
              className="spec-value text-[20px] font-bold tracking-tight text-white sm:text-[22px]"
            >
              {active.name}
            </h3>
            {/* Height reserved, so packs without a badge don't shift the grid. */}
            <div className="mt-2 flex h-[26px] items-center justify-center">
              {active.flash && (
                <span
                  key={`${active.id}-flash`}
                  className="spec-value inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-700"
                  style={{ backgroundColor: `${active.accent}40` }}
                >
                  {active.flash}
                </span>
              )}
            </div>
          </div>

          {/* ── The collection ── a grid, not a scroller: twelve packs is the
              whole range, and seeing it complete is the point. */}
          <div
            role="tablist"
            aria-label="Perla products"
            className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-2.5"
          >
            {PACKS.map((pack, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={pack.id}
                  ref={(el) => {
                    railRefs.current[idx] = el;
                  }}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(idx)}
                  onKeyDown={(e) => onRailKeyDown(e, idx)}
                  className="group relative flex flex-col items-center gap-1.5 px-1 pb-2.5 pt-3 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2"
                  style={{
                    borderRadius: BLOB,
                    backgroundColor: isActive ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.03)",
                    boxShadow: isActive ? `inset 0 0 0 1.5px ${GOLD}` : "none",
                    // @ts-expect-error custom focus ring colour
                    "--tw-ring-color": GOLD,
                  }}
                >
                  <Image
                    src={pack.file}
                    alt=""
                    width={pack.w}
                    height={pack.h}
                    sizes="72px"
                    className="h-11 w-auto transition-transform duration-300 group-hover:scale-105"
                    style={{ opacity: isActive ? 1 : 0.5 }}
                  />
                  <span
                    className="text-center text-[10px] font-semibold leading-tight"
                    style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.45)" }}
                  >
                    {pack.short}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        /* Keyed on the pack id, so a swap replays the rise on every readout. */
        .spec-value {
          animation: specIn 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes specIn {
          from {
            opacity: 0;
            transform: translateY(6px);
            filter: blur(3px);
          }
          to {
            opacity: 1;
            transform: none;
            filter: blur(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .spec-value {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
