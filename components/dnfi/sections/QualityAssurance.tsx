"use client";

import { ScrollReveal } from "../util";
import { qualityData } from "../data";
import { CheckCircle2 } from "lucide-react";

export default function QualityAssurance() {
  return (
    <section id="quality" className="w-full bg-[#00538B] py-24 md:py-32 relative overflow-hidden font-sans border-t border-white/5">
      {/* Depth, in three passes: a light bloom behind the headline, a navy floor
          so the band doesn't read as one flat fill, and a gold haze off to the
          left that keeps the brand accent present in the field itself. */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(115%_85%_at_50%_-15%,rgba(255,255,255,0.12),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none bg-gradient-to-b from-transparent to-[#0C3057]/75" />
      <div className="absolute -left-32 top-1/3 w-[460px] h-[460px] rounded-full pointer-events-none bg-[#F9B418]/10 blur-[130px]" />

      {/* Background Watermark */}
      <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-white/[0.02] leading-none z-0">
        حلال
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <ScrollReveal className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#F9B418] block mb-3 uppercase">
            QUALITY &amp; NATURAL ASSURANCE · ضمان الجودة
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-6">
            Certified Natural. Verified quality. No exceptions.
          </h2>
          <span className="mx-auto block h-px w-20 bg-gradient-to-r from-transparent via-[#F9B418] to-transparent" />
        </ScrollReveal>

        {/* Assurance Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {qualityData.map((q, i) => (
            // ScrollReveal writes `transform` as an inline style, which outranks
            // any hover:-translate class — so it stays a pure wrapper and the
            // card inside owns the hover.
            <ScrollReveal key={q.id} delay={i * 0.1} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl bg-[#FFFFFF] p-8 flex flex-col justify-between min-h-[220px] ring-1 ring-[#0C3057]/[0.08] shadow-[0_18px_40px_-16px_rgba(12,48,87,0.55)] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#F9B418] hover:shadow-[0_30px_60px_-18px_rgba(12,48,87,0.7)]">
                {/* Gold hairline, brightening on hover. */}
                <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F9B418] via-[#F9B418]/50 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex justify-between items-center mb-6">
                    {/* Brand gold is ~1.9:1 on white — unusable as a hairline
                        stroke or micro-text, but fine as a fill under navy.
                        So gold carries the chips; blue carries the linework. */}
                    <span className="grid place-items-center w-11 h-11 rounded-2xl bg-[#00538B]/[0.07] text-[#00538B] ring-1 ring-[#00538B]/10 transition-colors duration-300 group-hover:bg-[#F9B418]/20 group-hover:text-[#0C3057]">
                      <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-[#0C3057]/70 uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F9B418]" />
                      qa-verified
                    </span>
                  </div>

                  <h4 className="font-serif text-lg text-[#0C3057] font-normal mb-2 leading-snug">
                    {q.title}
                  </h4>
                  <p className="text-xs md:text-sm text-[#0C3057]/85 leading-relaxed">
                    {q.body}
                  </p>
                </div>

                <div className="border-t border-[#0C3057]/10 pt-4 mt-6 flex justify-between items-center text-[9px] font-semibold tracking-wider">
                  <span className="text-[#0C3057]/70">100% RELIABLE</span>
                  <span className="rounded-full bg-[#F9B418] px-2.5 py-1 text-[8px] font-bold tracking-widest text-[#0C3057]">
                    SECURE
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
