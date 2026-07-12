"use client";

import { useRef, useState } from "react";
import { Clock, MapPin, X } from "lucide-react";

/**
 * Left-side category cards now do something: clicking one swaps the
 * right column into a "spotlight" — a large photo, description, and a
 * couple of highlight tags for that category — using a scale + blur
 * crossfade. This reuses the same transform/blur transition language as
 * the genie effect in the ExploreRange grid below, so the interaction
 * reads as one consistent system rather than a new animation bolted on.
 *
 * Clicking the active card again (or its close button) animates back to
 * the default hero content. The wide "Ready in minutes" card is left as
 * a plain link to #range — it's informational, not a category.
 *
 * Image sources are Unsplash placeholder photography — swap the `img`
 * values for real product shots before shipping.
 */

const NAVY = "#1E3A6E";
const NAVY_DEEP = "#13233F";
const GOLD = "#D6A83A";

const BLOB = "36px 36px 36px 8px";
const BLOB_LG = "44px 44px 44px 12px";

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

interface CategoryCard {
  id: string;
  name: string;
  sub: string;
  img: string;
  description: string;
  tags: string[];
}

const categories: CategoryCard[] = [
  {
    id: "nuggets",
    name: "Nuggets",
    sub: "Crispy · breast meat",
    img: "https://images.unsplash.com/photo-1751698106460-80ed4d165984?auto=format&fit=crop&w=600&h=600&q=80",
    description:
      "Golden, crispy-breaded nuggets made from 100% breast meat — the fastest way to a crowd-pleasing plate.",
    tags: ["100% Halal", "Breast meat", "Freezer to fryer"],
  },
  {
    id: "wings",
    name: "Wings",
    sub: "Broasted · bone-in",
    img: "https://images.unsplash.com/photo-1566918214014-a3b3e0132267?auto=format&fit=crop&w=600&h=600&q=80",
    description:
      "Broasted, bone-in wings with a deep, savory crust — straight from the freezer to the fryer.",
    tags: ["100% Halal", "Bone-in", "Broasted"],
  },
  {
    id: "fillet",
    name: "Fillet",
    sub: "Pre-cut · pre-cleaned",
    img: "https://images.unsplash.com/photo-1605291581926-df4bf7ee3e89?auto=format&fit=crop&w=600&h=600&q=80",
    description:
      "Pre-cut, pre-cleaned fillets ready to season and cook — no prep, no waste.",
    tags: ["100% Halal", "Pre-cut", "Zero waste"],
  },
  {
    id: "cheese-sticks",
    name: "Cheese sticks",
    sub: "Real mozzarella core",
    img: "https://images.unsplash.com/photo-1734774924912-dcbb467f8599?auto=format&fit=crop&w=600&h=600&q=80",
    description:
      "Breaded sticks with a real mozzarella core that pulls every time — a guaranteed appetizer favorite.",
    tags: ["100% Halal", "Real mozzarella", "Melts every time"],
  },
];

const stats = [
  { value: "15 min", label: "Avg. prep time" },
  { value: "100%", label: "Halal certified" },
  { value: "50+", label: "Menu-ready SKUs" },
];

type Phase = "idle" | "exit" | "enter";

