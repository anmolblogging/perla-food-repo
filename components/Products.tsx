"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Products section displays Perla's retail packshots.
 * Clean, professional, and neat light theme matching Hero.tsx.
 */

const NAVY = "#00538B";
const NAVY_DEEP = "#0C3057";
const GOLD = "#F9B418";
const INK = "#0C3057";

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
  flash: string | null;
  protein: string;
  weight: string;
  pieces: string;
  breast: string;
  category: string;
  desc: string;
}

const CATEGORIES = [
  { id: "bites-strips", label: "Crispy Bites & Strips" },
  { id: "nuggets", label: "Nuggets & Poppers" },
  { id: "fillets", label: "Fillets & Cubes" },
  { id: "classics", label: "Ready-to-Cook Classics" },
  { id: "cheese", label: "Cheese-Stuffed Range" },
  { id: "flavored", label: "Marinated & Flavored" },
];

const PACKS: Pack[] = [
  {
    id: "nuggets",
    name: "Chicken Nuggets",
    short: "Nuggets",
    file: "/products/nuggets.webp",
    w: 612,
    h: 760,
    accent: "#00538B",
    flash: "Extra crispy",
    protein: "21g",
    weight: "750g",
    pieces: "6",
    breast: "From chicken breast",
    category: "nuggets",
    desc: "Our signature extra-crispy chicken nuggets made from tender chicken breast. A timeless classic prepared with zero artificial colorings and certified Zabiha Halal assurance.",
  },
  {
    id: "strips",
    name: "Chicken Strips",
    short: "Strips",
    file: "/products/strips.webp",
    w: 572,
    h: 760,
    accent: "#00538B",
    flash: "Extra crispy",
    protein: "36g",
    weight: "750g",
    pieces: "4",
    breast: "100% from chicken breast",
    category: "bites-strips",
    desc: "Thick-cut chicken breast strips offering an incredible crunch and robust natural flavor. Highly nutritious, high in protein, and oven-bake friendly for a lighter meal.",
  },
  {
    id: "bites",
    name: "Chicken Bites",
    short: "Bites",
    file: "/products/bites.webp",
    w: 602,
    h: 760,
    accent: "#00538B",
    flash: "Extra crispy",
    protein: "36g",
    weight: "750g",
    pieces: "6",
    breast: "100% from chicken breast",
    category: "bites-strips",
    desc: "All-natural, lightly seasoned chicken breast bites highlighting our premium meat quality. A versatile product ready to be tossed in your favorite homemade sauces.",
  },
  {
    id: "popcorn",
    name: "Chicken Popcorn",
    short: "Popcorn",
    file: "/products/popcorn.webp",
    w: 682,
    h: 760,
    accent: "#00538B",
    flash: "Extra crispy",
    protein: "20g",
    weight: "750g",
    pieces: "15",
    breast: "From chicken breast",
    category: "bites-strips",
    desc: "Fun, bite-sized chicken popcorn poppers with a light and crunchy breadcrumb coating. The ultimate snack for family movie nights, school lunches, or party hosting.",
  },
  {
    id: "fries",
    name: "Chicken Fries",
    short: "Fries",
    file: "/products/fries.webp",
    w: 602,
    h: 760,
    accent: "#00538B",
    flash: "Extra crispy",
    protein: "17g",
    weight: "750g",
    pieces: "10",
    breast: "From chicken breast",
    category: "bites-strips",
    desc: "Skinny, fun-shaped chicken breast fries designed for maximum crunch and dipping. Perfectly spiced and portioned, making them a fun side dish or quick afternoon bite.",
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
    category: "cheese",
    desc: "Long, tender strips of chicken breast layered with melted cheese inside a crispy golden coating. Ideal for making premium wraps, sliders, or sharing platters.",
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
    category: "cheese",
    desc: "Golden, crispy breast bites featuring a delicious cheese core that melts beautifully upon cooking. A kid-friendly snack that goes from freezer to table in minutes.",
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
    category: "cheese",
    desc: "Premium chicken breast bites stuffed with a creamy blend of real cheddar cheese and diced jalapeño peppers. Rich, mildly spicy, and packed with high protein value.",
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
    category: "flavored",
    desc: "Juicy chicken breast strips seasoned with roasted garlic, cracked black pepper, and garden herbs. Mild, savory flavor profile designed for the whole family to enjoy.",
  },
  {
    id: "peri-peri",
    name: "Peri Peri Chicken Bites",
    short: "Peri peri",
    file: "/products/peri-peri-bites.webp",
    w: 760,
    h: 743,
    accent: "#00538B",
    flash: "Very peri",
    protein: "31g",
    weight: "300g",
    pieces: "5",
    breast: "100% from chicken breast",
    category: "flavored",
    desc: "Tender, hand-cut chicken breast bites coated in our signature peri peri breadcrumbs. Zesty citrus notes paired with a bold chili kick, perfect for quick air-frying.",
  },
  {
    id: "buffalo-bites",
    name: "Buffalo Chicken Bites",
    short: "Buffalo bites",
    file: "/products/buffalo-bites.webp",
    w: 760,
    h: 743,
    accent: "#0C3057",
    flash: "Born wild",
    protein: "30g",
    weight: "300g",
    pieces: "5",
    breast: "100% from chicken breast",
    category: "flavored",
    desc: "Spicy, bite-sized chicken breast bites tossed in a tangy American-style buffalo crumb. Delivers a slow, satisfying heat and crisp exterior. Best served with cool ranch dip.",
  },
  {
    id: "buffalo-fillet",
    name: "Buffalo Chicken Fillet",
    short: "Buffalo fillet",
    file: "/products/buffalo-fillet.webp",
    w: 713,
    h: 760,
    accent: "#0C3057",
    flash: "Born wild",
    protein: "27g",
    weight: "350g",
    pieces: "2",
    breast: "100% from chicken breast",
    category: "fillets",
    desc: "Thick, premium chicken breast fillets infused with our wild buffalo spice recipe. Specially sized and shaped to build the ultimate restaurant-style hot chicken burger at home.",
  },
];

