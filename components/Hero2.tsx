"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { categoriesData } from "./dnfi/data";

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

const NAVY = "#00538B";
const NAVY_DEEP = "#0C3057";
const GOLD = "#F9B418";

// The asymmetric corner used across the site — soft, with one sharp bottom-left.
const BLOB = "36px 36px 36px 8px";

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

const ROTATE_MS = 5000;

// Orbit slots. Fixed so the badge nodes never unmount — see the orbit JSX.
const MAX_BADGES = 4;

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
  /** Protein badge label. The raw breast packs print "Per 500g" rather than a
      per-serving basis, so the label can't be a shared constant. */
  proteinLabel?: string;
  /** null where the pack prints no net weight — the raw 500g breast packs show
      "500g" only as the protein basis, which is not a net-weight claim. */
  weight: string | null;
  /** null for raw breast packs: no serving-piece count is printed (you portion
      it yourself), so there is nothing to show. */
  pieces: string | null;
  /** null for raw breast packs, which print NO breast-meat claim at all — not
      even without the "100%". Absence verified on the artwork, not assumed. */
  breast: string | null;
  /** Energy per 100g, read off the pack's traffic-light strip. */
  energy: string;
  /** id from categoriesData. Drives the vertical category menu. */
  category: string;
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
    category: "nuggets",
    energy: "204cal",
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
    category: "bites",
    energy: "175cal",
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
    category: "bites",
    energy: "173cal",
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
    category: "nuggets",
    energy: "189cal",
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
    category: "bites",
    energy: "211cal",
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
    energy: "197cal",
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
    energy: "210cal",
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
    energy: "198cal",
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
    category: "marinated",
    energy: "218cal",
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
    category: "marinated",
    energy: "192cal",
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
    category: "marinated",
    energy: "221cal",
  },

  // ── Fillets & Cubes — the raw "Just Cook" breast range ──────────────
  // These print protein per 500g (not per serving), no piece count, and no
  // breast-meat claim. Nulls below are verified absences, not gaps.
  {
    id: "breast-fillet",
    name: "Chicken Breast Fillet",
    short: "Breast fillet",
    file: "/products/breast-fillet.webp",
    w: 807,
    h: 780,
    accent: "#68A040",
    flash: "Just cook",
    protein: "110g",
    proteinLabel: "Protein / 500g",
    weight: null,
    pieces: null,
    breast: null,
    category: "fillets",
    energy: "98cal",
  },
  {
    id: "breast-cubes",
    name: "Chicken Breast Cubes",
    short: "Breast cubes",
    file: "/products/breast-cubes.webp",
    w: 808,
    h: 780,
    accent: "#00A8D8",
    flash: "Just cook",
    protein: "110g",
    proteinLabel: "Protein / 500g",
    weight: null,
    pieces: null,
    breast: null,
    category: "fillets",
    energy: "98cal",
  },
  {
    id: "breast-strips",
    name: "Chicken Breast Strips",
    short: "Breast strips",
    file: "/products/breast-strips.webp",
    w: 808,
    h: 780,
    accent: "#B82860",
    flash: "Just cook",
    protein: "110g",
    proteinLabel: "Protein / 500g",
    weight: null,
    pieces: null,
    breast: null,
    category: "fillets",
    energy: "98cal",
  },
  {
    id: "tender-1kg",
    name: "Tender Chicken Breast 1kg",
    short: "Tender 1kg",
    file: "/products/tender-1kg.webp",
    w: 715,
    h: 780,
    accent: "#E06020",
    flash: "Tender & juicy",
    protein: "50g",
    weight: "1kg",
    pieces: "1",
    breast: null,
    category: "fillets",
    energy: "98cal",
  },
  {
    id: "tender-2kg",
    name: "Tender Chicken Breast 2kg",
    short: "Tender 2kg",
    file: "/products/tender-2kg.webp",
    w: 655,
    h: 780,
    accent: "#E06020",
    flash: "Tender & juicy",
    protein: "50g",
    weight: "2kg",
    pieces: "1",
    breast: null,
    category: "fillets",
    energy: "98cal",
  },

  // ── Crispy Bites & Strips — breaded fillet + the "Zingero" hot line ──
  {
    id: "fillet",
    name: "Chicken Fillet",
    short: "Fillet",
    file: "/products/fillet.webp",
    w: 658,
    h: 780,
    accent: "#E06020",
    flash: "Extra crispy",
    protein: "39g",
    weight: "750g",
    pieces: "2",
    breast: "100% from chicken breast",
    category: "bites",
    energy: "170cal",
  },
  {
    id: "hot-fillet",
    name: "Hot Chicken Fillet",
    short: "Hot fillet",
    file: "/products/hot-fillet.webp",
    w: 657,
    h: 780,
    accent: "#C82020",
    flash: "Zingero",
    protein: "39g",
    weight: "750g",
    pieces: "2",
    breast: "100% from chicken breast",
    category: "bites",
    energy: "171cal",
  },
  {
    id: "hot-strips",
    name: "Hot Chicken Strips",
    short: "Hot strips",
    file: "/products/hot-strips.webp",
    w: 657,
    h: 780,
    accent: "#C82020",
    flash: "Zingero",
    protein: "36g",
    weight: "750g",
    pieces: "4",
    breast: "100% from chicken breast",
    category: "bites",
    energy: "183cal",
  },
  {
    id: "hot-bites",
    name: "Hot Chicken Bites",
    short: "Hot bites",
    file: "/products/hot-bites.webp",
    w: 657,
    h: 780,
    accent: "#C82020",
    flash: "Zingero",
    protein: "36g",
    weight: "750g",
    pieces: "6",
    breast: "100% from chicken breast",
    category: "bites",
    energy: "173cal",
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
    category: "marinated",
    energy: "221cal",
  },
];

