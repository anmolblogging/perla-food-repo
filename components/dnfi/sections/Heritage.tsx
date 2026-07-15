"use client";

import { ScrollReveal } from "../util";

const storyStages = [
  {
    id: "intake",
    year: "2021 · SELECT CUTS",
    title: "Rigorous Raw Intake",
    body: "Every batch begins at the inspection docks. We hand-select premium Zabiha halal beef, poultry, and lamb, verifying marbling, temperature, and certifications before processing.",
  },
  {
    id: "forming",
    year: "RECIPES & FORMING",
    title: "The Art of Seasoning",
    body: "Meat is portioned and mixed with chef-developed spice blends—fennel, black pepper, and smoked paprika. Formed to exact specifications to preserve juiciness in every cut.",
  },
  {
    id: "freezing",
    year: "COLD CHAIN LOGISTICS",
    title: "Locking In Freshness",
    body: "Using advanced blast-freezing technology, products are flash-frozen at peak freshness to preserve cell structure and flavor, then moved directly into our unbroken cold chain.",
  },
];

export default function Heritage() {
  return (
    <section id="heritage" className="w-full bg-[#F4EBDC] py-24 md:py-32 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-[#0F3C6D]/[0.015] leading-none z-0">
        قصتنا
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#0F3C6D] block mb-3 uppercase">
            OUR HERITAGE · قصتنا
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#2A1712] tracking-tight leading-[1.1] mb-6">
            From raw cuts to frozen craft.
          </h2>
          <p className="text-sm md:text-base text-[#5A453C]/80 leading-relaxed max-w-xl">
            A look inside our continuous processing line—three essential stages that define the standard of every product in your freezer.
          </p>
        </div>

        {/* Timeline Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-20">
          {storyStages.map((stage, idx) => (
            <ScrollReveal key={stage.id} delay={idx * 0.1}>
              <div className="flex flex-col gap-6">
                {/* Thin gold timeline divider */}
                <div className="h-[2px] bg-[#FFBA00]/40 w-full" />
                
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-[#FFBA00] block mb-3 font-semibold uppercase">
                    {stage.year}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl font-normal text-[#2A1712] mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#5A453C]/85 leading-relaxed">
                    {stage.body}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Premium Browser Mockup YouTube Video Embed */}
        <ScrollReveal delay={0.12}>
          <div className="w-full max-w-[1180px] mx-auto md:h-[450px] flex flex-col bg-[#0A294A] border border-white/10 rounded-3xl overflow-hidden shadow-2xl mb-12">
            {/* Header bar */}
            <div className="shrink-0 px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/[0.01]">
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <span className="text-[9px] font-mono tracking-widest text-[#F4EBDC]/40 uppercase">
                dnfi-processing-line.mp4
              </span>
            </div>

            {/* 16:9 on mobile; on md+ the card is pinned to the reference 450px block height */}
            <div className="relative w-full aspect-[16/9] md:aspect-auto md:flex-1">
              <iframe
                src="https://www.youtube.com/embed/MXnGTwz9ZIU"
                title="DNFI Processing Facility Video"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Structured Facility Details Card (Apple-style summary block) */}
        <ScrollReveal delay={0.15}>
          <div className="w-full bg-[#0A294A] text-[#F4EBDC] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
            {/* Ambient background glow */}
            <div className="absolute -right-24 -bottom-24 w-48 h-48 bg-[#FFBA00]/10 rounded-full blur-[80px] pointer-events-none" />

            <div>
              <span className="text-[9px] font-bold tracking-[0.2em] text-[#FFBA00] uppercase block mb-2">
                DOHA FACTORY PREVIEW
              </span>
              <h4 className="font-serif text-2xl font-normal text-[#F4EBDC] tracking-wide mb-2">
                Doha New Industrial Area
              </h4>
              <p className="text-xs text-[#F4EBDC]/60 max-w-md">
                State-of-the-art facility equipped with precision mixing, forming, and advanced spiral blast-freezers to guarantee unbroken quality.
              </p>
            </div>

            {/* Stats block */}
            <div className="shrink-0 flex gap-8 border-t sm:border-t-0 sm:border-l border-white/10 pt-6 sm:pt-0 sm:pl-8">
              <div>
                <span className="text-[8px] font-bold tracking-widest text-white/40 block mb-1">
                  ESTABLISHED
                </span>
                <span className="font-mono text-base font-semibold text-[#FFBA00]">
                  2021
                </span>
              </div>
              <div>
                <span className="text-[8px] font-bold tracking-widest text-white/40 block mb-1">
                  LOCATION
                </span>
                <span className="font-serif text-base text-[#F4EBDC]">
                  Qatar
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