export default function Products() {
  const [selectedCat, setSelectedCat] = useState("bites-strips");
  const [activeIdx, setActiveIdx] = useState(0);
  const [seen, setSeen] = useState<Set<string>>(() => new Set([PACKS[0].id]));
  const [engaged, setEngaged] = useState(false);

  const railRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Get packs belonging to the active category
  const filteredPacks = PACKS.filter((p) => p.category === selectedCat);

  // Safely grab the currently active pack from the filtered subset
  const active = filteredPacks[activeIdx] || filteredPacks[0] || PACKS[0];

  const select = useCallback((idx: number, fromUser = true) => {
    if (fromUser) setEngaged(true);
    setActiveIdx(idx);
    const targetPack = filteredPacks[idx] || filteredPacks[0] || PACKS[0];
    setSeen((prev) => {
      if (prev.has(targetPack.id)) return prev;
      const next = new Set(prev);
      next.add(targetPack.id);
      return next;
    });
  }, [filteredPacks]);

  const selectCategory = (catId: string) => {
    setSelectedCat(catId);
    setActiveIdx(0);
    const catPacks = PACKS.filter((p) => p.category === catId);
    if (catPacks.length > 0) {
      setSeen((prev) => {
        const next = new Set(prev);
        next.add(catPacks[0].id);
        return next;
      });
    }
  };

  useEffect(() => {
    if (engaged) return;
    if (filteredPacks.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActiveIdx((i) => {
        const next = (i + 1) % filteredPacks.length;
        const targetPack = filteredPacks[next];
        if (targetPack) {
          setSeen((prev) => {
            if (prev.has(targetPack.id)) return prev;
            const copy = new Set(prev);
            copy.add(targetPack.id);
            return copy;
          });
        }
        return next;
      });
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [engaged, filteredPacks]);

  const onRailKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % filteredPacks.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + filteredPacks.length) % filteredPacks.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = filteredPacks.length - 1;
    if (next === null) return;
    e.preventDefault();
    railRefs.current[next]?.focus();
    select(next);
  };

  return (
    <section
      id="products-range"
      className="relative w-full bg-white"
      style={{ padding: "clamp(8px, 1.1vw, 14px)" }}
    >
      <div
        className="relative w-full overflow-hidden rounded-[32px] bg-white pt-8 pb-16 lg:pt-12 lg:pb-24"
      >
      <div className="relative w-full px-4 sm:px-8 lg:px-12">
        {/* ── Segmented Control / Toggle Button Category Selector ── */}
        <div className="mb-12 flex justify-center overflow-x-auto no-scrollbar py-2">
          <div
            role="tablist"
            aria-label="Product categories"
            className="inline-flex gap-1 p-1.5 bg-slate-100 w-max shadow-sm"
            style={{ borderRadius: "9999px" }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === selectedCat;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectCategory(cat.id)}
                  className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    backgroundColor: isActive ? INK : "transparent",
                    color: isActive ? "#fff" : "rgba(12, 48, 87, 0.65)",
                    boxShadow: isActive ? "0 4px 10px rgba(12, 48, 87, 0.15)" : "none",
                    // @ts-expect-error custom focus ring color
                    "--tw-ring-color": INK,
                  }}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GOLD }} />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Main Layout Grid ── */}
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-12 items-center">
          {/* ── Left — brand promise, stable; only the spec row answers the stage ── */}
          <div className="flex flex-col justify-center">
            <span
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]"
              style={{ color: GOLD }}
            >
              <span className="h-px w-6" style={{ backgroundColor: `${GOLD}80` }} />
              Products of Qatar · Since 2021
            </span>

            <h2 className="mt-5 font-extrabold tracking-[-0.035em] leading-[0.92] text-[clamp(2.25rem,4.5vw,4.5rem)]">
              <span className="block whitespace-nowrap text-[#0C3057]">Bring home</span>
              <span className="block whitespace-nowrap" style={{ color: GOLD }}>
                the restaurant.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-[16px] sm:text-[17px] leading-relaxed text-slate-600">
              Made in Doha. Sealed at peak crisp. Golden in minutes.
            </p>

            <div className="mt-8">
              <a
                href="#range"
                className="inline-flex items-center rounded-full bg-[#0C3057] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0C3057]/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3057]"
              >
                Explore the range
              </a>
            </div>

            <p className="mt-8 text-xs sm:text-sm leading-relaxed text-slate-500 max-w-sm font-light">
              {active.desc}
            </p>

            {/* Live spec readout — structured in a neat grid */}
            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-slate-100 py-6" aria-live="polite">
              {[
                { v: active.protein, k: "Protein", sub: "per serving" },
                { v: active.weight, k: "Net weight", sub: "per pack" },
                { v: active.pieces, k: "Pieces", sub: "per serving" },
              ].map((stat, i) => (
                <div key={stat.k} className="text-center sm:text-left">
                  <dt className="sr-only">{`${stat.k} ${stat.sub}`}</dt>
                  <dd>
                    <span
                      key={`${active.id}-${stat.k}`}
                      className="spec-value block whitespace-nowrap text-[24px] sm:text-[28px] font-extrabold tracking-tight tabular-nums"
                      style={{ color: GOLD }}
                    >
                      {stat.v}
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-[13px] font-semibold text-slate-800">
                      {stat.k}
                    </span>
                    <span className="block whitespace-nowrap text-[11px] text-slate-400">
                      {stat.sub}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-2 text-[12px] text-slate-500">
              <span>Halal certified</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>Qatari product</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>{active.breast}</span>
            </p>
          </div>

          {/* ── Right — the structured showcase card ── */}
          <div className="relative bg-slate-50/50 border border-slate-100 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm">
            {filteredPacks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[380px] sm:h-[460px] bg-white/50 rounded-2xl border border-dashed border-slate-200">
                <span className="text-sm font-semibold text-[#0C3057]">Range Coming Soon</span>
                <span className="text-xs text-slate-500 mt-1">We are prepping the best taste for you!</span>
              </div>
            ) : (
              <>
                <div className="relative flex h-[300px] items-center justify-center sm:h-[360px] overflow-hidden">
                  {/* Ambient light, tinted by the selected pack's own band colour. */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute h-[260px] w-[260px] rounded-full blur-[80px] transition-colors duration-700 ease-out sm:h-[320px] sm:w-[320px]"
                    style={{ backgroundColor: active.accent, opacity: 0.12 }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute h-[260px] w-[260px] rounded-full border sm:h-[340px] sm:w-[340px]"
                    style={{ borderColor: "rgba(0,0,0,0.04)" }}
                  />

                  {/* Plinth the pack stands on. */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute bottom-[44px] h-6 w-[50%] rounded-[50%] blur-md"
                    style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.18), transparent)" }}
                  />

                  {seen.has(active.id) &&
                    filteredPacks.filter((p) => seen.has(p.id)).map((pack) => {
                      const isActive = pack.id === active.id;
                      return (
                        <div
                          key={pack.id}
                          className="absolute bottom-[50px] transition-all duration-700"
                          style={{
                            opacity: isActive ? 1 : 0,
                            transform: isActive
                              ? "translateY(0) scale(1) rotate(0deg)"
                              : "translateY(160px) scale(0.15) rotate(12deg)",
                            filter: isActive ? "none" : "blur(12px)",
                            zIndex: isActive ? 2 : 1,
                            pointerEvents: isActive ? "auto" : "none",
                            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                          }}
                        >
                          <Image
                            src={pack.file}
                            alt={isActive ? `${pack.name} — ${pack.weight} pack` : ""}
                            width={pack.w}
                            height={pack.h}
                            priority={pack.id === filteredPacks[0].id}
                            sizes="(max-width: 640px) 50vw, 360px"
                            className="h-[220px] w-auto sm:h-[280px]"
                            style={{ filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.35))" }}
                          />
                          {/* Reflection: only the first sliver of the flip */}
                          <div
                            aria-hidden
                            className="absolute left-0 top-full h-[50px] w-full overflow-hidden opacity-[0.08]"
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
                              sizes="(max-width: 640px) 50vw, 360px"
                              className="h-[220px] w-auto -scale-y-100 sm:h-[280px]"
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>

                {/* Name plate sits below the stage */}
                <div className="mt-4 text-center">
                  <h3
                    key={`${active.id}-name`}
                    className="spec-value text-[20px] font-bold tracking-tight text-slate-900 sm:text-[22px]"
                  >
                    {active.name}
                  </h3>
                  {/* Height reserved, so packs without a badge don't shift the grid. */}
                  <div className="mt-2 flex h-[26px] items-center justify-center">
                    {active.flash && (
                      <span
                        key={`${active.id}-flash`}
                        className="spec-value inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors duration-700"
                        style={{ backgroundColor: `${active.accent}12`, color: active.accent }}
                      >
                        {active.flash}
                      </span>
                    )}
                  </div>
                </div>

                {/* ── Center aligned, flexwrap collection pills to avoid distortion ── */}
                <div
                  role="tablist"
                  aria-label="Perla products"
                  className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3"
                >
                  {filteredPacks.map((pack, idx) => {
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
                        className="group relative flex items-center gap-2 px-3.5 py-1.5 bg-white border rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                        style={{
                          borderColor: isActive ? INK : "#E2E8F0",
                          boxShadow: isActive ? "0 4px 12px rgba(12, 48, 87, 0.06)" : "none",
                          // @ts-expect-error custom focus ring color
                          "--tw-ring-color": GOLD,
                        }}
                      >
                        <div className="relative h-8 w-8 flex items-center justify-center">
                          <Image
                            src={pack.file}
                            alt=""
                            width={pack.w}
                            height={pack.h}
                            sizes="32px"
                            className="h-7 w-auto transition-transform duration-300 group-hover:scale-110 object-contain"
                            style={{ filter: isActive ? "drop-shadow(0 2px 4px rgba(0,0,0,0.15))" : "none", opacity: isActive ? 1 : 0.6 }}
                          />
                        </div>
                        <span
                          className="text-[11px] font-bold tracking-tight whitespace-nowrap transition-colors duration-300"
                          style={{ color: isActive ? INK : "#64748B" }}
                        >
                          {pack.short}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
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
      </div>
    </section>
  );
}
