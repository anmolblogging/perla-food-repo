"use client";

import { ScrollReveal } from "../util";
import { mfgStepsData } from "../data";

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="w-full bg-[#F4EBDC] py-24 md:py-32 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Right side: Mockup Photo Card */}
        <ScrollReveal className="lg:order-2">
          <div className="relative aspect-[5/4] rounded-3xl overflow-hidden bg-[#0A294A] border border-white/10 shadow-2xl flex flex-col justify-between p-8">
            <div className="absolute inset-0 bg-radial-gradient from-white/[0.05] to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
            
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block">
                ✦ Facility Preview
              </span>
              <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
                production-floor-map
              </span>
            </div>

            <div className="text-center my-auto">
              <span className="text-4xl text-[#FFBA00] block mb-4">✦</span>
              <h4 className="font-serif text-2xl text-white font-normal mb-2">
                Processing &amp; Freezing Floor
              </h4>
              <p className="text-xs text-white/60 max-w-sm mx-auto">
                HACCP-aligned production line engineered to maintain unbroken food safety standards.
              </p>
            </div>

            <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[9px] text-white/40 font-semibold tracking-wider">
              <span>EST. 2021 · DOHA, QATAR</span>
              <span className="text-[#FFBA00]">ISO CERTIFIED</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Left side: Content & Timeline */}
        <ScrollReveal delay={0.1} className="lg:order-1">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#0F3C6D] block mb-3 uppercase">
            MANUFACTURING · التصنيع
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#2A1712] tracking-tight leading-[1.1] mb-6">
            Precision on the line, care in every batch.
          </h2>
          <p className="text-sm md:text-base text-[#5A453C]/80 leading-relaxed mb-10">
            Every product moves through a single, disciplined line—intake, seasoning, forming, breading, and blast-freezing—each stage monitored so the batch that reaches your freezer is identical to the one before it.
          </p>

          <div className="flex flex-col border-t border-[#2A1712]/10">
            {mfgStepsData.map((step) => (
              <div key={step.num} className="flex gap-6 py-5 border-b border-[#2A1712]/10 last:border-b-0">
                <span className="font-serif text-lg font-bold text-[#FFBA00] min-w-[28px]">
                  {step.num}
                </span>
                <div>
                  <h4 className="font-bold text-sm md:text-base text-[#2A1712] mb-1">
                    {step.title}
                  </h4>
                  <p className="text-xs md:text-sm text-[#5A453C]/70 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
