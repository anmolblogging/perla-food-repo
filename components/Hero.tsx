"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Phone, ArrowRight, Play, X } from "lucide-react";
import { PRODUCTS, SLOTS, type Product } from "@/lib/products";

/**
 * The centre of the hero is a 360° pack assembly: on load every pack in the
 * catalogue flies in from its own bearing around a full circle and settles
 * into a two-arc fan — 750g pouches in a small high back arc, 300g cartons in
 * a larger low front arc that overlaps them. Clicking a pack opens a detail
 * drawer *below* the hero (see ProductDrawer) and scrolls it into view.
 *
 * The shell around it — cream frame, notched navy panel, gold accent, and the
 * bottom-left/bottom-right cream zones — is deliberately unchanged.
 */

const GREEN = "#0F3C6D"; // panel — brand navy
const GREEN_DARK = "#0A294A"; // drawer + thumbnail backing
const YELLOW = "#FFBA00"; // accent — brand gold
const INK = "#2A1712";
const CREAM = "#F4EBDC";
const DISPLAY = "'Poppins', ui-sans-serif, system-ui, sans-serif";

/** Distance packs travel from off-stage. vmax keeps them clear of any viewport. */
const ENTER_RADIUS = 85;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

/** Split a word into per-letter spans that rise in, staggered by index. */
function Letters({ text, base = 0 }: { text: string; base?: number }) {
  return (
    <>
      {text.split("").map((ch, i) =>
        ch === " " ? (
          <span
            key={i}
            className="hero-letter"
            data-space="1"
            style={{ ["--i" as string]: i, ["--d" as string]: `${base}s` }}
          />
        ) : (
          <span
            key={i}
            className="hero-letter"
            style={{ ["--i" as string]: i, ["--d" as string]: `${base}s` }}
          >
            {ch}
          </span>
        )
      )}
    </>
  );
}

// Floating spice/light specks that drift around the product. Deterministic so
// there's no hydration mismatch. Values are % within the panel.
const PARTICLES: Array<{
  left: string; top: string; size: number; color: string;
  pdur: string; pdelay: string; px1: string; py1: string; px2: string; py2: string; op: number; blur?: number;
}> = [
    { left: "31%", top: "20%", size: 6, color: "#F3DB93", pdur: "6.5s", pdelay: "0.2s", px1: "10px", py1: "-16px", px2: "-8px", py2: "-26px", op: 0.7 },
    { left: "66%", top: "18%", size: 5, color: "#ffffff", pdur: "7.4s", pdelay: "0.8s", px1: "-12px", py1: "-10px", px2: "6px", py2: "-22px", op: 0.55 },
    { left: "72%", top: "30%", size: 8, color: "#E7C24E", pdur: "8.1s", pdelay: "0.1s", px1: "8px", py1: "12px", px2: "16px", py2: "-8px", op: 0.6, blur: 1 },
    { left: "24%", top: "34%", size: 5, color: "#F3DB93", pdur: "6.9s", pdelay: "1.1s", px1: "-10px", py1: "10px", px2: "-4px", py2: "20px", op: 0.6 },
    { left: "48%", top: "14%", size: 4, color: "#ffffff", pdur: "5.8s", pdelay: "0.5s", px1: "6px", py1: "-12px", px2: "-6px", py2: "-18px", op: 0.75 },
    { left: "78%", top: "46%", size: 6, color: "#F3DB93", pdur: "7.8s", pdelay: "0.9s", px1: "12px", py1: "8px", px2: "4px", py2: "18px", op: 0.55, blur: 1 },
    { left: "20%", top: "52%", size: 7, color: "#E7C24E", pdur: "8.6s", pdelay: "0.3s", px1: "-8px", py1: "14px", px2: "-14px", py2: "4px", op: 0.5, blur: 1 },
    { left: "58%", top: "60%", size: 5, color: "#ffffff", pdur: "6.2s", pdelay: "1.4s", px1: "8px", py1: "12px", px2: "-4px", py2: "22px", op: 0.5 },
    { left: "38%", top: "63%", size: 6, color: "#F3DB93", pdur: "7.1s", pdelay: "0.6s", px1: "-6px", py1: "14px", px2: "8px", py2: "24px", op: 0.55 },
    { left: "69%", top: "56%", size: 4, color: "#ffffff", pdur: "5.9s", pdelay: "1.7s", px1: "10px", py1: "-8px", px2: "2px", py2: "-16px", op: 0.65 },
    { left: "44%", top: "26%", size: 3, color: "#F3DB93", pdur: "6.7s", pdelay: "1.2s", px1: "-8px", py1: "-10px", px2: "6px", py2: "-20px", op: 0.8 },
    { left: "55%", top: "40%", size: 9, color: "#C9A227", pdur: "9.2s", pdelay: "0.4s", px1: "6px", py1: "10px", px2: "-8px", py2: "18px", op: 0.35, blur: 2 },
  ];

