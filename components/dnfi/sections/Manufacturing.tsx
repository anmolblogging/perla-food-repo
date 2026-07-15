"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollReveal, prefersReducedMotion } from "../util";
import { mfgStepsData } from "../data";

const DWELL_MS = 2600;

/**
 * The facility card as a live schematic of the line the copy describes: four
 * stations on a rail, a gold carrier running them, and the active station lit.
 * Replaces a static ✦ that stood in for a "production-floor-map".
 */
const STAGE_DETAILS = [
  {
    tag: "01 · raw intake",
    title: "100% Zabiha Halal Poultry",
    desc: "Strict raw material selection. Every batch is hand-inspected at raw docks, ensuring optimal chilling temperatures and certified Zabiha credentials before preparation.",
    checks: ["Zero Hormones", "Grade-A Breast Meat", "Halal Certified", "Safe Cold Intake"]
  },
  {
    tag: "02 · flavor blend",
    title: "Chef-Crafted Seasoning",
    desc: "Pure spices and ingredients—smoked paprika, garlic, ground white pepper, and sea salt—mixed carefully to keep recipes consistent and breast cuts juicy.",
    checks: ["Natural Ingredients", "Precise Blend Ratios", "No Artificial Colors", "Flavor Lock"]
  },
  {
    tag: "03 · coating",
    title: "Restaurant-Grade Breading",
    desc: "Crispy fine breadcrumbs layered evenly over chicken pieces, then par-cooked for seconds to lock the crust structure so it crisps perfectly in ovens, air-fryers, or fryers.",
    checks: ["Uniform Crust", "Air-Fryer Friendly", "Flash Par-Cooked", "Optimal Core Hold"]
  },
  {
    tag: "04 · flash preservation",
    title: "Blast Freezing at -35°C",
    desc: "Flash blast-freezing locks cellular moisture, flavor, and texture instantly, preserving nutrition without artificial preservatives before loading into the cold chain.",
    checks: ["Freshness Locked", "No Preservatives", "Sealed Retail Bags", "Unbroken Cold Chain"]
  }
];

