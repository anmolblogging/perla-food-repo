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
function LineSchematic({ active }: { active: number }) {
  return (
    <div className="relative aspect-[5/4] rounded-3xl overflow-hidden bg-[#0C3057] border border-white/10 shadow-[0_30px_60px_-20px_rgba(12,48,87,0.6)] flex flex-col justify-between p-8">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(100%_80%_at_50%_0%,rgba(255,255,255,0.10),transparent_65%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
      <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#F9B418]/10 blur-[80px] pointer-events-none" />

      <div className="flex justify-between items-start relative z-10">
        <span className="text-[9px] font-bold tracking-widest text-[#F9B418] uppercase block">
          ✦ Facility Preview
        </span>
        <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
          production-floor-map
        </span>
      </div>

      <div className="relative z-10 my-auto w-full">
        <div className="text-center mb-9">
          <h4 className="font-serif text-2xl text-white font-normal mb-2">
            Processing &amp; Freezing Floor
          </h4>
          <p className="text-xs text-white/60 max-w-sm mx-auto">
            HACCP-aligned production line engineered to maintain unbroken food safety standards.
          </p>
        </div>

        {/* The rail. Stations sit on it; the carrier rides it. */}
        <div className="relative py-1">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          {/* dnfi-flow-dot animates `left`, so this needs the rail as its
              positioned parent and no translate of its own on that axis. */}
          <span className="mfg-carrier absolute top-1/2 -mt-[3px] h-1.5 w-1.5 rounded-full bg-[#F9B418] shadow-[0_0_14px_4px_rgba(249,180,24,0.5)]" />

          <div className="relative flex justify-between">
            {mfgStepsData.map((step, i) => {
              const live = i === active;
              return (
                <div key={step.num} className="flex flex-col items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-500 ${
                      live
                        ? "mfg-node-live bg-[#F9B418] ring-4 ring-[#F9B418]/20"
                        : "bg-white/25 ring-4 ring-transparent"
                    }`}
                  />
                  <span
                    className={`font-mono text-[9px] tracking-widest transition-colors duration-500 ${
                      live ? "text-[#F9B418]" : "text-white/35"
                    }`}
                  >
                    {step.num}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4 flex justify-between items-center text-[9px] text-white/50 font-semibold tracking-wider relative z-10">
        <span>EST. 2021 · DOHA, QATAR</span>
        <span className="text-[#F9B418]">ISO CERTIFIED</span>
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
    <section id="manufacturing" ref={ref} className="w-full bg-[#FFFFFF] py-24 md:py-32 relative overflow-hidden font-sans">
      {/* Watermark, matching the other sections' Arabic ghost type. */}
      <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-[#00538B]/[0.015] leading-none z-0">
        التصنيع
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top row: the pitch on the left, the live schematic on the right. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-14 md:mb-16">
          <ScrollReveal>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#00538B] block mb-3 uppercase">
              MANUFACTURING · التصنيع
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#0C3057] tracking-tight leading-[1.1] mb-6">
              Precision on the line, care in every batch.
            </h2>
            <p className="text-sm md:text-base text-[#0C3057]/80 leading-relaxed">
              Every product moves through a single, disciplined line—intake, seasoning, forming, breading, and blast-freezing—each stage monitored so the batch that reaches your freezer is identical to the one before it.
            </p>
            <span className="mt-8 block h-px w-20 bg-gradient-to-r from-[#F9B418] to-transparent" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <LineSchematic active={active} />
          </ScrollReveal>
        </div>

        {/* The four steps, as a 2×2 spanning the full width. The grid reads in
            natural order — 01 02 / 03 04 — so source order, reading order and
            screen-reader order are the same thing. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {mfgStepsData.map((step, i) => {
            const live = i === active;
            return (
              // ScrollReveal stays a pure wrapper: it drives the entrance, the
              // inner div owns the hover, so the two never contend.
              <ScrollReveal key={step.num} delay={i * 0.08} className="h-full">
                <div
                  className={`group relative h-full flex flex-col overflow-hidden rounded-3xl p-7 md:p-8 ring-1 transition-all duration-500 hover:-translate-y-1.5 hover:bg-[#FFFFFF] hover:ring-[#F9B418] hover:shadow-[0_28px_55px_-20px_rgba(12,48,87,0.5)] ${
                    live
                      ? "bg-[#FFFFFF] ring-[#F9B418]/70 shadow-[0_20px_45px_-22px_rgba(12,48,87,0.45)]"
                      : "bg-[#F2F7FA] ring-[#0C3057]/[0.07]"
                  }`}
                >
                  {/* Progress bar for the station's dwell — the visible tie
                      between this card and the rail above. */}
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#F9B418] to-[#F9B418]/30 transition-transform ease-linear ${
                      live ? "scale-x-100" : "scale-x-0"
                    }`}
                    style={{ transitionDuration: live ? `${DWELL_MS}ms` : "300ms" }}
                  />

                  <div className="flex items-center gap-4 mb-4">
                    <span
                      className={`font-serif text-2xl font-bold tabular-nums leading-none transition-colors duration-500 ${
                        live ? "text-[#F9B418]" : "text-[#F9B418]/70"
                      }`}
                    >
                      {step.num}
                    </span>
                    {/* Rule reaches further across while live, and on hover. */}
                    <span
                      className={`h-px flex-1 origin-left bg-gradient-to-r from-[#F9B418]/60 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 ${
                        live ? "scale-x-100" : "scale-x-75"
                      }`}
                    />
                  </div>

                  <h4 className="font-bold text-base md:text-lg text-[#0C3057] mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs md:text-sm text-[#0C3057]/75 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
