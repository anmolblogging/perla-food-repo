"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { categoriesData } from "../data";

/**
 * This section picks up exactly where the hero leaves off: same cream
 * background (no second hero-style block stacked underneath), navy and
 * gold pulled from the hero's own palette, and one recurring asymmetric
 * corner (soft everywhere, sharp bottom-left) used on every card, the
 * control track, and the CTA block as a single consistent signature
 * shape instead of uniform rounded rectangles.
 *
 * The product grid is flexbox, not a fixed-column grid — when the last
 * row has fewer items than a full row, they grow to fill the width
 * instead of leaving an empty grid cell behind.
 *
 * Category switches use a CSS "genie" transition: content collapses
 * upward to a point and pours back open. This is a transform + blur
 * approximation, not a true per-pixel mesh warp.
 *
 * The browsing UI below (header, category tabs, product cards) is currently
 * hidden — Products already carries a per-category way into the range, so this
 * was a second pass at the same job. Only the wholesale CTA still renders.
 * Flip SHOW_RANGE_BROWSER to restore it.
 */

/** Header + category tabs + product grid. The CTA block renders regardless. */
const SHOW_RANGE_BROWSER = false;

interface RangeItem {
  name: string;
  sub: string;
}

interface RangeCategory {
  id: string;
  label: string;
  items: RangeItem[];
}

const DATA = categoriesData as RangeCategory[];

const NAVY = "#00538B";
const NAVY_DEEP = "#0C3057";
const GOLD = "#F9B418";
const CREAM = "#FFFFFF";
const INK = "#0C3057";

// One radius value, reused everywhere, is the section's signature shape.
const BLOB = "36px 36px 36px 8px";
const BLOB_LG = "48px 48px 48px 12px";

const SYSTEM_FONT =
  "'Poppins', sans-serif";

type Phase = "idle" | "exit" | "enter";