// Fine grain over the whole panel — keeps the large navy field from reading flat.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.42'/%3E%3C/svg%3E\")";

const packsIn = (categoryId: string) => PACKS.filter((p) => p.category === categoryId);

// The menu is derived, not hand-written: a category only appears once it has a
// real packshot behind it. That's why "Ready-to-Cook Classics" is absent — its
// items (burgers, koftas, sausages) have no pack artwork. Drop the files into
// public/products/, tag the packs, and the row appears on its own.
const CATEGORIES = categoriesData.filter((c) => packsIn(c.id).length > 0);

// The pack on stage at first paint — it carries `priority` for the LCP image.
const INITIAL_PACK = packsIn(CATEGORIES[0].id)[0];

export default function Hero2() {
  const [catId, setCatId] = useState(CATEGORIES[0].id);
  const [activeId, setActiveId] = useState(INITIAL_PACK.id);
  const [seen, setSeen] = useState<Set<string>>(() => new Set([INITIAL_PACK.id]));
  const [engaged, setEngaged] = useState(false);

  const railRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visible = packsIn(catId);
  const active = PACKS.find((p) => p.id === activeId) ?? visible[0];

  const markSeen = (id: string) =>
    setSeen((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });

  const selectPack = useCallback((id: string) => {
    setEngaged(true);
    setActiveId(id);
    markSeen(id);
  }, []);

  // Picking a category swaps the stage to that category's first pack, so the
  // right side always answers the menu immediately.
  const selectCategory = useCallback((id: string) => {
    setEngaged(true);
    setCatId(id);
    const first = packsIn(id)[0];
    if (first) {
      setActiveId(first.id);
      markSeen(first.id);
    }
  }, []);

  // Auto-advance walks the current category without asking for a click, but
  // stops for good once the visitor takes over — and never runs for users who
  // asked for less motion.
  useEffect(() => {
    if (engaged) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActiveId((prev) => {
        const list = packsIn(catId);
        const i = list.findIndex((p) => p.id === prev);
        const next = list[(i + 1) % list.length];
        markSeen(next.id);
        return next.id;
      });
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [engaged, catId]);

  const onRailKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % visible.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + visible.length) % visible.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = visible.length - 1;
    if (next === null) return;
    e.preventDefault();
    railRefs.current[next]?.focus();
    selectPack(visible[next].id);
  };

  const onMenuKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next: number | null = null;
    if (e.key === "ArrowDown") next = (idx + 1) % CATEGORIES.length;
    else if (e.key === "ArrowUp") next = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = CATEGORIES.length - 1;
    if (next === null) return;
    e.preventDefault();
    menuRefs.current[next]?.focus();
    selectCategory(CATEGORIES[next].id);
  };

  return (
    <section
      id="packs"
      className="relative w-full overflow-hidden py-10 lg:py-14"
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

      {/* items-start, not items-center: the stage column is much taller than the
          copy, so centring pushed the eyebrow ~115px down the panel. */}
      <div className="relative w-full px-4 sm:px-8 lg:px-12 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-8 items-start">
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

          {/* Category menu — replaces the old "Explore the range" button, so each
              row is a per-category way into the range rather than one generic
              link. Labels come from categoriesData so they can't drift out of
              sync with the tabs in the range section itself. */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Product categories"
            className="mt-8 max-w-sm border-t border-white/10"
          >
            {CATEGORIES.map((cat, idx) => {
              const isActive = cat.id === catId;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    menuRefs.current[idx] = el;
                  }}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectCategory(cat.id)}
                  onKeyDown={(e) => onMenuKeyDown(e, idx)}
                  className="group flex w-full items-center gap-3 border-b border-white/10 py-3 text-left text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.55)" }}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full transition-opacity duration-200 group-hover:opacity-100"
                    style={{ backgroundColor: GOLD, opacity: isActive ? 1 : 0.3 }}
                  />
                  <span
                    className={
                      "transition-transform duration-200 group-hover:translate-x-1" +
                      (isActive ? " translate-x-1" : "")
                    }
                  >
                    {cat.label}
                  </span>
                  <ChevronRight
                    className="ml-auto h-4 w-4 shrink-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-60"
                    style={{
                      opacity: isActive ? 0.6 : 0,
                      transform: isActive ? "none" : "translateX(-4px)",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* The protein / net weight / pieces readout now orbits the pack on the
              stage, so it isn't repeated here. */}
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] text-white/40">
            <span>Halal certified</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span>Qatari product</span>
            {/* The raw breast packs print no breast-meat claim at all, so there
                is nothing truthful to show here for them. */}
            {active.breast && (
              <>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span>{active.breast}</span>
              </>
            )}
          </p>
        </div>

        {/* ── Right — the stage ── */}
        <div>
          <div className="relative flex h-[380px] items-center justify-center sm:h-[460px] xl:h-[560px]">
            {/* Ambient light, tinted by the selected pack's own band colour. */}
            <div
              aria-hidden
              className="pointer-events-none absolute h-[300px] w-[300px] rounded-full blur-[90px] transition-colors duration-700 ease-out sm:h-[380px] sm:w-[380px]"
              style={{ backgroundColor: active.accent, opacity: 0.45 }}
            />

            {/* Orbit — the faint ring is now a track. Three badges ride it, one
                per printed figure. The track spins one way and each badge spins
                back at the same rate, so the numbers stay upright the whole way
                round instead of tumbling at the bottom of the circle. */}
            <div
              className="orbit orbit-track pointer-events-none absolute rounded-full border"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}
            >
              {(() => {
                // Built from what the pack actually prints. The raw breast range
                // has no net weight and no piece count, so those badges drop
                // rather than showing a blank — and the ring re-spaces itself.
                const stats = [
                  {
                    v: active.protein,
                    k: active.proteinLabel ?? "Protein",
                    full: active.proteinLabel ? "protein per 500g" : "protein per serving",
                  },
                  active.weight && {
                    v: active.weight,
                    k: "Net weight",
                    full: "net weight per pack",
                  },
                  active.pieces && {
                    v: active.pieces,
                    k: "Pieces",
                    full: "pieces per serving",
                  },
                  { v: active.energy, k: "Energy / 100g", full: "energy per 100g" },
                ].filter(Boolean) as { v: string; k: string; full: string }[];

                // Always render MAX_BADGES slots, keyed by index, and hide the
                // spares with opacity instead of unmounting them. A slot that
                // unmounts restarts its counter-spin at 0° while the track is
                // mid-rotation, which desyncs the pair and leaves the text
                // permanently tilted. Persisting the nodes keeps them in phase;
                // spacing still derives from the visible count.
                return Array.from({ length: MAX_BADGES }).map((_, i) => {
                  const stat = stats[i];
                  const angle = stat ? (i * 360) / stats.length : 0;
                  return (
                <div
                  key={i}
                  className="orbit-node"
                  aria-hidden={!stat}
                  style={
                    {
                      ["--angle" as string]: `${angle}deg`,
                      opacity: stat ? 1 : 0,
                    } as React.CSSProperties
                  }
                >
                  <div className="orbit-counter h-full w-full">
                    <div
                      className="orbit-tilt flex h-full w-full flex-col items-center justify-center rounded-full border border-white/10 text-center backdrop-blur-sm"
                      style={{ backgroundColor: `${NAVY_DEEP}D9` }}
                    >
                      <span className="sr-only">{stat ? `${stat.v} ${stat.full}` : ""}</span>
                      <span
                        aria-hidden
                        className="text-[11px] font-extrabold leading-none tracking-tight tabular-nums sm:text-[13px]"
                        style={{ color: GOLD }}
                      >
                        {stat?.v}
                      </span>
                      <span
                        aria-hidden
                        className="mt-1 px-1 text-[7px] font-semibold uppercase leading-tight tracking-wide text-white/45 sm:text-[8px]"
                      >
                        {stat?.k}
                      </span>
                    </div>
                  </div>
                </div>
                  );
                });
              })()}
            </div>

            {seen.has(active.id) &&
              PACKS.filter((p) => seen.has(p.id)).map((pack) => {
                const isActive = pack.id === active.id;
                return (
                  <div
                    key={pack.id}
                    className="absolute transition-[opacity,transform] duration-500 ease-out"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "scale(1)" : "scale(0.92)",
                      filter: isActive ? "none" : "blur(6px)",
                      zIndex: isActive ? 2 : 1,
                    }}
                  >
                    {/* Plinth rides with the pack now that the pack is centred in
                        the stage rather than pinned to its bottom. */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute left-1/2 top-full h-7 w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-md"
                      style={{
                        background: "radial-gradient(closest-side, rgba(0,0,0,0.6), transparent)",
                      }}
                    />
                    <Image
                      src={pack.file}
                      alt={isActive ? `${pack.name} — ${pack.weight} pack` : ""}
                      width={pack.w}
                      height={pack.h}
                      priority={pack.id === INITIAL_PACK.id}
                      sizes="(max-width: 640px) 60vw, 420px"
                      className="h-[220px] w-auto sm:h-[280px] xl:h-[330px]"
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
                        className="h-[220px] w-auto -scale-y-100 sm:h-[280px] xl:h-[330px]"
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

          {/* ── The collection ── only the selected category's packs. Left
              aligned rather than stretched: category sizes differ (1–3 packs),
              and stretching would resize every tile as you switch. */}
          <div
            aria-label={`${CATEGORIES.find((c) => c.id === catId)?.label} products`}
            className="mt-8 flex flex-wrap gap-2 sm:gap-2.5"
          >
            {visible.map((pack, idx) => {
              const isActive = pack.id === active.id;
              return (
                <button
                  key={pack.id}
                  ref={(el) => {
                    railRefs.current[idx] = el;
                  }}
                  aria-pressed={isActive}
                  onClick={() => selectPack(pack.id)}
                  onKeyDown={(e) => onRailKeyDown(e, idx)}
                  className="group relative flex w-[104px] flex-col items-center gap-1.5 px-1 pb-2.5 pt-3 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 sm:w-[120px]"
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
        /* --r is the orbit radius, --bs the badge diameter. The ring must clear
           the pack's half-width or the badges collide with the artwork, and the
           stage must be tall enough for --r + --bs/2 either side. */
        .orbit {
          --r: 150px;
          --bs: 46px;
          width: calc(var(--r) * 2);
          height: calc(var(--r) * 2);
        }
        @media (min-width: 640px) {
          .orbit {
            --r: 190px;
            --bs: 56px;
          }
        }
        @media (min-width: 1280px) {
          .orbit {
            --r: 230px;
            /* 78, not 72: "Energy / 100g" is the longest label and needs the
               extra width. Still clears the pack (230 - 39 = 191 > half-width). */
            --bs: 78px;
          }
        }

        /* rotate(--angle) spaces the badges round the ring; translateY lifts them
           onto the circumference. .orbit-tilt undoes that static angle and
           .orbit-counter undoes the track's spin, so the net rotation on the text
           is always zero — upright at every point of the orbit. */
        .orbit-node {
          position: absolute;
          left: 50%;
          top: 50%;
          width: var(--bs);
          height: var(--bs);
          margin-left: calc(var(--bs) / -2);
          margin-top: calc(var(--bs) / -2);
          transform: rotate(var(--angle)) translateY(calc(var(--r) * -1));
        }
        .orbit-tilt {
          transform: rotate(calc(var(--angle) * -1));
        }

        @media (prefers-reduced-motion: no-preference) {
          .orbit-track {
            animation: orbitSpin 34s linear infinite;
          }
          .orbit-counter {
            animation: orbitSpinBack 34s linear infinite;
          }
        }
        @keyframes orbitSpin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes orbitSpinBack {
          to {
            transform: rotate(-360deg);
          }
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