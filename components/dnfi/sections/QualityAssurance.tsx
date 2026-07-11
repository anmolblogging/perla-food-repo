"use client";

import { ScrollReveal } from "../util";
import { qualityData } from "../data";
import { CheckCircle2 } from "lucide-react";

export default function QualityAssurance() {
  return (
    <section id="quality" className="w-full bg-[#0F3C6D] py-24 md:py-32 relative overflow-hidden font-sans border-t border-white/5">
      {/* Background Watermark */}
      <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-white/[0.015] leading-none z-0">
        حلال
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <ScrollReveal className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#FFBA00] block mb-3 uppercase">
            QUALITY &amp; NATURAL ASSURANCE · ضمان الجودة
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-6">
            Certified Natural. Verified quality. No exceptions.
          </h2>
        </ScrollReveal>

        {/* Assurance Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {qualityData.map((q, i) => (
            <ScrollReveal
              key={q.id}
              delay={i * 0.1}
              className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-[#FFBA00]/45 hover:shadow-xl transition-all duration-300 shadow-lg min-h-[220px]"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <CheckCircle2 className="w-6 h-6 text-[#FFBA00]" strokeWidth={1.5} />
                  <span className="font-mono text-[9px] tracking-widest text-white/30 uppercase">
                    qa-verified
                  </span>
                </div>

                <h4 className="font-serif text-lg text-[#F4EBDC] font-normal mb-2 leading-snug">
                  {q.title}
                </h4>
                <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                  {q.body}
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center text-[9px] text-white/40 font-semibold tracking-wider">
                <span>100% RELIABLE</span>
                <span className="text-[#FFBA00] font-bold">SECURE</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
