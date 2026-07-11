"use client";

import { useEffect, useRef, useState } from "react";
import { categoriesData } from "../data";

export default function ProductsGallery() {
  const [productsScrollPct, setProductsScrollPct] = useState(0);
  const productsScrollRef = useRef<HTMLDivElement | null>(null);

  // Products gallery scrollbar progress.
  useEffect(() => {
    const el = productsScrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProductsScrollPct(max > 0 ? el.scrollLeft / max : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="products" className="w-full bg-[#EFE5D2] py-24 md:py-32 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#0F3C6D] block mb-3 uppercase">
            OUR PRODUCTS · منتجاتنا
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#2A1712] tracking-tight leading-[1.1] max-w-xl">
            A full range, made for the everyday table.
          </h2>
        </div>
        <p className="text-sm md:text-base text-[#5A453C]/80 max-w-xs">
          Scroll to browse the range—from crispy bites to ready-to-cook classics, every product built on the same Zabiha standards.
        </p>
      </div>

      <div ref={productsScrollRef} className="flex gap-6 overflow-x-auto pb-10 px-6 max-w-7xl mx-auto snap-x scrollbar-none">
        {categoriesData.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-80 bg-white/60 backdrop-blur-md border border-[#2A1712]/5 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
            {/* Styled preview card top with brand gradient */}
            <div className="aspect-square bg-gradient-to-br from-[#0F3C6D] to-[#0A294A] flex flex-col justify-between p-6 text-white relative">
              <span className="text-[9px] font-mono tracking-widest text-[#FFBA00] uppercase block">
                ✦ product-preview
              </span>
              <div className="text-center my-auto">
                <span className="text-3xl text-[#FFBA00] block mb-2">✦</span>
                <h4 className="font-serif text-xl font-normal text-white">
                  {p.label}
                </h4>
              </div>
              <span className="text-[9px] text-white/40 uppercase font-semibold">
                dnfi-natural-standard
              </span>
            </div>
            
            <div className="p-6">
              <h4 className="font-serif text-lg text-[#2A1712] font-normal mb-2">
                {p.label}
              </h4>
              <p className="text-xs md:text-sm text-[#5A453C]/80 leading-relaxed">
                {p.blurb}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8">
        <div className="h-1 bg-[#2A1712]/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#FFBA00] rounded-full transition-all duration-100 ease-out"
            style={{ width: `${Math.max(10, productsScrollPct * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
