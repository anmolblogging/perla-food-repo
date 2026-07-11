"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Phone, ArrowRight, Play } from "lucide-react";

/**
 * HeroSection — landing hero rebuilt to match the reference composition
 * (proportions, sizing and framing) while keeping the DNFI Factory palette
 * and the existing product cut-out.
 *
 * SIZING MODEL
 * - The whole rounded panel is a *container* (`container-type: size`) and its
 *   width is capped to ~1.5× its height, centred, so on wide/short screens the
 *   composition tightens into the reference's balanced framing instead of
 *   spreading to the edges. Every display size is expressed in `cqw`
 *   (1% of the panel width) so the proportions hold at any viewport.
 *
 * THEME (shared with the DNFI sections)
 * - deep maroon panel (#6E1F30) + warm gold accent (#C9A227), cream frame
 *   (#F4EBDC), dark ink text (#2A1712). Display type is Poppins to match the
 *   reference's rounded geometric sans.
 *
 * lucide-react doesn't ship brand/logo icons — LinkedIn is inline SVG.
 */

const HERO_IMAGE_SRC = "/hero-meat.png"; // halal ham + charcuterie cut-out (transparent PNG)
const GREEN = "#6E1F30"; // panel — DNFI maroon
const GREEN_DARK = "#4A1420"; // thumbnail card backing — darker maroon
const YELLOW = "#C9A227"; // accent — DNFI gold
const INK = "#2A1712"; // dark ink text
const CREAM = "#F4EBDC"; // frame + base, matches the site background
const DISPLAY = "'Poppins', ui-sans-serif, system-ui, sans-serif";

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

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);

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
      document.fonts.ready.then(fit).catch(() => {});
    }
    return () => window.removeEventListener("resize", fit);
  }, []);

  // "12M" count-up on first paint (skipped for reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(12);
      return;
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

  return (
    <section
      ref={rootRef}
      className="relative w-full overflow-hidden"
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
          {/* ===================== MAROON NOTCHED PANEL ===================== */}
          <div className="absolute inset-0" style={{ backgroundColor: GREEN, clipPath: "url(#hero-notch)" }}>
            {/* subtle radial vignette for depth */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 90% at 50% 34%, rgba(255,255,255,0.05), rgba(0,0,0,0) 55%), radial-gradient(90% 80% at 50% 120%, rgba(0,0,0,0.28), rgba(0,0,0,0) 60%)",
              }}
            />

            {/* ---------- Eyebrow ---------- */}
            <p
              className="hero-a-in absolute left-1/2 top-[11%] -translate-x-1/2 whitespace-nowrap text-center font-semibold"
              style={{
                color: YELLOW,
                fontSize: "clamp(10px, 1.05cqw, 15px)",
                letterSpacing: "0.36em",
                animationDelay: "0.15s",
              }}
            >
              AI&#8209;POWERED ORGANIC LIVING
            </p>

            {/* ---------- Background watermark echoes (parallax) ---------- */}
            <div className="hero-a-in pointer-events-none absolute inset-0 select-none" style={{ animationDelay: "0.05s" }}>
              <span
                className="hero-parallax absolute left-[9.5%] top-[15%] font-black leading-[0.86] tracking-[-0.01em] text-white/[0.05]"
                style={{
                  fontSize: "18cqmin",
                  transform: "translate3d(calc(var(--mx) * -34px), calc(var(--my) * -22px), 0)",
                }}
              >
                Eat
              </span>
              <span
                className="hero-parallax absolute right-[1%] top-[30%] font-black leading-[0.86] tracking-[-0.02em] text-white/[0.05]"
                style={{
                  fontSize: "20cqmin",
                  transform: "translate3d(calc(var(--mx) * -30px), calc(var(--my) * -18px), 0)",
                }}
              >
                Better.
              </span>
            </div>

            {/* ---------- Foreground "Eat" (per-letter) ---------- */}
            <span
              className="absolute left-[12%] top-[19%] font-extrabold leading-[0.9] tracking-[-0.02em] text-white"
              style={{ fontSize: "13.5cqmin" }}
            >
              <Letters text="Eat" base={0.35} />
            </span>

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

            {/* ---------- Left floating stat card ---------- */}
            <div
              className="hero-a-up group absolute left-[4%] top-[45%]"
              style={{ width: "16%", maxWidth: 200, animationDelay: "0.65s" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="hero-float relative aspect-square w-[3.6cqw] min-w-[42px] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:scale-110"
                  style={{ backgroundColor: GREEN_DARK }}
                >
                  <Image src={HERO_IMAGE_SRC} alt="" fill className="object-cover" sizes="56px" />
                </div>
                <p className="font-semibold leading-tight text-white" style={{ fontSize: "clamp(12px, 1.1cqw, 16px)" }}>
                  100%
                  <br />
                  Organic
                </p>
              </div>
            </div>

            {/* left connector: line drawn from under the card out to a dot at the image. */}
            <div
              className="pointer-events-none absolute left-[4%] top-[55%] flex items-center"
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
              className="hero-a-up group absolute right-[4%] top-[53%]"
              style={{ width: "17%", maxWidth: 210, animationDelay: "0.75s" }}
            >
              <div className="flex items-center justify-end gap-3">
                <p className="text-right font-semibold leading-tight text-white" style={{ fontSize: "clamp(12px, 1.1cqw, 16px)" }}>
                  Farm to
                  <br />
                  <span className="font-bold">Table</span>
                </p>
                <div
                  className="hero-float relative aspect-square w-[3.6cqw] min-w-[42px] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:scale-110"
                  style={{ backgroundColor: GREEN_DARK, animationDelay: "1.5s" }}
                >
                  <Image src={HERO_IMAGE_SRC} alt="" fill className="object-cover" sizes="56px" />
                </div>
              </div>
            </div>

            {/* right connector: a dot at the image → line drawn back under the card. */}
            <div
              className="pointer-events-none absolute right-[4%] top-[61%] flex items-center"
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
          </div>

          {/* ===================== CENTER PRODUCT IMAGE ===================== */}
          <div className="hero-a-pop absolute left-[27%] top-[13%] h-[64%] w-[46%]" style={{ animationDelay: "0.4s" }}>
            {/* slow rotating conic halo */}
            <div
              className="hero-conic pointer-events-none absolute left-1/2 top-[46%] h-[92%] w-[92%] rounded-full"
              style={{
                transform: "translate(-50%, -50%)",
                opacity: 0.16,
                background:
                  "conic-gradient(from 0deg, rgba(201,162,39,0), rgba(201,162,39,0.5), rgba(255,255,255,0.15), rgba(201,162,39,0), rgba(201,162,39,0.4), rgba(201,162,39,0))",
                filter: "blur(26px)",
              }}
            />
            {/* soft radial glow that slowly breathes behind the produce */}
            <div
              className="hero-glow pointer-events-none absolute left-1/2 top-[46%] h-[66%] w-[84%] rounded-full"
              style={{
                transform: "translate(-50%, -50%)",
                opacity: 0.14,
                background: "radial-gradient(closest-side, rgba(255,255,255,1), rgba(255,255,255,0))",
                filter: "blur(34px)",
              }}
            />
            {/* cursor parallax */}
            <div
              className="hero-parallax relative h-full w-full"
              style={{ transform: "translate3d(calc(var(--mx) * 30px), calc(var(--my) * 26px), 0)" }}
            >
              {/* gentle idle float, then a slow breathing scale nested inside */}
              <div className="hero-float relative h-full w-full">
                <div className="hero-breath relative h-full w-full">
                  <Image
                    src={HERO_IMAGE_SRC}
                    alt="Halal glazed ham and charcuterie selection"
                    fill
                    priority
                    className="object-contain object-bottom drop-shadow-[0_28px_40px_rgba(0,0,0,0.5)]"
                    sizes="(max-width: 768px) 80vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Foreground "Better." — gold, per-letter, sits in front
               of the image and over the open panel on the right ---------- */}
          <span
            className="hero-better absolute right-[4%] top-[37%] font-extrabold leading-[0.9] tracking-[-0.02em]"
            style={{ fontSize: "15cqmin", textShadow: "0 10px 34px rgba(0,0,0,0.4)" }}
          >
            <Letters text="Better." base={0.55} />
          </span>

          {/* ===================== BOTTOM CREAM ZONE — LEFT ===================== */}
          <div className="hero-a-up absolute bottom-0 left-0 w-[28%] px-[4%] pb-[4%]" style={{ animationDelay: "0.9s" }}>
            <div className="flex items-center gap-3 pt-[4%]">
              <a
                href="tel:+10000000000"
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

          {/* ================ BOTTOM MAROON PENINSULA — CENTER CTA =============== */}
          <div className="hero-a-in absolute bottom-[2.5%] left-1/2 w-[38%] -translate-x-1/2 text-center" style={{ animationDelay: "1s" }}>
            <p className="mb-3 font-medium text-white/90" style={{ fontSize: "clamp(11px, 0.95cqw, 15px)" }}>
              Discover a new way to experience organic food.
            </p>
            <a
              href="#get-started"
              className="hero-sheen group inline-flex items-center gap-2 rounded-full px-7 py-3 font-bold tracking-[0.08em] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg"
              style={{ backgroundColor: CREAM, color: GREEN, fontSize: "clamp(10px, 0.82cqw, 13px)" }}
            >
              GET STARTED
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </a>
          </div>

          {/* ===================== BOTTOM CREAM ZONE — RIGHT ===================== */}
          <div className="hero-a-up absolute bottom-0 right-0 w-[28%] px-[4%] pb-[4%] text-right" style={{ animationDelay: "0.95s" }}>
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
  );
}
