"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Phone, ArrowRight, Play } from "lucide-react";

/**
 * HeroSection — landing hero matched to the reference mock, recolored to the
 * DNFI Factory palette so it shares the theme of every section below it. Fits
 * within the viewport (100dvh), edge to edge, with a thin rounded cream border
 * framing a maroon notched panel.
 *
 * THEME (shared with the DNFI sections)
 * - Palette: deep maroon panel (#6E1F30) + warm gold accent (#C9A227),
 *   cream frame/base (#F4EBDC), dark ink text (#2A1712).
 * - Center product shot (halal ham + charcuterie cut-out) hangs slightly past
 *   the panel's notch, flanked by two floating "connector" stat cards
 *   (100% Organic / Farm to Table).
 *
 * lucide-react doesn't ship brand/logo icons — LinkedIn is inline SVG.
 */

const HERO_IMAGE_SRC = "/hero-meat.png"; // halal ham + charcuterie cut-out (transparent PNG)
const GREEN = "#6E1F30"; // panel — DNFI maroon
const GREEN_DARK = "#4A1420"; // thumbnail card backing — darker maroon
const YELLOW = "#C9A227"; // accent — DNFI gold
const INK = "#2A1712"; // dark ink text
const CREAM = "#F4EBDC"; // frame + base, matches the site background

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

