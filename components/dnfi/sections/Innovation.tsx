"use client";

import { ScrollReveal } from "../util";
import { innovationTagsData, innovationShortsData } from "../data";

/**
 * A Short in a phone shell. The bezel is the padding on the frame, so the
 * screen keeps a true 9:16 Shorts aspect and the iframe never letterboxes.
 * No notch overlay — the embed paints its own title/channel bar up there.
 */
function ShortPhone({
  id,
  title,
  className = "",
}: {
  id: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-[2.2rem] bg-[#0C3057] p-[7px] shadow-[0_22px_50px_-12px_rgba(12,48,87,0.45)] ring-1 ring-[#0C3057]/10 ${className}`}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&modestbranding=1`}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default function Innovation() {
  return (
    <section id="innovation" className="w-full bg-white" style={{ padding: "clamp(8px, 1.1vw, 14px)", paddingTop: 0 }}>
      <div className="w-full bg-[#FFFFFF] py-24  relative overflow-hidden  rounded-[32px]">
      {/* Background Watermark */}
      <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 select-none pointer-events-none font-serif text-[24vw] text-[#00538B]/[0.015] leading-none z-0">
        الابتكار
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-[90px] items-center">

          {/* Left Column: Content */}
          <div className="flex flex-col items-start">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#00538B] block mb-[18px] uppercase">
              INNOVATION · الابتكار
            </span>
            <h2 className=" text-3xl md:text-5xl font-normal text-[#0C3057] tracking-tight leading-[1.1] mb-6">
              Restaurant recipes, engineered for <span className="font-bold text-[#F9B418]">the freezer.</span>
            </h2>
            <p className="text-sm md:text-base text-[#0C3057]/85 leading-[1.65] mb-7">
              Our development kitchen tests every flavor the way a chef would—then our line engineers rebuild it so it survives freezing, shipping, and reheating without losing what made it good in the first place.
            </p>

            <div className="flex flex-wrap gap-7 mb-8">
              {innovationTagsData.map((tag) => (
                <div key={tag} className="flex items-center gap-2 text-[13px] font-bold text-[#00538B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F9B418] shrink-0" />
                  {tag}
                </div>
              ))}
            </div>

            <a
              href="https://youtube.com/@PerlaFoodQatar?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0C3057] text-[#F9B418] hover:bg-[#00538B] hover:text-white transition-all duration-300 shadow-md shadow-[#0C3057]/5 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Subscribe on YouTube
            </a>
          </div>

          {/* Right Column: Staggered Shorts, each in a phone shell. items-start
              keeps each frame at its screen's height — stretching the row (the
              default) would grow the frame below the 9:16 screen as a dead gap. */}
          <ScrollReveal delay={0.15} className="grid grid-cols-2 items-start gap-[18px] sm:gap-[26px]">
            {innovationShortsData.map((short, idx) => (
              <ShortPhone
                key={short.id}
                id={short.id}
                title={short.title}
                className={idx === 0 ? "lg:mt-[50px]" : ""}
              />
            ))}
          </ScrollReveal>

        </div>

      </div>
      </div>
    </section>
  );
}
