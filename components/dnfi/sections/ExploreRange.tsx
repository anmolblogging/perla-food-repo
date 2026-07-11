"use client";

import { useState, useTransition } from "react";
import {
  Layers,
  Award,
  ShoppingBag,
  Flame,
  Sparkles,
  Utensils,
  ArrowUpRight,
  BadgeCheck,
} from "lucide-react";
import { categoriesData } from "../data";

// Map category IDs to appropriate Lucide icons
const categoryIcons: Record<string, any> = {
  bites: Flame,
  nuggets: Sparkles,
  fillets: Layers,
  classics: Utensils,
  cheese: Award,
  marinated: ShoppingBag,
};

const NAVY = "#0F3C6D";
const GOLD = "#FFBA00";
const MAROON = "#6E1F30";

export default function ExploreRange() {
  const [selectedId, setSelectedId] = useState<string>("bites");
  const [, startTransition] = useTransition();

  const handleSelect = (id: string) => {
    if (id === selectedId) return;
    startTransition(() => setSelectedId(id));
  };

  const currentCategory =
    categoriesData.find((c) => c.id === selectedId) || categoriesData[0];

  return (
    <section
      id="range"
      className="w-full py-24 lg:py-32 font-sans antialiased"
      style={{ backgroundColor: NAVY }}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* ── Header ── */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: GOLD }}
          >
            Our Selection
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1] mb-4">
            Crafted to a higher standard
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            From crispy breaded bites to ready-to-grill classics — explore
            our complete processed meat range.
          </p>
          <div
            className="w-12 h-[3px] rounded-full mx-auto mt-8"
            style={{ background: `linear-gradient(90deg, ${GOLD}, #fff)` }}
          />
        </div>

        {/* ── Mobile Category Selector (pill tabs, hidden on lg+) ── */}
        <div className="lg:hidden mb-10 -mx-6 px-6 overflow-x-auto no-scrollbar">
          <div className="flex justify-start gap-2 w-max">
            {categoriesData.map((cat) => {
              const Icon = categoryIcons[cat.id] || ShoppingBag;
              const isActive = cat.id === selectedId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleSelect(cat.id)}
                  aria-pressed={isActive}
                  className="flex items-center gap-2 shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
                  style={
                    isActive
                      ? { backgroundColor: "#fff", color: NAVY }
                      : { backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)" }
                  }
                >
                  <Icon
                    className="w-4 h-4"
                    strokeWidth={1.75}
                    style={{ color: isActive ? MAROON : GOLD }}
                  />
                  {cat.label}
                  <span
                    className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full"
                    style={
                      isActive
                        ? { backgroundColor: "rgba(15,60,109,0.1)" }
                        : { backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }
                    }
                  >
                    {cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Sidebar (left) + Content (right) ── */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Sidebar — desktop only */}
          <aside className="hidden lg:block lg:w-64 shrink-0">
            <div className="lg:sticky lg:top-32 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40 px-4 mb-3">
                Categories
              </p>
              {categoriesData.map((cat) => {
                const Icon = categoryIcons[cat.id] || ShoppingBag;
                const isActive = cat.id === selectedId;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelect(cat.id)}
                    aria-pressed={isActive}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 relative"
                    style={{
                      backgroundColor: isActive ? "rgba(255,255,255,0.08)" : "transparent",
                    }}
                  >
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] rounded-full transition-all duration-200"
                      style={{
                        height: isActive ? "60%" : "0%",
                        backgroundColor: GOLD,
                      }}
                    />
                    <Icon
                      className="w-[18px] h-[18px] shrink-0"
                      strokeWidth={1.75}
                      style={{ color: isActive ? GOLD : "rgba(255,255,255,0.4)" }}
                    />
                    <span
                      className="text-[15px] font-medium tracking-tight flex-1"
                      style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.6)" }}
                    >
                      {cat.label}
                    </span>
                    <span
                      className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: isActive ? "rgba(255,186,0,0.15)" : "rgba(255,255,255,0.06)",
                        color: isActive ? GOLD : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {cat.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Content — product grid */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between mb-6 pb-4 border-b border-white/10">
              <h3 className="text-xl font-semibold tracking-tight text-white">
                {currentCategory.label}
              </h3>
              <span className="text-sm text-white/40">
                {currentCategory.items.length} products
              </span>
            </div>

            <div
              key={selectedId}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in"
            >
              {currentCategory.items.map((item) => {
                const Icon = categoryIcons[currentCategory.id] || ShoppingBag;
                return (
                  <div
                    key={item.name}
                    className="group relative flex flex-col justify-between rounded-3xl p-8 bg-white/[0.04] border border-white/10 hover:border-white/20 hover:bg-white/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-all duration-300"
                  >
                    <div>
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center mb-6"
                        style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} style={{ color: GOLD }} />
                      </div>

                      <h3 className="text-lg font-semibold tracking-tight text-white mb-2">
                        {item.name}
                      </h3>
                      <p className="text-sm text-white/50 leading-relaxed mb-6 line-clamp-3">
                        {item.sub}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-white/50 mb-5">
                        <BadgeCheck className="w-3.5 h-3.5" style={{ color: GOLD }} />
                        100% Halal · Ready to cook
                      </div>

                      <div className="flex items-center justify-between pt-5 border-t border-white/10">
                        <a
                          href="#products"
                          className="text-sm font-medium text-white hover:opacity-60 transition-opacity"
                        >
                          Details
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1 text-sm font-semibold transition-opacity hover:opacity-80"
                          style={{ color: GOLD }}
                        >
                          Inquire
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Bulk / Custom Orders Strip ── */}
        <div
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl px-8 py-8 sm:px-10 sm:py-9"
          style={{ backgroundColor: GOLD }}
        >
          <div className="text-center sm:text-left">
            <h4 className="text-lg font-semibold tracking-tight mb-1" style={{ color: MAROON }}>
              Need custom cuts or bulk packaging?
            </h4>
            <p className="text-sm" style={{ color: `${MAROON}CC` }}>
              Our team supports institutional and wholesale orders.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: MAROON, color: "#fff" }}
          >
            Contact Support
            <ArrowUpRight className="w-4 h-4" />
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
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.35s ease both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}