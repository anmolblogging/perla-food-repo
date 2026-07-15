"use client";

import { ScrollReveal } from "../util";
import { innovationTagsData } from "../data";

export default function Innovation() {
  return (
    <section id="innovation" className="w-full bg-[#F4EBDC] py-24 md:py-32 relative overflow-hidden font-sans border-t border-[#2A1712]/5">
      {/* Background Watermark */}
      <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-[#0F3C6D]/[0.015] leading-none z-0">
        الابتكار
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-[90px] items-center">

          {/* Left Column: Content */}
          <div>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#0F3C6D] block mb-[18px] uppercase">
              INNOVATION · الابتكار
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#2A1712] tracking-tight leading-[1.14] mb-6">
              Restaurant recipes,<br />engineered for the freezer.
            </h2>
            <p className="text-sm md:text-base text-[#5A453C]/85 leading-[1.65] mb-7">
              Our development kitchen tests every flavor the way a chef would—then our line engineers rebuild it so it survives freezing, shipping, and reheating without losing what made it good in the first place.
            </p>

            <div className="flex flex-wrap gap-7">
              {innovationTagsData.map((tag) => (
                <div key={tag} className="flex items-center gap-2 text-[13px] font-bold text-[#0F3C6D]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFBA00] shrink-0" />
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Staggered portrait photo slots */}
          <ScrollReveal delay={0.15} className="grid grid-cols-2 gap-[18px]">
            <div
              className="aspect-[3/4] rounded-3xl lg:mt-[50px] flex items-center justify-center p-3 text-center font-mono text-[11px] tracking-wider text-[#0F3C6D]/50"
              style={{
                background:
                  "repeating-linear-gradient(135deg, #EFE3CF, #EFE3CF 12px, #E4D5BC 12px, #E4D5BC 24px)",
              }}
            >
              [ TEST KITCHEN PHOTO ]
            </div>
            <div
              className="aspect-[3/4] rounded-3xl flex items-center justify-center p-3 text-center font-mono text-[11px] tracking-wider text-[#0F3C6D]/50"
              style={{
                background:
                  "repeating-linear-gradient(135deg, #E4D5BC, #E4D5BC 12px, #D8C7A9 12px, #D8C7A9 24px)",
              }}
            >
              [ FLAVOR TESTING PHOTO ]
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