// Notch outline for the panel, as an SVG clip-path in objectBoundingBox
// units (0..1 of the element box, so x = fraction of width, y = fraction of
// height — the same mapping the old polygon percentages used). Every bend is
// a quadratic Bézier (Q) so the corners flow as true fillets instead of the
// straight two-point chamfers a polygon() clip is limited to. Symmetric about
// x = 0.5. Rendered via <clipPath id="hero-notch"> below.
const NOTCH_PATH =
  "M0,0 L1,0 L1,0.59 " +
  "Q1,0.62 0.97,0.62 L0.895,0.62 " + // right edge → shoulder
  "Q0.85,0.62 0.824,0.663 L0.703,0.862 " + // shoulder → slope
  "Q0.68,0.9 0.68,0.93 L0.68,0.945 " + // slope → peninsula side
  "Q0.68,0.97 0.65,0.97 L0.35,0.97 " + // side → peninsula base
  "Q0.32,0.97 0.32,0.945 L0.32,0.93 " + // base → side (mirror)
  "Q0.32,0.9 0.297,0.862 L0.176,0.663 " + // side → slope (mirror)
  "Q0.15,0.62 0.105,0.62 L0.03,0.62 " + // slope → shoulder (mirror)
  "Q0,0.62 0,0.59 Z"; // shoulder → left edge

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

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

  // Fit the hero into exactly the space *below* the sticky site header, so the
  // whole composition is visible on first load without scrolling. The header
  // sits in normal flow above this section, so the section's distance from the
  // top of the document equals the header's height. Re-measure on resize and
  // once webfonts have loaded (they can change the header's height).
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      const headerH = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
      el.style.height = `calc(100dvh - ${headerH}px)`;
    };
    fit();
    window.addEventListener("resize", fit, { passive: true });
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(fit).catch(() => {});
    }
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100dvh", backgroundColor: CREAM, ["--mx" as string]: 0, ["--my" as string]: 0 }}
    >
      {/* SVG clip-path that gives the panel its smoothly-curved notch. */}
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <clipPath id="hero-notch" clipPathUnits="objectBoundingBox">
            <path d={NOTCH_PATH} />
          </clipPath>
        </defs>
      </svg>
      <div
        className="relative h-full w-full"
        style={{ padding: "clamp(8px, 1.1vw, 14px)" }}
      >
        <div
          className="relative h-full w-full overflow-hidden"
          style={{ borderRadius: "clamp(20px, 3vw, 40px)" }}
        >
          {/* ===================== GREEN NOTCHED PANEL ===================== */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: GREEN, clipPath: "url(#hero-notch)" }}
          >
            {/* ---------- Eyebrow (header nav removed — the site-wide Nav
                 now sits above the hero) ---------- */}
            <p
              className="hero-a-in pt-[6.5%] text-center text-[11px] font-semibold tracking-[0.35em]"
              style={{ color: YELLOW, animationDelay: "0.15s" }}
            >
              AI&#8209;POWERED ORGANIC LIVING
            </p>

            {/* ---------- Background watermark text (parallax) ----------
                 Each faint word is anchored directly behind its foreground
                 twin (left-[13%]/top-[20%] Eat, right-[2%]/top-[39%] Better.),
                 just larger, so the solid word reads as sitting on top of its
                 own echo. */}
            <div className="hero-a-in pointer-events-none absolute inset-0 select-none">
              <span
                className="hero-parallax absolute left-[10%] top-[18%] text-[11vw] font-black leading-[0.9] tracking-[-0.01em] text-white/[0.05]"
                style={{
                  transform:
                    "translate3d(calc(var(--mx) * -34px), calc(var(--my) * -22px), 0)",
                }}
              >
                Eat
              </span>
              <span
                className="hero-parallax absolute right-[-3%] top-[37%] text-[11vw] font-black leading-[0.9] tracking-[-0.02em] text-white/[0.05]"
                style={{
                  transform:
                    "translate3d(calc(var(--mx) * -34px), calc(var(--my) * -22px), 0)",
                }}
              >
                Better.
              </span>
            </div>

            {/* ---------- Foreground "Eat" / "Better." ---------- */}
            <span
              className="hero-a-left absolute left-[13%] top-[20%] text-[7.2vw] font-black leading-[0.9] tracking-[-0.01em] text-white"
              style={{ animationDelay: "0.35s" }}
            >
              Eat
            </span>
            <span
              className="hero-a-right absolute right-[2%] top-[39%] text-[8.4vw] font-black leading-[0.9] tracking-[-0.02em]"
              style={{ color: YELLOW, animationDelay: "0.45s" }}
            >
              Better.
            </span>

            {/* ---------- Left floating stat card ---------- */}
            <div
              className="hero-a-up group absolute left-[4.5%] top-[43%] w-[14%] max-w-[190px]"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ backgroundColor: GREEN_DARK }}
                >
                  <Image
                    src={HERO_IMAGE_SRC}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <p className="text-[13px] font-semibold leading-tight text-white">
                  100%
                  <br />
                  Organic
                </p>
              </div>
            </div>

            {/* left connector: one continuous line from under the "100%
                Organic" card out to a dot that meets the centered image. */}
            <div
              className="hero-a-in pointer-events-none absolute top-[49%] left-[4.5%] flex items-center"
              style={{ width: "29.5%", animationDelay: "0.95s" }}
            >
              <div className="h-px flex-1 bg-white/40" />
              <span className="hero-dot h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white" />
            </div>

            {/* ---------- Right floating stat card ---------- */}
            <div
              className="hero-a-up group absolute right-[5%] top-[52%] w-[15%] max-w-[210px]"
              style={{ animationDelay: "0.7s" }}
            >
              <div className="flex items-center justify-end gap-3">
                <p className="text-right text-[13px] font-semibold leading-tight text-white">
                  Farm to
                  <br />
                  <span className="font-bold">Table</span>
                </p>
                <div
                  className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ backgroundColor: GREEN_DARK }}
                >
                  <Image
                    src={HERO_IMAGE_SRC}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
              </div>
            </div>

            {/* right connector: a dot meeting the image → one continuous line
                running under the "Farm to Table" card. */}
            <div
              className="hero-a-in pointer-events-none absolute top-[58%] right-[5%] flex items-center"
              style={{ width: "29%", animationDelay: "1s" }}
            >
              <span className="hero-dot h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white" />
              <div className="h-px flex-1 bg-white/40" />
            </div>
          </div>

          {/* ===================== CENTER PRODUCT IMAGE ===================== */}
          {/* Sized/positioned to hang slightly past the green panel's bottom
              edge into the notch/peninsula zone, like the reference. */}
          {/* left-[27%] centres the 46%-wide box without a transform, leaving
              the entrance-pop and parallax transforms free to do their thing. */}
          <div
            className="hero-a-pop absolute left-[26%] top-[15%] h-[62%] w-[48%]"
            style={{ animationDelay: "0.4s" }}
          >
            {/* soft radial glow that slowly breathes behind the produce */}
            <div
              className="hero-glow pointer-events-none absolute left-1/2 top-[46%] h-[64%] w-[82%] rounded-full"
              style={{
                transform: "translate(-50%, -50%)",
                opacity: 0.14,
                background:
                  "radial-gradient(closest-side, rgba(255,255,255,1), rgba(255,255,255,0))",
                filter: "blur(34px)",
              }}
            />
            {/* cursor parallax */}
            <div
              className="hero-parallax relative h-full w-full"
              style={{
                transform:
                  "translate3d(calc(var(--mx) * 28px), calc(var(--my) * 24px), 0)",
              }}
            >
              {/* gentle idle float */}
              <div className="hero-float relative h-full w-full">
                <Image
                  src={HERO_IMAGE_SRC}
                  alt="Halal glazed ham and charcuterie selection"
                  fill
                  priority
                  className="object-contain object-bottom drop-shadow-[0_28px_38px_rgba(0,0,0,0.45)]"
                  sizes="(max-width: 768px) 80vw, 47vw"
                />
              </div>
            </div>
          </div>

          {/* ===================== BOTTOM WHITE ZONE — LEFT ===================== */}
          <div
            className="hero-a-up absolute left-0 bottom-0 w-[28%] px-[4%] pb-[4%]"
            style={{ animationDelay: "0.7s" }}
          >
            <div className="flex items-center gap-3 pt-[4%]">
              <a
                href="tel:+10000000000"
                className="flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 ease-out hover:scale-110"
                style={{ backgroundColor: YELLOW }}
              >
                <Phone className="h-4 w-4" style={{ color: GREEN }} />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ease-out hover:scale-110"
                style={{ borderColor: `${GREEN}4D` }}
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
            <div
              className="my-3 h-px w-full"
              style={{ backgroundColor: `${GREEN}26` }}
            />
            <p
              className="text-[19px] font-bold leading-[1.2]"
              style={{ color: INK }}
            >
              Nature helps people
              <br />
              build healthier
              <br />
              eating habits
            </p>
          </div>

          {/* ================ BOTTOM GREEN PENINSULA — CENTER CTA =============== */}
          <div className="hero-a-in absolute left-1/2 bottom-[2.5%] w-[36%] -translate-x-1/2 text-center" style={{ animationDelay: "0.85s" }}>
            <p className="mb-3 text-[12px] font-medium text-white/90">
              Discover a new way to experience organic food.
            </p>
            <a
              href="#get-started"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-bold tracking-[0.08em] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg"
              style={{ backgroundColor: CREAM, color: GREEN }}
            >
              GET STARTED
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </a>
          </div>

          {/* ===================== BOTTOM WHITE ZONE — RIGHT ===================== */}
          <div
            className="hero-a-up absolute right-0 bottom-0 w-[28%] px-[4%] pb-[4%] text-right"
            style={{ animationDelay: "0.75s" }}
          >
            <div className="flex justify-end pt-[4%]">
              <a
                href="#watch"
                className="group inline-flex items-center gap-2 rounded-full py-2 pl-3 pr-4 text-[11px] font-bold tracking-[0.08em] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg"
                style={{ backgroundColor: YELLOW, color: GREEN }}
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
            <div
              className="my-3 h-px w-full"
              style={{ backgroundColor: `${GREEN}26` }}
            />
            <div className="flex items-center justify-end gap-2">
              <span
                className="text-[40px] font-extrabold leading-none tracking-[-0.02em]"
                style={{ color: INK }}
              >
                12M
              </span>
              <span
                className="text-left text-[11px] leading-tight"
                style={{ color: `${INK}B3` }}
              >
                Healthy meals
                <br />
                personalized
              </span>
            </div>
            <a
              href="#nutrition"
              className="mt-2 inline-block text-[11px] font-semibold underline underline-offset-4 transition-all duration-300 ease-out hover:underline-offset-[6px] hover:opacity-70"
              style={{ color: GREEN }}
            >
              EXPLORE NUTRITION
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
