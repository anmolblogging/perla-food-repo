"use client";

import { ScrollReveal } from "../util";
import { innovationTagsData } from "../data";
import { Sparkles, FlaskConical, ShieldCheck } from "lucide-react";

export default function Innovation() {
  return (
    <section id="innovation" className="w-full bg-[#F4EBDC] py-24 md:py-32 relative overflow-hidden font-sans border-t border-[#2A1712]/5">
      {/* Background Watermark */}
      <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-[#0F3C6D]/[0.015] leading-none z-0">
        الابتكار
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Content (5 cols) */}
          <div className="lg:col-span-5">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#0F3C6D] block mb-3 uppercase">
              INNOVATION · الابتكار
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#2A1712] tracking-tight leading-[1.1] mb-6">
              Restaurant recipes,<br />engineered for the freezer.
            </h2>
            <p className="text-sm md:text-base text-[#5A453C]/85 leading-relaxed mb-10 max-w-lg">
              Our development kitchen tests every flavor the way a chef would—then our line engineers rebuild it so it survives freezing, shipping, and reheating without losing what made it good in the first place.
            </p>

            <div className="flex flex-col gap-4 border-t border-[#2A1712]/10 pt-8">
              {innovationTagsData.map((tag) => (
                <div key={tag} className="flex items-center gap-3 text-xs md:text-sm font-bold text-[#0F3C6D] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#FFBA00]" />
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Custom Apple-like Bento cards (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Card 1: Test Kitchen */}
            <ScrollReveal className="bg-white/80 backdrop-blur-md border border-[#2A1712]/5 rounded-3xl p-8 flex flex-col justify-between min-h-[260px] shadow-sm hover:shadow-md transition-all duration-300">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <Sparkles className="w-6 h-6 text-[#0F3C6D]" strokeWidth={1.5} />
                  <span className="text-[9px] font-mono tracking-widest text-[#2A1712]/30 uppercase">
                    lab-01
                  </span>
                </div>
                <h4 className="font-serif text-xl text-[#2A1712] font-normal mb-2">
                  Test Kitchen
                </h4>
                <p className="text-xs md:text-sm text-[#5A453C]/70 leading-relaxed">
                  Chef-led trials to match original restaurant flavors and texture profile specs.
                </p>
              </div>
              <div className="border-t border-[#2A1712]/5 pt-4 mt-6 text-[9px] text-[#2A1712]/40 font-semibold tracking-widest uppercase">
                ✦ Culinary Dev
              </div>
            </ScrollReveal>

            {/* Card 2: Flavor Testing */}
            <ScrollReveal delay={0.1} className="bg-white/80 backdrop-blur-md border border-[#2A1712]/5 rounded-3xl p-8 flex flex-col justify-between min-h-[260px] shadow-sm hover:shadow-md transition-all duration-300">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <FlaskConical className="w-6 h-6 text-[#0F3C6D]" strokeWidth={1.5} />
                  <span className="text-[9px] font-mono tracking-widest text-[#2A1712]/30 uppercase">
                    eng-02
                  </span>
                </div>
                <h4 className="font-serif text-xl text-[#2A1712] font-normal mb-2">
                  Flavor Engineering
                </h4>
                <p className="text-xs md:text-sm text-[#5A453C]/70 leading-relaxed">
                  Rebuilding profiles to lock in spice blends, moisture, and crunch after blast-freezing.
                </p>
              </div>
              <div className="border-t border-[#2A1712]/5 pt-4 mt-6 text-[9px] text-[#2A1712]/40 font-semibold tracking-widest uppercase">
                ✦ Food Science
              </div>
            </ScrollReveal>

          </div>

        </div>

      </div>
    </section>
  );
}
