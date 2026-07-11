"use client";

import { useEffect, useRef, useState } from "react";
import { css } from "../util";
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
    <div id="products" style={css("padding: 140px 0 120px 0; background: #EFE3CF; overflow: hidden;")}>
      <div style={css("max-width: 1180px; margin: 0 auto 56px auto; padding: 0 48px; display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; flex-wrap: wrap;")}>
        <div>
          <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #6E1F30; margin-bottom: 18px;")}>OUR PRODUCTS · منتجاتنا</div>
          <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0; color: #2A1712; max-width: 560px;")}>
            A full range, made for the everyday table.
          </h2>
        </div>
        <div style={css("font-size: 14px; color: #7A6A5F; max-width: 340px;")}>Scroll to browse the range — from crispy bites to ready-to-cook classics, every product built on the same Natuarl standard.</div>
      </div>

      <div ref={productsScrollRef} style={css("display: flex; gap: 26px; overflow-x: auto; padding: 0 48px 40px 48px; scroll-snap-type: x proximity;")}>
        {categoriesData.map((p) => (
          <div key={p.id} style={css("scroll-snap-align: start; flex: 0 0 320px; background: #F8F1E4; border-radius: 8px; overflow: hidden; box-shadow: 0 20px 40px -24px rgba(42,23,18,0.25);")}>
            <div style={{ aspectRatio: "1/1", background: p.stripe, display: "flex", alignItems: "center", justifyContent: "center", color: "#6E1F30", fontFamily: "'Courier New', monospace", fontSize: "11px", textAlign: "center", padding: "16px" }}>
              [ PRODUCT SHOT ]<br />{p.label}
            </div>
            <div style={css("padding: 24px;")}>
              <div style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 19px; color: #2A1712; margin-bottom: 8px;")}>{p.label}</div>
              <div style={css("font-size: 13.5px; color: #7A6A5F; line-height: 1.55;")}>{p.blurb}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={css("max-width: 1180px; margin: 0 auto; padding: 0 48px;")}>
        <div style={css("height: 3px; background: rgba(110,31,48,0.12); border-radius: 2px; overflow: hidden;")}>
          <div style={{ width: `${Math.max(8, productsScrollPct * 100)}%`, transition: "width 0.1s linear", height: "100%", background: "#6E1F30", borderRadius: "2px" }} />
        </div>
      </div>
    </div>
  );
}
