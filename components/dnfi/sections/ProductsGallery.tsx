"use client";

import { useEffect, useRef, useState } from "react";
import { categoriesData } from "../data";

/**
 * Reskinned to match the palette and shape language already established
 * in Hero.tsx and ExploreRange.tsx: navy/gold/cream instead of the old
 * navy-blue/mustard-yellow/maroon-brown mix, system font instead of a
 * serif, and the same asymmetric "one soft corner" shape used on every
 * card elsewhere on the site. The gradient-and-star-icon placeholder is
 * replaced with real product photography and a "100% Halal" tag, and the
 * stray "dnfi-natural-standard" label (leftover filler text) is gone.
 *
 * The horizontal scroll-snap carousel and scroll-progress bar are kept
 * as-is — that's a genuinely useful, distinct browsing pattern from the
 * tabbed grid in ExploreRange, so this only touches the visual layer.
 *
 * Image sources are Unsplash placeholder photography — swap for real
 * product shots before shipping. Mapped by best-guess keyword match
 * against each category's id/label, with a default fallback.
 */

const NAVY = "#00538B";
const NAVY_DEEP = "#0C3057";
const GOLD = "#F9B418";
const CREAM = "#FFFFFF";
const INK = "#0C3057";

const BLOB = "36px 36px 36px 8px";

const SYSTEM_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

interface ProductCard {
  id: string;
  label: string;
  blurb: string;
}

const IMAGE_MAP: Record<string, string> = {
  bites: "https://images.unsplash.com/photo-1566918214014-a3b3e0132267?auto=format&fit=crop&w=500&h=500&q=80",
  nuggets: "https://images.unsplash.com/photo-1751698106460-80ed4d165984?auto=format&fit=crop&w=500&h=500&q=80",
  fillets: "https://images.unsplash.com/photo-1605291581926-df4bf7ee3e89?auto=format&fit=crop&w=500&h=500&q=80",
  classics: "https://images.unsplash.com/photo-1760533536738-f0965fd52354?auto=format&fit=crop&w=500&h=500&q=80",
  cheese: "https://images.unsplash.com/photo-1734774924912-dcbb467f8599?auto=format&fit=crop&w=500&h=500&q=80",
  marinated: "https://images.unsplash.com/photo-1777891257551-bd5ecdb71c7e?auto=format&fit=crop&w=500&h=500&q=80",
};
const DEFAULT_IMAGE = IMAGE_MAP.nuggets;

function imageFor(p: ProductCard) {
  const key = p.id?.toLowerCase() ?? "";
  const match = Object.keys(IMAGE_MAP).find((k) => key.includes(k));
  return match ? IMAGE_MAP[match] : DEFAULT_IMAGE;
}

export default function ProductsGallery() {
  const [productsScrollPct, setProductsScrollPct] = useState(0);
  const productsScrollRef = useRef<HTMLDivElement | null>(null);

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

  const products = categoriesData as ProductCard[];

  return (
    <section
      id="products"
      className="w-full py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: CREAM, fontFamily: SYSTEM_FONT }}
    >
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span
            className="text-xs font-bold tracking-[0.2em] block mb-3 uppercase"
            style={{ color: NAVY }}
          >
            Our Products · منتجاتنا
          </span>
          <h2
            className="font-bold text-3xl md:text-5xl tracking-tight leading-[1.1] max-w-xl"
            style={{ color: INK }}
          >
            A full range, made for the everyday table.
          </h2>
        </div>
        <p className="text-sm md:text-base max-w-xs" style={{ color: `${INK}99` }}>
          Scroll to browse the range — from crispy bites to ready-to-cook
          classics, every product built on the same Zabiha standards.
        </p>
      </div>

      <div
        ref={productsScrollRef}
        className="flex gap-6 overflow-x-auto pb-10 px-6 max-w-7xl mx-auto snap-x scrollbar-none"
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="snap-start shrink-0 w-80 bg-white overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-18px_rgba(30,58,110,0.25)] transition-shadow duration-300"
            style={{ borderRadius: BLOB }}
          >
            <div className="aspect-square relative">
              <img
                src={imageFor(p)}
                alt={p.label}
                className="w-full h-full object-cover"
              />
              <span
                className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide"
                style={{ backgroundColor: GOLD, color: NAVY_DEEP }}
              >
                100% Halal
              </span>
            </div>

            <div className="p-6">
              <h4 className="text-lg font-bold tracking-tight mb-2" style={{ color: NAVY }}>
                {p.label}
              </h4>
              <p className="text-sm leading-relaxed line-clamp-3" style={{ color: `${INK}8C` }}>
                {p.blurb}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8">
        <div className="h-1 rounded-full overflow-hidden" style={{ backgroundColor: `${INK}14` }}>
          <div
            className="h-full rounded-full transition-all duration-100 ease-out"
            style={{ width: `${Math.max(10, productsScrollPct * 100)}%`, backgroundColor: GOLD }}
          />
        </div>
      </div>

      <style jsx>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}