export default function ExploreRange() {
  const [selectedId, setSelectedId] = useState<string>(DATA[0]?.id ?? "");
  const [displayId, setDisplayId] = useState<string>(DATA[0]?.id ?? "");
  const [phase, setPhase] = useState<Phase>("idle");
  const [revealed, setRevealed] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentIndex = Math.max(0, DATA.findIndex((c) => c.id === displayId));
  const currentCategory = DATA[currentIndex] || DATA[0];

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const selectCategory = (id: string) => {
    if (id === selectedId || phase !== "idle") return;
    setSelectedId(id);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayId(id);
      return;
    }

    setPhase("exit");
    timeoutRef.current = setTimeout(() => {
      setDisplayId(id);
      setPhase("enter");
      timeoutRef.current = setTimeout(() => setPhase("idle"), 420);
    }, 200);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % DATA.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + DATA.length) % DATA.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = DATA.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      tabRefs.current[nextIdx]?.focus();
      selectCategory(DATA[nextIdx].id);
    }
  };

  return (
    <section
      className="w-full bg-white"
      style={{ padding: "clamp(8px, 1.1vw, 14px)", paddingTop: 0 }}
    >
      <div
        ref={sectionRef}
        className={
          "w-full pb-14 transition-opacity duration-700 ease-out rounded-[32px]" +
          (revealed ? " opacity-100" : " opacity-0")
        }
        style={{ backgroundColor: CREAM, fontFamily: SYSTEM_FONT }}
      >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        {SHOW_RANGE_BROWSER && (
        <>
        {/* ── Compact header row — no second hero block, just continues the cream ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide mb-4"
              style={{ backgroundColor: GOLD, color: NAVY_DEEP }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: NAVY_DEEP }} />
              The Range
            </span>
            <h2 className=" text-3xl md:text-5xl font-normal text-[#0C3057] tracking-tight leading-[1.1] mb-6 max-w-lg">
              Crafted to a <span className="font-bold text-[#F9B418]">higher standard.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed max-w-sm" style={{ color: `${INK}99` }}>
            From crispy breaded bites to ready-to-grill classics — every cut
            in our range, made the same careful way.
          </p>
        </div>

        {/* ── Segmented control ── */}
        <div className="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div
            role="tablist"
            aria-label="Product categories"
            className="inline-flex gap-1 p-1 bg-white/70 w-max"
            style={{ borderRadius: BLOB }}
          >
            {DATA.map((cat, idx) => {
              const isActive = cat.id === selectedId;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectCategory(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  disabled={phase !== "idle"}
                  className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    backgroundColor: isActive ? NAVY : "transparent",
                    color: isActive ? "#fff" : `${NAVY}99`,
                    // @ts-expect-error custom focus ring color
                    "--tw-ring-color": NAVY,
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

        {/* ── Category label ── */}
        <p
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] mb-5 px-1"
          style={{ color: `${INK}66` }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GOLD }} />
          {currentCategory.label}
        </p>

        {/* ── Product row — flexbox, so a short last row fills width instead of leaving a gap ── */}
        <div
          role="tabpanel"
          aria-live="polite"
          className={
            "flex flex-wrap gap-5" +
            (phase === "exit" ? " genie-exit" : "") +
            (phase === "enter" ? " genie-enter" : "")
          }
        >
          {currentCategory.items.map((item) => (
            <div
              key={item.name}
              className="flex-1 min-w-65 bg-white p-7 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-18px_rgba(30,58,110,0.25)] transition-all duration-300"
              style={{ borderRadius: BLOB }}
            >
              <div>
                <h3 className="text-[19px] font-bold tracking-tight mb-2" style={{ color: INK }}>
                  {item.name}
                </h3>
                <p className="text-[15px] leading-relaxed line-clamp-3" style={{ color: `${INK}8C` }}>
                  {item.sub}
                </p>
              </div>

              <div
                className="flex items-center justify-between pt-6 mt-6 border-t"
                style={{ borderColor: `${INK}14` }}
              >
                <span className="text-xs" style={{ color: `${INK}66` }}>
                  100% Halal
                </span>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-0.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded"
                  style={{
                    color: NAVY,
                    // @ts-expect-error custom focus ring color
                    "--tw-ring-color": NAVY,
                  }}
                >
                  Learn more
                  <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
        </>
        )}

        {/* ── CTA block ── */}
        <div
          className="px-8 py-10 sm:px-12 sm:py-12 flex flex-col sm:flex-row items-center justify-between gap-8 text-center sm:text-left"
          style={{ backgroundColor: NAVY_DEEP, borderRadius: BLOB_LG }}
        >
          <div>
            <h4 className="text-white text-2xl font-bold tracking-tight mb-2">
              Need custom cuts or bulk packaging?
            </h4>
            <p className="text-white/60 text-base">
              Our team supports institutional and wholesale orders.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            style={{ backgroundColor: GOLD, color: NAVY_DEEP }}
          >
            Contact Support
          </a>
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
        .genie-exit {
          transform-origin: top center;
          animation: genieExit 200ms cubic-bezier(0.55, 0.06, 0.68, 0.19) forwards;
        }
        .genie-enter {
          transform-origin: top center;
          animation: genieEnter 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes genieExit {
          0% {
            opacity: 1;
            transform: scaleY(1) scaleX(1) translateY(0);
            filter: blur(0);
          }
          100% {
            opacity: 0;
            transform: scaleY(0.04) scaleX(0.35) translateY(-24px);
            filter: blur(8px);
          }
        }
        @keyframes genieEnter {
          0% {
            opacity: 0;
            transform: scaleY(0.04) scaleX(0.35) translateY(-24px);
            filter: blur(8px);
          }
          65% {
            opacity: 1;
            transform: scaleY(1.04) scaleX(1.01) translateY(3px);
            filter: blur(0);
          }
          100% {
            transform: scaleY(1) scaleX(1) translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .genie-exit,
          .genie-enter {
            animation: none !important;
          }
        }
      `}</style>
      </div>
    </section>
  );
}