export default function Hero() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [displayId, setDisplayId] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCategory = categories.find((c) => c.id === displayId) ?? null;

  const swapTo = (nextId: string | null) => {
    if (nextId === activeId) return;
    setActiveId(nextId);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayId(nextId);
      return;
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setPhase("exit");
    timeoutRef.current = setTimeout(() => {
      setDisplayId(nextId);
      setPhase("enter");
      timeoutRef.current = setTimeout(() => setPhase("idle"), 380);
    }, 180);
  };

  const handleCardClick = (id: string) => {
    swapTo(activeId === id ? null : id);
  };

  return (
    <section
      className="relative w-full overflow-hidden py-16 lg:py-24"
      style={{ backgroundColor: NAVY, fontFamily: SYSTEM_FONT }}
    >
      <div
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-40 blur-[2px]"
        style={{ backgroundColor: NAVY_DEEP }}
      />

      <div className="relative w-full px-4 sm:px-8 lg:px-12 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
        {/* ── Left — clickable category grid ── */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {categories.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                onClick={() => handleCardClick(cat.id)}
                aria-pressed={isActive}
                className="group bg-white p-6 flex flex-col items-start text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{
                  borderRadius: BLOB,
                  boxShadow: isActive ? `0 0 0 3px ${GOLD}` : "none",
                  // @ts-ignore custom focus ring color
                  "--tw-ring-color": GOLD,
                }}
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-4 ring-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.25)]">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-lg font-bold tracking-tight" style={{ color: NAVY }}>
                  {cat.name}
                </h3>
                <p className="text-sm text-black/50 mt-0.5">{cat.sub}</p>
              </button>
            );
          })}

          <a
            href="#range"
            className="group col-span-2 bg-white p-6 flex items-center gap-4 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              borderRadius: BLOB,
              // @ts-ignore custom focus ring color
              "--tw-ring-color": GOLD,
            }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${GOLD}33` }}
            >
              <Clock className="w-6 h-6" style={{ color: NAVY }} strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight" style={{ color: NAVY }}>
                Ready in minutes
              </h3>
              <p className="text-sm text-black/50 mt-0.5">
                From freezer to plate, every product
              </p>
            </div>
          </a>
        </div>

        {/* ── Right — default hero content, replaced by a spotlight on card click ── */}
        <div
          className={
            (phase === "exit" ? "spotlight-exit" : "") +
            (phase === "enter" ? " spotlight-enter" : "")
          }
        >
          {activeCategory ? (
            <div>
              <button
                onClick={() => swapTo(null)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/60 hover:text-white transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                <X className="w-4 h-4" />
                Back to overview
              </button>

              <div className="flex flex-col sm:flex-row gap-6 sm:items-center mb-6">
                <div
                  className="w-full sm:w-40 h-48 sm:h-40 shrink-0 overflow-hidden"
                  style={{ borderRadius: BLOB_LG }}
                >
                  <img
                    src={activeCategory.img}
                    alt={activeCategory.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
                    {activeCategory.name}
                  </h2>
                  <p className="text-white/70 leading-relaxed">
                    {activeCategory.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {activeCategory.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: `${NAVY_DEEP}CC`, color: GOLD }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="#range"
                className="inline-flex items-center px-7 py-3.5 rounded-full text-sm font-bold transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{ backgroundColor: GOLD, color: NAVY_DEEP }}
              >
                View full range
              </a>
            </div>
          ) : (
            <div>
              <span
                className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide mb-6"
                style={{ backgroundColor: `${NAVY_DEEP}CC`, color: GOLD }}
              >
                100% Halal · Frozen Fresh
              </span>

              <h1 className="font-extrabold tracking-tight leading-[1.05] text-4xl sm:text-5xl lg:text-6xl mb-6">
                <span className="block text-white">Real flavor,</span>
                <span className="block" style={{ color: GOLD }}>
                  real fast.
                </span>
              </h1>

              <p className="text-white/70 text-lg leading-relaxed max-w-lg mb-8">
                Perla brings restaurant-quality chicken and cheese products
                to your kitchen — pre-cut, pre-cleaned, and ready to cook in
                minutes.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#range"
                  className="inline-flex items-center px-7 py-3.5 rounded-full text-sm font-bold transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  style={{ backgroundColor: GOLD, color: NAVY_DEEP }}
                >
                  Explore products
                </a>
                <a
                  href="#find-us"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white border border-white/30 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MapPin className="w-4 h-4" />
                  Find us near you
                </a>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {stats.map((stat, i) => (
                  <div key={stat.label} className={i > 0 ? "pl-8 border-l border-white/15" : ""}>
                    <div className="text-2xl font-extrabold tracking-tight" style={{ color: GOLD }}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/60 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .spotlight-exit {
          animation: spotlightExit 180ms ease forwards;
        }
        .spotlight-enter {
          animation: spotlightEnter 380ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes spotlightExit {
          0% {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: blur(0);
          }
          100% {
            opacity: 0;
            transform: scale(0.96) translateY(6px);
            filter: blur(4px);
          }
        }
        @keyframes spotlightEnter {
          0% {
            opacity: 0;
            transform: scale(0.96) translateY(6px);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: blur(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .spotlight-exit,
          .spotlight-enter {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}