function LineSchematic({ active }: { active: number }) {
  const currentDetails = STAGE_DETAILS[active] || STAGE_DETAILS[0];

  return (
    <div className="relative aspect-[5/4] rounded-3xl overflow-hidden bg-[#E6F0FA] border border-[#B9D7F2]/60 p-6 sm:p-8 flex flex-col justify-between shadow-lg shadow-[#D0E4F7]/40">
      {/* Light sheen overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />

      {/* Header bar */}
      <div className="flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold  tracking-wider text-[#00538B] uppercase">
            PERLA STANDARDS
          </span>
        </div>
        <span className="text-[10px]  tracking-wider text-[#00538B]/50 uppercase">
          BATCH CONTROL
        </span>
      </div>

      {/* Main progress bar stage */}
      <div className="relative z-10 my-3 w-full">
        {/* The rail. Stations sit on it; the progress line fills it. */}
        <div className="relative py-2">
          {/* Base rail background line */}
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-white/60 rounded-full" />

          {/* Active progress fill line */}
          <div
            className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#00538B] rounded-full transition-all duration-700 ease-out"
            style={{ width: `${active * 33.33}%` }}
          />

          <div className="relative flex justify-between items-center">
            {mfgStepsData.map((step, i) => {
              const live = i === active;
              return (
                <div key={step.num} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold  transition-all duration-500 border-2 ${live
                      ? "bg-[#00538B] text-white border-[#00538B] shadow-md shadow-[#00538B]/20 scale-110"
                      : "bg-white text-[#00538B]/60 border-[#B9D7F2]/40"
                      }`}
                  >
                    {step.num}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Culinary Stage Details Panel */}
      <div className="bg-white border border-[#B9D7F2]/30 rounded-2xl p-4 sm:p-5 shadow-sm relative z-10 flex flex-col gap-3">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#00538B] ">
              {currentDetails.tag}
            </span>
            <span className="text-[9px]  text-slate-400 uppercase">
              active step
            </span>
          </div>
          <h4 className="text-sm font-bold text-[#0C3057] mb-1.5 transition-colors duration-300">
            {currentDetails.title}
          </h4>
          <p className="text-[11px] leading-relaxed text-slate-500 transition-all duration-300">
            {currentDetails.desc}
          </p>
        </div>

        <div className="h-px bg-slate-100 w-full" />

        <div className="flex flex-wrap gap-1.5">
          {currentDetails.checks.map((check) => (
            <span
              key={check}
              className="inline-flex items-center bg-[#E6F0FA]/60 border border-[#B9D7F2]/30 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#00538B]"
            >
              {check}
            </span>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="border-t border-[#B9D7F2]/40 pt-4 flex justify-between items-center text-[10px] text-[#00538B]/50 font-bold tracking-wider relative z-10">
        <span>EST. 2021 · DOHA, QATAR</span>
        <span className="text-[#00538B] text-[9px]">100% NATURAL</span>
      </div>
    </div>
  );
}

export default function Manufacturing() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Walk the line only while it's on screen. Reduced motion holds station 01
  // rather than cycling, so the schematic still reads as a line with a live
  // stage — it just doesn't move on its own.
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const t = setInterval(() => setActive((a) => (a + 1) % mfgStepsData.length), DWELL_MS);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <section id="manufacturing" ref={ref} className="w-full bg-white" style={{ padding: "clamp(8px, 1.1vw, 14px)", paddingTop: 0 }}>
      <div className="w-full bg-[#FFFFFF] py-24 md:py-32 relative overflow-hidden  rounded-[32px]">
        {/* Watermark, matching the other sections' Arabic ghost type. */}
        <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-[#00538B]/[0.015] leading-none z-0">
          التصنيع
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
            {/* Left Column: Intro and Compact 2x2 Steps Grid */}
            <div className="lg:h-full lg:flex lg:flex-col lg:justify-between lg:gap-6">
              <ScrollReveal>
                <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#00538B] block mb-2 uppercase">
                  MANUFACTURING · التصنيع
                </span>
                <h2 className=" text-3xl md:text-5xl font-normal text-[#0C3057] tracking-tight leading-[1.1] mb-6">
                  Precision on the line, <span className="font-bold text-[#F9B418]">care in every batch.</span>
                </h2>
                <p className="text-xs md:text-sm text-[#0C3057]/70 leading-relaxed">
                  Every product moves through a single, disciplined line—monitored at each stage so the batch that reaches your freezer is identical to the one before it.
                </p>
                <span className="mt-6 block h-px w-20 bg-gradient-to-r from-[#F9B418] to-transparent" />
              </ScrollReveal>

              {/* The four steps listed in a highly compact 2x2 grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 lg:mt-0">
                {mfgStepsData.map((step, i) => {
                  const live = i === active;
                  return (
                    <ScrollReveal key={step.num} delay={i * 0.08} className="h-full">
                      <button
                        onClick={() => setActive(i)}
                        className={`group relative text-left h-full flex flex-col justify-between overflow-hidden rounded-xl p-3.5 ring-1 transition-all duration-500 hover:bg-[#FFFFFF] hover:ring-[#F9B418] hover:shadow-md ${live
                          ? "bg-[#FFFFFF] ring-[#F9B418]/70 shadow-sm"
                          : "bg-[#F2F7FA] ring-[#0C3057]/[0.05]"
                          }`}
                      >
                        {/* Progress bar for the station's dwell */}
                        <span
                          className={`absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-[#F9B418] to-[#F9B418]/30 transition-transform ease-linear ${live ? "scale-x-100" : "scale-x-0"
                            }`}
                          style={{ transitionDuration: live ? `${DWELL_MS}ms` : "300ms" }}
                        />

                        <div className="flex items-center gap-3 mb-2 w-full">
                          <span
                            className={`font-serif text-sm md:text-base font-bold tabular-nums leading-none transition-colors duration-500 ${live ? "text-[#F9B418]" : "text-[#F9B418]/70"
                              }`}
                          >
                            {step.num}
                          </span>
                          <span
                            className={`h-px flex-1 origin-left bg-gradient-to-r from-[#F9B418]/60 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 ${live ? "scale-x-100" : "scale-x-75"
                              }`}
                          />
                        </div>

                        <div>
                          <h4 className="font-bold text-xs md:text-sm text-[#0C3057] mb-1">
                            {step.title}
                          </h4>
                          <p className="text-[10px] md:text-[11px] text-[#0C3057]/70 leading-relaxed line-clamp-3">
                            {step.body}
                          </p>
                        </div>
                      </button>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Sticky Schematic Card */}
            <div className="lg:sticky lg:top-36 flex flex-col justify-center">
              <ScrollReveal delay={0.1}>
                <LineSchematic active={active} />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
