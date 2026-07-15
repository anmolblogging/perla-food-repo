"use client";

import { ScrollReveal } from "../util";
import { qualityData } from "../data";

const VERIFICATIONS = [
  "Independent Halal Audit",
  "Critical Control Points",
  "Temperature Monitored",
  "Batch Record Audits"
];

export default function QualityAssurance() {
  return (
    <section id="quality" className="w-full bg-white" style={{ padding: "clamp(8px, 1.1vw, 14px)", paddingTop: 0 }}>
      <div className="w-full bg-[#0C3057] py-20 md:py-28  relative overflow-hidden rounded-[32px]">
        {/* Background gradients and blooms to replicate a high-end dark Apple canvas */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(120%_90%_at_50%_-10%,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="absolute -left-32 top-1/4 w-[460px] h-[460px] rounded-full pointer-events-none bg-[#F9B418]/5 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header Block */}
          <div className="mb-16">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#F9B418] block mb-3 uppercase ">
              QUALITY ASSURANCE · ضمان الجودة
            </span>
            <h2 className=" text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-6 max-w-2xl">
              Certified Zabiha. <span className="font-bold text-[#F9B418]">Verified Quality.</span>
            </h2>
          </div>

          {/* Clean Typographic Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {qualityData.map((q, i) => (
              <ScrollReveal key={q.id} delay={i * 0.08} className="h-full">
                <div className="flex flex-col h-full justify-between pr-4">
                  <div>
                    {/* Subtle step index */}
                    <span className="block text-xs  font-bold text-[#F9B418] uppercase tracking-wider mb-4">
                      Stage 0{i + 1}
                    </span>

                    <h3 className="text-base md:text-lg font-bold text-white mb-3 leading-snug font-serif">
                      {q.title}
                    </h3>

                    <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light">
                      {q.body}
                    </p>
                  </div>

                  {/* Minimalist, clean check line at the bottom */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-[10px] font-bold text-[#F9B418] tracking-wider uppercase ">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F9B418]" />
                    <span>{VERIFICATIONS[i] || "Verified"}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
