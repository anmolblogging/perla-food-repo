"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Phone, ArrowRight, Play } from "lucide-react";



const HERO_IMAGE_SRC = "/hero-meat.png"; // Natuarl ham + charcuterie cut-out (transparent PNG)
const GREEN = "#0F3C6D"; // panel — Brand blue
const GREEN_DARK = "#0A294A"; // thumbnail card backing — darker navy
const YELLOW = "#FFBA00"; // accent — Brand yellow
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

// ============================================================
// Hero-meat polymap — 4 regions the user hand-traced over
// hero-meat.png. The image native size is ~1280×1180 so we use
// viewBox="0 0 1280 1180". Each piece starts off-screen and flies
// in to its natural position on mount.
// ============================================================
const MEAT_VIEWBOX_W = 1280;
const MEAT_VIEWBOX_H = 1180;

const MEAT_PIECES: {
  id: string;
  label: string;
  sub: string;
  badge: string;
  desc: string;
  points: string;
  from: { x: number; y: number; r: number };
}[] = [
    {
      id: "main",
      label: "Premium Natuarl Ham",
      sub: "Whole Glazed Cut",
      badge: "Best Seller",
      desc: "Slow-roasted over hickory with a honey-spice glaze. Natuarl certified, hand-trimmed for perfect marbling and a tender, juicy finish.",
      points:
        "178,658,178,635,191,622,212,621,230,621,230,612,220,605,213,592,207,586,207,566,211,546,222,541,230,538,230,523,227,508,227,499,239,491,247,483,245,472,242,451,239,434,245,419,255,414,267,412,282,418,298,425,310,436,317,416,319,391,325,368,328,346,338,325,346,304,357,271,374,264,395,259,417,259,419,231,420,211,432,200,441,189,466,172,487,162,518,155,621,159,690,176,741,181,770,190,800,196,853,206,890,221,922,238,952,257,971,275,1002,318,1014,335,1032,365,1053,406,1069,446,1085,482,1101,527,1103,540,925,575,198,669,237,701,268,723,306,748,344,775,383,799,406,809,419,791,427,773,449,770,488,774,540,796,567,818,590,838,618,834,647,809,682,786,713,767,734,758,741,698,750,705,748,739,773,719,782,675,779,658,793,676,799,667,791,640,807,663,819,666,820,648,830,664,839,663,850,675,864,649,890,627,925,610,963,601,1008,605,1037,620,1052,631,1087,639,1114,643,1150,643,1189,648,1206,632,1213,604,1210,579,1194,562,1174,548,1140,543,343,655,221,688,1079,459,1135,586,1164,610,1113,547,194,666,348,726,198,669",
      from: { x: 0, y: -900, r: -8 },
    },
    {
      id: "salami",
      label: "Artisanal Salami",
      sub: "Dry-Cured Sausage",
      badge: "Fan Favourite",
      desc: "Air-dried for 6 weeks with a blend of black pepper, fennel & smoked paprika. No nitrates added, ",
      points:
        "168,647,117,639,92,641,85,651,65,661,48,696,48,726,59,754,65,766,73,776,89,799,136,852,182,898,238,949,254,958,277,940,318,913,368,902,386,902,392,852,378,816,344,776,386,893,443,918,471,947,526,945,545,951,593,919,630,921,631,880,588,837,477,769,403,801",
      from: { x: -900, y: 400, r: 14 },
    },
    {
      id: "charcuterie",
      label: "Natuarl Charcuterie",
      sub: "Curated Cold Cuts",
      badge: "Premium Range",
      desc: "A chef-curated board of premium Natuarl cold cuts — coppa, bresaola, and turkey prosciutto, aged to perfection.",
      points:
        "88,894,82,930,49,958,49,990,69,1016,106,1043,139,1043,177,1055,220,1053,235,1052,245,1091,298,1122,328,1119,346,1129,395,1150,433,1150,454,1135,490,1147,527,1145,558,1137,585,1118,618,1144,667,1137,693,1122,712,1098,740,1057,740,1032,729,1002,706,957,665,934,591,928,552,954,484,962,407,903,332,905,253,966,159,882",
      from: { x: -700, y: 900, r: -12 },
    },
    {
      id: "deli",
      label: "Spiced Deli Selection",
      sub: "Heritage Blend",
      badge: "New Arrival",
      desc: "A vibrant mix of spiced Natuarl meats — merguez, kofta strips, and harissa turkey — perfect for sharing platters.",
      points:
        "896,1099,837,1125,793,1122,767,1098,751,1071,742,1049,732,1014,725,989,708,971,689,951,663,935,652,926,659,908,668,896,691,865,717,862,737,849,751,824,761,806,781,802,790,781,815,781,834,760,871,754,911,744,936,736,960,733,987,732,1018,744,1038,751,1092,764,1132,779,1177,794,1223,819,1253,846,1257,862,1249,889,1233,905,1219,917,1212,945,1196,966,1164,988,1128,998,1095,1003,1054,1026,1021,1030,994,1044,967,1047,960,1060,950,1073,929,1088",
      from: { x: 900, y: 800, r: 16 },
    },
  ];

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 12
      : 0
  );

  // Polymap animation states
  const [assemble, setAssemble] = useState(false);
  const [settled, setSettled] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<string | null>(null);
  const [hoveredPiece, setHoveredPiece] = useState<string | null>(null);
  const [blinkId, setBlinkId] = useState<string | null>(null);

  // Trigger fly-in animation then crossfade to full image
  useEffect(() => {
    const raf = requestAnimationFrame(() => setAssemble(true));
    const t = setTimeout(() => setSettled(true), 1800);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, []);

  // Once settled, run a one-time blink tour through each piece
  useEffect(() => {
    if (!settled) return;
    const ids = MEAT_PIECES.map((p) => p.id);
    const ON = 500;
    const GAP = 160;
    const STEP = ON + GAP;
    const timers: ReturnType<typeof setTimeout>[] = [];
    ids.forEach((id, i) => {
      timers.push(setTimeout(() => setBlinkId(id), 600 + i * STEP));
      timers.push(setTimeout(() => setBlinkId((cur) => (cur === id ? null : cur)), 600 + i * STEP + ON));
    });
    return () => timers.forEach(clearTimeout);
  }, [settled]);

  const handlePieceClick = useCallback(
    (id: string) => setSelectedPiece((prev) => (prev === id ? null : id)),
    [],
  );

  // (removed mobile state) — layout responsiveness handled via CSS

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

  // "12M" count-up on first paint (skipped for reduced motion).
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // initial count is set via useState initializer for reduced-motion users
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
              <h1 className="text-4xl font-black text-white mb-2">Eat</h1>
              <h1 className="text-4xl font-black text-[#FFBA00] mb-6">Better.</h1>

              {/* Subtext */}
              <p className="text-sm font-medium text-white/90 mb-4">
                Discover a new way to experience organic food.
              </p>

              {/* CTA Button */}
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0F3C6D] hover:bg-[#FFBA00] transition-colors"
              >
                GET STARTED
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>

            {/* Product Image */}
            <div className="relative w-full h-48 mb-6">
              <Image
                src={HERO_IMAGE_SRC}
                alt="Organic produce"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Stat Cards - Vertical Layout */}
            <div className="space-y-3">
              {/* Left Stat */}
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                  <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-[#0A294A] shrink-0">
                  <Image
                    src={HERO_IMAGE_SRC}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">100%</p>
                  <p className="text-xs font-semibold text-white/90">Organic</p>
                </div>
              </div>

              {/* Right Stat */}
              <div className="flex items-center justify-between gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div>
                  <p className="text-xs font-bold text-white">Farm to</p>
                  <p className="text-xs font-bold text-white">Table</p>
                </div>
                <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-[#0A294A] shrink-0">
                  <Image
                    src={HERO_IMAGE_SRC}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="space-y-4">
            {/* Left Info */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <a
                  href="tel:+1234567890"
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



              {/* ---------- Background watermark echoes (parallax) ---------- */}
              <div className="hero-a-in pointer-events-none absolute inset-0 select-none" style={{ animationDelay: "0.05s" }}>
                <span
                  className="hero-parallax absolute left-[9.5%] top-[15%] font-black leading-[0.86] tracking-[-0.01em] text-white/5"
                  style={{
                    fontSize: "18cqmin",
                    transform: "translate3d(calc(var(--mx) * -34px), calc(var(--my) * -22px), 0)",
                  }}
                >
                  Eat
                </span>
                <span
                  className="hero-parallax absolute right-[1%] top-[30%] font-black leading-[0.86] tracking-[-0.02em] text-white/5"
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
                    className="hero-float relative aspect-square w-[3.6cqw] min-w-10.5 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:scale-110"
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
                    className="hero-float relative aspect-square w-[3.6cqw] min-w-10.5 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:scale-110"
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

            {/* ===================== CENTER PRODUCT IMAGE (Polymap) ===================== */}
            <div className="hero-a-pop absolute left-[20%] top-[6%] h-[80%] w-[60%]" style={{ animationDelay: "0.4s" }}>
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
              {/* soft radial glow */}
              <div
                className="hero-glow pointer-events-none absolute left-1/2 top-[46%] h-[66%] w-[84%] rounded-full"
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
                style={{ transform: "translate3d(calc(var(--mx) * 30px), calc(var(--my) * 26px), 0)" }}
              >
                <div className="hero-float relative h-full w-full">
                  <div className="hero-breath relative h-full w-full">

                    {/* SVG layer 1: clip paths + animated flying slices */}
                    <svg
                      viewBox={`0 0 ${MEAT_VIEWBOX_W} ${MEAT_VIEWBOX_H}`}
                      className="absolute inset-0 w-full h-full z-10"
                      preserveAspectRatio="xMidYMid meet"
                      style={{ pointerEvents: "none", filter: "drop-shadow(0 28px 44px rgba(0,0,0,0.55))" }}
                    >
                      <defs>
                        {MEAT_PIECES.map((p) => (
                          <clipPath key={p.id} id={`hero-clip-${p.id}`} clipPathUnits="userSpaceOnUse">
                            <polygon points={p.points} />
                          </clipPath>
                        ))}
                      </defs>

                      {/* Full assembled image — fades in once all slices settle */}
                      <image
                        href={HERO_IMAGE_SRC}
                        width={MEAT_VIEWBOX_W}
                        height={MEAT_VIEWBOX_H}
                        style={{
                          opacity: settled ? 1 : 0,
                          transition: "opacity 0.7s ease",
                        }}
                      />

                      {/* Flying primal slices — each clipped to its polygon */}
                      {MEAT_PIECES.map((p, i) => {
                        const delay = i * 0.09;
                        return (
                          <image
                            key={p.id}
                            href={HERO_IMAGE_SRC}
                            width={MEAT_VIEWBOX_W}
                            height={MEAT_VIEWBOX_H}
                            clipPath={`url(#hero-clip-${p.id})`}
                            style={{
                              transformBox: "view-box",
                              transformOrigin: `${MEAT_VIEWBOX_W / 2}px ${MEAT_VIEWBOX_H / 2}px`,
                              transform: assemble
                                ? "none"
                                : `translate(${p.from.x}px, ${p.from.y}px) rotate(${p.from.r}deg)`,
                              opacity: settled ? 0 : assemble ? 1 : 0,
                              transition: settled
                                ? "opacity 0.5s ease"
                                : `transform 0.95s cubic-bezier(.2,.75,.25,1) ${delay}s, opacity 0.45s ease ${delay}s`,
                            }}
                          />
                        );
                      })}

                      {/* Flying golden outlines — each following its primal slice on startup */}
                      {MEAT_PIECES.map((p, i) => {
                        const delay = i * 0.09;
                        return (
                          <polygon
                            key={`outline-${p.id}`}
                            points={p.points}
                            fill="rgba(255, 186, 0, 0.14)"
                            stroke="#FFBA00"
                            strokeWidth={3}
                            style={{
                              transformBox: "view-box",
                              transformOrigin: `${MEAT_VIEWBOX_W / 2}px ${MEAT_VIEWBOX_H / 2}px`,
                              transform: assemble
                                ? "none"
                                : `translate(${p.from.x}px, ${p.from.y}px) rotate(${p.from.r}deg)`,
                              opacity: settled ? 0 : assemble ? 0.8 : 0,
                              transition: settled
                                ? "opacity 0.6s ease"
                                : `transform 0.95s cubic-bezier(.2,.75,.25,1) ${delay}s, opacity 0.45s ease ${delay}s`,
                            }}
                          />
                        );
                      })}
                    </svg>

                    {/* SVG layer 2: interactive polygon overlay (hover + click) */}
                    <svg
                      viewBox={`0 0 ${MEAT_VIEWBOX_W} ${MEAT_VIEWBOX_H}`}
                      className="absolute inset-0 w-full h-full z-20"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      {MEAT_PIECES.map((p) => {
                        const isSelected = selectedPiece === p.id;
                        const isHovered = hoveredPiece === p.id;
                        const isBlink = blinkId === p.id;
                        const isActive = isSelected || isHovered || isBlink;
                        return (
                          <polygon
                            key={p.id}
                            points={p.points}
                            fill={isActive ? "rgba(201,162,39,0.42)" : "transparent"}
                            stroke={isActive ? "rgba(255,255,255,0.85)" : "transparent"}
                            strokeWidth={isActive ? 4 : 0}
                            style={{
                              cursor: "pointer",
                              transition: "fill 0.28s ease, stroke 0.28s ease, stroke-width 0.28s ease",
                            }}
                            onClick={() => handlePieceClick(p.id)}
                            onMouseEnter={() => setHoveredPiece(p.id)}
                            onMouseLeave={() => setHoveredPiece(null)}
                          />
                        );
                      })}
                    </svg>

                    {/* ── Hover / Click detail tooltip ── */}
                    {(() => {
                      const activePiece = MEAT_PIECES.find(
                        (p) => p.id === (hoveredPiece ?? selectedPiece)
                      );
                      const show = !!(hoveredPiece || selectedPiece);
                      return (
                        <div
                          className="pointer-events-none absolute bottom-[-2%] left-1/2 z-30"
                          style={{
                            transform: show
                              ? "translateX(-50%) translateY(0)"
                              : "translateX(-50%) translateY(14px)",
                            opacity: show ? 1 : 0,
                            transition: "opacity 0.28s ease, transform 0.32s cubic-bezier(.2,.75,.25,1)",
                            minWidth: 240,
                            maxWidth: 320,
                          }}
                        >
                          {activePiece && (
                            <div
                              style={{
                                background: "rgba(30,12,8,0.92)",
                                backdropFilter: "blur(14px)",
                                border: "1px solid rgba(201,162,39,0.45)",
                                borderRadius: 12,
                                padding: "14px 18px",
                                boxShadow: "0 8px 32px rgba(0,0,0,0.55), 0 0 0 1px rgba(201,162,39,0.12)",
                              }}
                            >
                              {/* Badge */}
                              <span
                                style={{
                                  display: "inline-block",
                                  background: YELLOW,
                                  color: GREEN,
                                  fontFamily: DISPLAY,
                                  fontSize: 9,
                                  fontWeight: 800,
                                  letterSpacing: "0.18em",
                                  textTransform: "uppercase",
                                  borderRadius: 4,
                                  padding: "2px 8px",
                                  marginBottom: 8,
                                }}
                              >
                                {activePiece.badge}
                              </span>
                              {/* Title row */}
                              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
                                <span
                                  style={{
                                    fontFamily: DISPLAY,
                                    fontWeight: 700,
                                    fontSize: "clamp(13px,1.2cqw,16px)",
                                    color: "#F4EBDC",
                                    letterSpacing: "0.02em",
                                  }}
                                >
                                  {activePiece.label}
                                </span>
                                <span
                                  style={{
                                    fontFamily: DISPLAY,
                                    fontSize: 10,
                                    fontWeight: 500,
                                    color: "rgba(244,235,220,0.5)",
                                    letterSpacing: "0.06em",
                                  }}
                                >
                                  {activePiece.sub}
                                </span>
                              </div>
                              {/* Description */}
                              <p
                                style={{
                                  fontFamily: DISPLAY,
                                  fontSize: "clamp(10px,0.9cqw,12px)",
                                  color: "rgba(244,235,220,0.72)",
                                  lineHeight: 1.6,
                                  margin: 0,
                                }}
                              >
                                {activePiece.desc}
                              </p>
                              {/* Gold divider + CTA hint */}
                              <div
                                style={{
                                  marginTop: 10,
                                  borderTop: "1px solid rgba(201,162,39,0.25)",
                                  paddingTop: 8,
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6,
                                }}
                              >
                                <span style={{ color: YELLOW, fontSize: 12 }}>✦</span>
                                <span
                                  style={{
                                    fontFamily: DISPLAY,
                                    fontSize: 10,
                                    fontWeight: 700,
                                    color: YELLOW,
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                  }}
                                >
                                  100% Natuarl Certified
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}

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
                className="mt-2 -mb-12 hero-sheen group inline-flex items-center gap-2 rounded-full px-7 py-3 font-bold tracking-[0.08em] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg"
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
    </>
  );
}
