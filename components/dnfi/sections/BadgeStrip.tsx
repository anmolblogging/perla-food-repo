"use client";

import { ScrollReveal } from "../util";
import { badgesData } from "../data";

export default function BadgeStrip() {
  return (
    <div className="bg-[#0F3C6D] py-16 px-8 border-b border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {badgesData.map((b, i) => (
          <ScrollReveal
            key={b.id}
            delay={i * 0.08}
            className="text-center md:border-r border-white/10 last:border-0"
          >
            <div className="font-serif font-normal text-3xl md:text-4xl text-white mb-2">
              {b.value}
            </div>
            <div className="text-[10px] md:text-xs font-bold tracking-widest text-[#FFBA00] uppercase">
              {b.label}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