// ============================================================
// Pack cluster — the 360° assembly
// ============================================================

interface PackProps {
  product: Product;
  index: number;
  assembled: boolean;
  active: boolean;
  dimmed: boolean;
  reduced: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

function Pack({
  product, index, assembled, active, dimmed, reduced, onSelect, onHover,
}: PackProps) {
  const slot = SLOTS[product.id];

  const restTransform = `rotate(${slot.rot}deg) scale(${slot.scale * (active ? 1.07 : 1)})`;
  const flyTransform =
    `translate(${(Math.cos(slot.enterAngle) * ENTER_RADIUS).toFixed(1)}vmax, ` +
    `${(Math.sin(slot.enterAngle) * ENTER_RADIUS).toFixed(1)}vmax) ` +
    `rotate(${slot.enterRot}deg) scale(0.32)`;

  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      onMouseEnter={() => onHover(product.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(product.id)}
      onBlur={() => onHover(null)}
      aria-label={`${product.nameEn}, ${product.weight} — view details`}
      className="absolute focus-visible:outline-none"
      style={{
        left: `${50 + slot.x}%`,
        top: `${50 + slot.y}%`,
        width: `${slot.w}%`,
        // Lift the hovered pack clear of its neighbours in the fan.
        zIndex: active ? 90 : slot.z,
        transform: "translate(-50%, -50%)",
        cursor: "pointer",
        background: "none",
        border: "none",
        padding: 0,
      }}
    >
      <div
        style={{
          transform: assembled ? restTransform : flyTransform,
          opacity: assembled ? (dimmed ? 0.55 : 1) : 0,
          transformOrigin: "center center",
          transition: reduced
            ? "none"
            : [
              // Stagger the arrival so the fan builds up rather than snapping.
              `transform 1.15s cubic-bezier(.16,.9,.25,1) ${index * 0.055}s`,
              `opacity 0.5s ease ${index * 0.055}s`,
              "filter 0.3s ease",
            ].join(", "),
          filter: active
            ? "drop-shadow(0 26px 40px rgba(0,0,0,0.55))"
            : "drop-shadow(0 16px 26px rgba(0,0,0,0.42))",
          willChange: "transform, opacity",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.img}
          alt={product.nameEn}
          className="w-full h-auto select-none"
          draggable={false}
          loading={index < 6 ? "eager" : "lazy"}
          fetchPriority={index < 6 ? "high" : "auto"}
        />
        {/* Gold ring confirming which pack is armed. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[6%]"
          style={{
            boxShadow: active ? `0 0 0 3px ${YELLOW}, 0 0 26px 4px ${product.accent}66` : "none",
            transition: "box-shadow 0.28s ease",
          }}
        />
      </div>
    </button>
  );
}

// ============================================================
// Detail drawer — opens *below* the hero, scrolls itself into view
// ============================================================

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div>
      <div
        className="font-extrabold leading-none tracking-[-0.02em]"
        style={{ color: accent, fontSize: "clamp(20px, 2vw, 30px)" }}
      >
        {value}
      </div>
      <div
        className="mt-1 font-semibold uppercase tracking-[0.14em] text-white/45"
        style={{ fontSize: "clamp(8px, 0.7vw, 10px)" }}
      >
        {label}
      </div>
    </div>
  );
}

function ProductDrawer({
  product,
  open,
  onClose,
  drawerRef,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  drawerRef: React.RefObject<HTMLElement | null>;
}) {
  return (
    <section
      ref={drawerRef}
      style={{
        backgroundColor: CREAM,
        fontFamily: DISPLAY,
        // The site header is sticky, so a plain scrollIntoView parks the
        // drawer's title and close button underneath it. Keep this ≥ header height.
        scrollMarginTop: "96px",
      }}
      aria-live="polite"
    >
      <div
        style={{
          display: "grid",
          // 0fr → 1fr animates height without needing a fixed max-height.
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 560ms cubic-bezier(.2,.75,.25,1)",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <div className="px-3 pb-3 md:px-3.5 md:pb-3.5">
            {product && (
              <div
                className="relative overflow-hidden"
                style={{
                  backgroundColor: GREEN_DARK,
                  borderRadius: "clamp(20px, 3vw, 40px)",
                }}
              >
                {/* Accent wash keyed to the pack's own flavour band. */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(90% 120% at 18% 40%, ${product.accent}2E, transparent 62%)`,
                  }}
                />

                <div className="relative grid gap-8 p-7 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12 md:p-12">
                  {/* ── Pack shot ── */}
                  <div className="relative flex items-center justify-center">
                    <div
                      className="pointer-events-none absolute h-[74%] w-[74%] rounded-full"
                      style={{
                        background: `radial-gradient(closest-side, ${product.accent}55, transparent)`,
                        filter: "blur(38px)",
                      }}
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.img}
                      alt={product.nameEn}
                      className="relative w-[62%] max-w-[260px] md:w-[80%] md:max-w-[320px]"
                      style={{ filter: "drop-shadow(0 26px 44px rgba(0,0,0,0.55))" }}
                    />
                  </div>

                  {/* ── Copy ── */}
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-6">
                      <div className="min-w-0">
                        <span
                          className="inline-block font-extrabold uppercase tracking-[0.2em]"
                          style={{ color: product.accent, fontSize: "clamp(9px, 0.8vw, 11px)" }}
                        >
                          {product.badge}
                        </span>
                        <h2
                          className="mt-2 font-extrabold leading-[1.05] tracking-[-0.02em] text-white"
                          style={{ fontSize: "clamp(24px, 3vw, 44px)" }}
                        >
                          {product.nameEn}
                        </h2>
                        {/* inline-block so the RTL box hugs its text and stays
                            under the English title, instead of stretching the
                            full column and stranding the Arabic on the far right. */}
                        <p
                          dir="rtl"
                          lang="ar"
                          className="mt-2 inline-block font-semibold text-white/50"
                          style={{ fontSize: "clamp(13px, 1.2vw, 18px)" }}
                        >
                          {product.nameAr}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={onClose}
                        className="group flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-white/60 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <span className="hidden text-[10px] font-bold uppercase tracking-[0.14em] sm:inline">
                          Close
                        </span>
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="my-6 h-px w-full bg-white/10" />

                    <p
                      className="max-w-xl leading-relaxed text-white/65"
                      style={{ fontSize: "clamp(13px, 1.05vw, 16px)" }}
                    >
                      {product.desc}
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
                      <Stat label="Net weight" value={product.weight} accent={YELLOW} />
                      <Stat label="Protein / serving" value={product.protein} accent={YELLOW} />
                      <Stat label="Serving size" value={product.pieces} accent={YELLOW} />
                      <Stat label="Energy / 100g" value={product.energy} accent={YELLOW} />
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-2">
                      {[product.breastClaim, "Qatari Product", "Halal"].map((b) => (
                        <span
                          key={b}
                          className="rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em]"
                          style={{ backgroundColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.7)" }}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  // Always seed to 0. Seeding from matchMedia instead would break hydration:
  // the server has no window so it always renders "0M", while a reduced-motion
  // client would render "12M" and mismatch. The effect below jumps straight to
  // the final value for those users instead.
  const [count, setCount] = useState(0);

  const [reduced, setReduced] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  // Kept separately from selectedId so the drawer keeps rendering its content
  // through the close animation instead of blanking on the first frame.
  const [shown, setShown] = useState<Product | null>(null);

  // Fly the packs in from 360° on mount (or land them instantly if the user
  // prefers reduced motion).
  //
  // Both flags are set inside the rAF rather than in the effect body: doing it
  // synchronously would cascade renders, and seeding them from matchMedia in a
  // useState initializer would desync hydration (the server always renders the
  // no-preference branch). Batched in one callback, reduced-motion users get a
  // single render with transitions already off — so the packs land with no
  // flash of the fly-in.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (prefersReducedMotion()) setReduced(true);
      setAssembled(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleSelect = useCallback((id: string) => {
    setSelectedId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        setShown(PRODUCTS.find((p) => p.id === next) ?? null);
        // Let the drawer expand a frame before scrolling to it.
        setTimeout(() => {
          drawerRef.current?.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "start",
          });
        }, 90);
      }
      return next;
    });
  }, []);

  const handleClose = useCallback(() => {
    setSelectedId(null);
    rootRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  // Esc closes the drawer.
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, handleClose]);

  // Cursor parallax: track pointer position as a -0.5..0.5 offset from the
  // hero's centre, smooth it with a lerp, and publish it as --mx / --my CSS
  // vars. Parallax layers translate against these for a subtle depth effect.
  // Disabled entirely when the user prefers reduced motion.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const reset = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", reset, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", reset);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Fit the hero into exactly the space *below* the sticky site header, and
  // publish the available height as --avail-h so the panel can cap its width to
  // ~1.5× that height (keeping the reference framing on wide/short screens).
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      const headerH = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
      const availH = Math.max(0, window.innerHeight - headerH);
      el.style.height = `${availH}px`;
      el.style.setProperty("--avail-h", `${availH}px`);
    };
    fit();
    window.addEventListener("resize", fit, { passive: true });
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(fit).catch(() => { });
    }
    return () => window.removeEventListener("resize", fit);
  }, []);

  // "12M" count-up on first paint (skipped for reduced motion, which lands on
  // the final value in one step instead).
  useEffect(() => {
    if (prefersReducedMotion()) {
      const jump = requestAnimationFrame(() => setCount(12));
      return () => cancelAnimationFrame(jump);
    }
    let raf = 0;
    let startT = 0;
    const DELAY = 900;
    const DUR = 1500;
    const step = (t: number) => {
      if (!startT) startT = t;
      const p = (t - startT - DELAY) / DUR;
      if (p < 0) {
        raf = requestAnimationFrame(step);
        return;
      }
      const e = 1 - Math.pow(1 - Math.min(1, p), 3); // easeOutCubic
      setCount(Math.round(e * 12));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    // Safety net: guarantee the final value even if rAF is throttled.
    const done = setTimeout(() => setCount(12), DELAY + DUR + 250);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, []);

  const focusId = hoveredId ?? selectedId;

  return (
    <>
      {/* ===================== MOBILE VERSION ===================== */}
      <section className="md:hidden relative w-full bg-white overflow-hidden">
        <div className="relative w-full px-4 py-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 gap-1.5">
            <div className="flex items-center min-w-0">
              <Image
                src="https://perla-food.com/wp-content/uploads/2025/09/Logo-scaled-e1757521826407-768x448.webp"
                alt="Perla Food Logo"
                width={120}
                height={48}
                className="h-8 w-auto object-contain"
                unoptimized
              />
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center gap-0.5 rounded-full border border-gray-800 px-1.5 py-1 text-[9px] font-bold text-gray-800 hover:bg-gray-800 hover:text-white transition-colors"
              >
                CONTACT
                <ArrowRight className="h-2 w-2" />
              </a>
              <a
                href="#order"
                className="inline-flex items-center gap-0.5 rounded-full border-2 border-gray-800 bg-gray-800 px-1.5 py-1 text-[9px] font-bold text-white hover:bg-black transition-colors"
              >
                ORDER NOW
                <ArrowRight className="h-2 w-2" />
              </a>
            </div>
          </div>

          {/* Hero Content */}
          <div className="relative bg-[#0F3C6D] rounded-2xl overflow-hidden p-6 mb-4">
            {/* Main Text */}
            <div className="mb-6">
              <h1 className="text-4xl font-black text-white mb-2">Real</h1>
              <h1 className="text-4xl font-black text-[#FFBA00] mb-6">Good.</h1>

              {/* Subtext */}
              <p className="text-sm font-medium text-white/90 mb-4">
                Bring home the restaurant experience. Tap any pack to see what&apos;s inside.
              </p>

              {/* CTA Button */}
              <a
                href="#range"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0F3C6D] hover:bg-[#FFBA00] transition-colors"
              >
                EXPLORE THE RANGE
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>

            {/* Pack grid — the fan doesn't survive a phone viewport, so the same
               packs land as a scrollable 2-up grid with identical behaviour. */}
            <div className="grid grid-cols-2 gap-3">
              {PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelect(p.id)}
                  aria-label={`${p.nameEn}, ${p.weight} — view details`}
                  className="relative rounded-xl p-2 transition-transform active:scale-95"
                  style={{
                    backgroundColor: selectedId === p.id ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)",
                    boxShadow: selectedId === p.id ? `0 0 0 2px ${YELLOW}` : "none",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.nameEn} className="h-auto w-full" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Section */}
          <div className="space-y-4">
            {/* Left Info */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <a
                  href="tel:+97470066222"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFBA00] text-[#0F3C6D]"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-gray-300 text-[#0F3C6D]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
              <p className="text-xs font-semibold text-gray-800 leading-snug">
                Nature helps people build healthier eating habits
              </p>
            </div>

            {/* Right Stats */}
            <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
              <div>
                <a
                  href="#watch"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFBA00] px-3 py-1.5 text-xs font-bold text-[#0F3C6D]"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0F3C6D]">
                    <Play className="ml-0.5 h-2 w-2 fill-white text-white" />
                  </span>
                  WATCH VIDEO
                </a>
              </div>
              <div className="text-right">
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-[#0F3C6D]">{count}M</span>
                  <span className="text-xs font-medium text-gray-600">
                    Healthy<br />meals
                  </span>
                </div>
              </div>
            </div>

            {/* Nutrition Link */}
            <a
              href="#nutrition"
              className="block text-center text-xs font-bold text-[#0F3C6D] underline underline-offset-2"
            >
              EXPLORE NUTRITION
            </a>
          </div>
        </div>
      </section>

      {/* ===================== DESKTOP VERSION ===================== */}
      <section
        ref={rootRef}
        className="hidden md:block relative w-full overflow-hidden"
        style={{
          height: "100dvh",
          backgroundColor: CREAM,
          ["--mx" as string]: 0,
          ["--my" as string]: 0,
          ["--avail-h" as string]: "100dvh",
        }}
      >
        {/* SVG clip-path that gives the panel its smoothly-curved notch. */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <clipPath id="hero-notch" clipPathUnits="objectBoundingBox">
              <path
                d={
                  "M0,0 L1,0 L1,0.59 " +
                  "Q1,0.62 0.97,0.62 L0.895,0.62 " +
                  "Q0.85,0.62 0.824,0.663 L0.703,0.862 " +
                  "Q0.68,0.9 0.68,0.93 L0.68,0.945 " +
                  "Q0.68,0.97 0.65,0.97 L0.35,0.97 " +
                  "Q0.32,0.97 0.32,0.945 L0.32,0.93 " +
                  "Q0.32,0.9 0.297,0.862 L0.176,0.663 " +
                  "Q0.15,0.62 0.105,0.62 L0.03,0.62 " +
                  "Q0,0.62 0,0.59 Z"
                }
              />
            </clipPath>
          </defs>
        </svg>

        <div className="relative h-full w-full" style={{ padding: "clamp(8px, 1.1vw, 14px)" }}>
          {/* ===================== ROUNDED PANEL (container) =====================
            Width capped to ~1.5× its height and centred, so the composition
            keeps the reference framing on wide screens. */}
          <div
            className="relative h-full w-full overflow-hidden"
            style={{
              borderRadius: "clamp(20px, 3vw, 40px)",
              backgroundColor: CREAM,
              containerType: "size",
              fontFamily: DISPLAY,
            }}
          >
            {/* ===================== NAVY NOTCHED PANEL ===================== */}
            <div className="absolute inset-0" style={{ backgroundColor: GREEN, clipPath: "url(#hero-notch)" }}>
              {/* subtle radial vignette for depth */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 90% at 50% 34%, rgba(255,255,255,0.05), rgba(0,0,0,0) 55%), radial-gradient(90% 80% at 50% 120%, rgba(0,0,0,0.28), rgba(0,0,0,0) 60%)",
                }}
              />

              {/* ---------- Background watermark echoes (parallax) ---------- */}
              <div className="hero-a-in pointer-events-none absolute inset-0 select-none" style={{ animationDelay: "0.05s" }}>
                <span
                  className="hero-parallax absolute left-[9.5%] top-[15%] font-black leading-[0.86] tracking-[-0.01em] text-white/5"
                  style={{
                    fontSize: "18cqmin",
                    transform: "translate3d(calc(var(--mx) * -34px), calc(var(--my) * -22px), 0)",
                  }}
                >
                  Real
                </span>
                <span
                  className="hero-parallax absolute right-[1%] top-[30%] font-black leading-[0.86] tracking-[-0.02em] text-white/5"
                  style={{
                    fontSize: "20cqmin",
                    transform: "translate3d(calc(var(--mx) * -30px), calc(var(--my) * -18px), 0)",
                  }}
                >
                  Good.
                </span>
              </div>

              {/* ---------- Floating particles ---------- */}
              <div className="pointer-events-none absolute inset-0">
                {PARTICLES.map((p, i) => (
                  <span
                    key={i}
                    className="hero-particle absolute rounded-full"
                    style={{
                      left: p.left,
                      top: p.top,
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                      opacity: p.op,
                      filter: p.blur ? `blur(${p.blur}px)` : undefined,
                      boxShadow: `0 0 ${p.size * 1.5}px ${p.color}`,
                      ["--pdur" as string]: p.pdur,
                      ["--pdelay" as string]: p.pdelay,
                      ["--px1" as string]: p.px1,
                      ["--py1" as string]: p.py1,
                      ["--px2" as string]: p.px2,
                      ["--py2" as string]: p.py2,
                      ["--popacity" as string]: p.op,
                    }}
                  />
                ))}
              </div>

            </div>
            {/* ── end navy panel. Everything below is a sibling of it, NOT a
               child: the panel's clip-path creates a stacking context, so any
               z-index set inside it is trapped there and the pack stage would
               paint over the display type and stat cards regardless. ── */}

            {/* ---------- Left floating stat card ---------- */}
            <div
              className="hero-a-up group absolute left-[4%] top-[45%] z-40"
              style={{ width: "16%", maxWidth: 200, animationDelay: "0.65s" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="hero-float relative aspect-square w-[3.6cqw] min-w-10.5 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:scale-110"
                  style={{ backgroundColor: GREEN_DARK }}
                >
                  <Image src="/products/peri-peri-bites.webp" alt="" fill className="object-contain p-1" sizes="56px" />
                </div>
                <p className="font-semibold leading-tight text-white" style={{ fontSize: "clamp(12px, 1.1cqw, 16px)" }}>
                  100%
                  <br />
                  Halal
                </p>
              </div>
            </div>

            {/* left connector: line drawn from under the card out to a dot at the image. */}
            <div
              className="pointer-events-none absolute left-[4%] top-[55%] z-40 flex items-center"
              style={{ width: "31%" }}
            >
              <div
                className="hero-line hero-flow-track relative h-px flex-1 overflow-visible bg-white/40"
                style={{ ["--line-origin" as string]: "left", animationDelay: "0.95s" }}
              >
                <span className="hero-flow absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.7)]" />
              </div>
              <span className="hero-dot h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white" />
            </div>

            {/* ---------- Right floating stat card ---------- */}
            <div
              className="hero-a-up group absolute right-[4%] top-[53%] z-40"
              style={{ width: "17%", maxWidth: 210, animationDelay: "0.75s" }}
            >
              <div className="flex items-center justify-end gap-3">
                <p className="text-right font-semibold leading-tight text-white" style={{ fontSize: "clamp(12px, 1.1cqw, 16px)" }}>
                  Made in
                  <br />
                  <span className="font-bold">Qatar</span>
                </p>
                <div
                  className="hero-float relative aspect-square w-[3.6cqw] min-w-10.5 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:scale-110"
                  style={{ backgroundColor: GREEN_DARK, animationDelay: "1.5s" }}
                >
                  <Image src="/products/nuggets.webp" alt="" fill className="object-contain p-1" sizes="56px" />
                </div>
              </div>
            </div>

            {/* right connector: a dot at the image → line drawn back under the card. */}
            <div
              className="pointer-events-none absolute right-[4%] top-[61%] z-40 flex items-center"
              style={{ width: "30%" }}
            >
              <span className="hero-dot h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white" />
              <div
                className="hero-line relative h-px flex-1 overflow-visible bg-white/40"
                style={{ ["--line-origin" as string]: "right", animationDelay: "1.05s" }}
              >
                <span className="hero-flow absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.7)]" style={{ animationDelay: "1.8s" }} />
              </div>
            </div>

            {/* ---------- Foreground "Real" (per-letter) ---------- */}
            <span
              className="pointer-events-none absolute left-[12%] top-[19%] z-40 font-extrabold leading-[0.9] tracking-[-0.02em] text-white"
              style={{ fontSize: "13.5cqmin" }}
            >
              <Letters text="Real" base={0.35} />
            </span>

            {/* ===================== CENTRE — 360° PACK ASSEMBLY =====================
              Spans the full panel so SLOTS' x/y read as plain % of the panel,
              and so packs flying in from 360° cross the cream frame unclipped. */}
            <div className="absolute inset-0 z-20">
              {/* slow rotating conic halo — sized to the cluster, not the panel */}
              <div
                className="hero-conic pointer-events-none absolute left-1/2 top-[44%] h-[78%] w-[52%] rounded-full"
                style={{
                  transform: "translate(-50%, -50%)",
                  opacity: 0.16,
                  background:
                    "conic-gradient(from 0deg, rgba(201,162,39,0), rgba(201,162,39,0.5), rgba(255,255,255,0.15), rgba(201,162,39,0), rgba(201,162,39,0.4), rgba(201,162,39,0))",
                  filter: "blur(26px)",
                }}
              />
              {/* soft radial glow */}
              <div
                className="hero-glow pointer-events-none absolute left-1/2 top-[44%] h-[58%] w-[48%] rounded-full"
                style={{
                  transform: "translate(-50%, -50%)",
                  opacity: 0.14,
                  background: "radial-gradient(closest-side, rgba(255,255,255,1), rgba(255,255,255,0))",
                  filter: "blur(34px)",
                }}
              />
              {/* cursor parallax wrapper */}
              <div
                className="hero-parallax relative h-full w-full"
                style={{ transform: "translate3d(calc(var(--mx) * 22px), calc(var(--my) * 18px), 0)" }}
              >
                <div className="hero-float relative h-full w-full">
                  {PRODUCTS.map((p, i) => (
                    <Pack
                      key={p.id}
                      product={p}
                      index={i}
                      assembled={assembled}
                      active={focusId === p.id}
                      dimmed={!!focusId && focusId !== p.id}
                      reduced={reduced}
                      onSelect={handleSelect}
                      onHover={setHoveredId}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ---------- Foreground "Good." — gold, per-letter, sits in front
               of the cluster and over the open panel on the right ---------- */}
            <span
              className="hero-better pointer-events-none absolute right-[4%] top-[37%] z-40 font-extrabold leading-[0.9] tracking-[-0.02em]"
              style={{ fontSize: "15cqmin", textShadow: "0 10px 34px rgba(0,0,0,0.4)" }}
            >
              <Letters text="Good." base={0.55} />
            </span>

            {/* ===================== BOTTOM CREAM ZONE — LEFT ===================== */}
            <div className="hero-a-up absolute bottom-0 left-0 z-40 w-[28%] px-[4%] pb-[4%]" style={{ animationDelay: "0.9s" }}>
              <div className="flex items-center gap-3 pt-[4%]">
                <a
                  href="tel:+97470066222"
                  className="hero-sheen flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 ease-out hover:scale-110"
                  style={{ backgroundColor: YELLOW }}
                >
                  <Phone className="h-4 w-4" style={{ color: GREEN }} />
                </a>
                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ease-out hover:scale-110 hover:border-current"
                  style={{ borderColor: `${GREEN}4D`, color: GREEN }}
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
              <div className="my-3 h-px w-full" style={{ backgroundColor: `${GREEN}26` }} />
              <p className="font-bold leading-[1.18]" style={{ color: INK, fontSize: "clamp(15px, 1.65cqw, 24px)" }}>
                Nature helps people
                <br />
                build healthier
                <br />
                eating habits
              </p>
            </div>

            {/* ================ BOTTOM NAVY PENINSULA — CENTER CTA =============== */}
            <div className="hero-a-in absolute bottom-[2.5%] left-1/2 z-40 w-[38%] -translate-x-1/2 text-center" style={{ animationDelay: "1s" }}>
              <p className="mb-3 font-medium text-white/90" style={{ fontSize: "clamp(11px, 0.95cqw, 15px)" }}>
                Bring home the restaurant experience — tap any pack to see what&apos;s inside.
              </p>
              <a
                href="#range"
                className="mt-2 -mb-12 hero-sheen group inline-flex items-center gap-2 rounded-full px-7 py-3 font-bold tracking-[0.08em] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg"
                style={{ backgroundColor: CREAM, color: GREEN, fontSize: "clamp(10px, 0.82cqw, 13px)" }}
              >
                EXPLORE THE RANGE
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </a>
            </div>

            {/* ===================== BOTTOM CREAM ZONE — RIGHT ===================== */}
            <div className="hero-a-up absolute bottom-0 right-0 z-40 w-[28%] px-[4%] pb-[4%] text-right" style={{ animationDelay: "0.95s" }}>
              <div className="flex justify-end pt-[4%]">
                <a
                  href="#watch"
                  className="hero-sheen group inline-flex items-center gap-2 rounded-full py-2 pl-3 pr-4 font-bold tracking-[0.08em] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ backgroundColor: YELLOW, color: GREEN, fontSize: "clamp(10px, 0.82cqw, 13px)" }}
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:scale-110"
                    style={{ backgroundColor: GREEN }}
                  >
                    <Play className="ml-0.5 h-2.5 w-2.5 fill-white text-white" />
                  </span>
                  WATCH VIDEO
                </a>
              </div>
              <div className="my-3 h-px w-full" style={{ backgroundColor: `${GREEN}26` }} />
              <div className="flex items-center justify-end gap-2">
                <span
                  className="font-extrabold leading-none tracking-[-0.02em] tabular-nums"
                  style={{ color: INK, fontSize: "clamp(28px, 3cqw, 46px)" }}
                >
                  {count}M
                </span>
                <span className="text-left leading-tight" style={{ color: `${INK}B3`, fontSize: "clamp(9px, 0.8cqw, 12px)" }}>
                  Healthy meals
                  <br />
                  personalized
                </span>
              </div>
              <a
                href="#nutrition"
                className="mt-2 inline-block font-semibold underline underline-offset-4 transition-all duration-300 ease-out hover:underline-offset-[6px] hover:opacity-70"
                style={{ color: GREEN, fontSize: "clamp(10px, 0.82cqw, 13px)" }}
              >
                EXPLORE NUTRITION
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ DETAIL DRAWER — opens below the hero on pack click ============ */}
      <ProductDrawer
        product={shown}
        open={!!selectedId}
        onClose={handleClose}
        drawerRef={drawerRef}
      />
    </>
  );
}
