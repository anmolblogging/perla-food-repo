"use client";

import Image from "next/image";
import { Phone, ArrowRight, Play } from "lucide-react";

/**
 * HeroSection — fits exactly within the viewport height (100dvh), edge to
 * edge horizontally, with a thin rounded white border all the way around.
 *
 * CHANGES IN THIS PASS
 * - Notch corners: the clip-path polygon previously had hard 90° corners at
 *   every bend (where the panel cuts inward to reveal white). Replaced each
 *   sharp vertex with a small two-point chamfer (~2 units along each
 *   adjacent edge) so corners read as softly rounded, matching the
 *   reference's filleted look, without needing an SVG arc path.
 * - Green: swapped to a more saturated forest green (#2E5843) — the old
 *   value read flat/grey next to the reference.
 * - Center image: bigger (w-[40%] vs 38%, taller box) and shifted so its
 *   bottom edge overlaps into the notch/peninsula transition, matching how
 *   the product photo hangs slightly past the green edge in the reference.
 * - Header: slightly more horizontal breathing room (px-[4.5%]) and top
 *   padding, closer to the reference's proportions.
 *
 * lucide-react doesn't ship brand/logo icons — LinkedIn is inline SVG.
 * HERO_IMAGE_SRC — point this at your product shot in /public.
 */

const HERO_IMAGE_SRC = "/hero-meat.png"; // <-- replace with your image
const GREEN = "#2E5843";

const NAV_LINKS = ["Products", "AI Nutrition", "Sourcing", "Recipes"];

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

// Clip-path for the green panel: top edge is straight (parent's
// border-radius handles top corner rounding). The bottom notch outline
// uses short two-point chamfers at every bend to fake a rounded fillet.
const PANEL_CLIP_PATH = `polygon(
  0% 0%,
  100% 0%,
  100% 60%,
  98% 62%,
  87% 62%,
  84% 63.7%,
  69% 88.3%,
  68% 92%,
  68% 95%,
  66% 97%,
  32% 97%,
  30% 95%,
  30% 92%,
  29% 88.3%,
  14% 63.7%,
  11% 62%,
  2% 62%,
  0% 60%
)`;

export default function HeroSection() {
  return (
    <section
      className="relative w-full bg-white overflow-hidden"
      style={{ height: "100dvh" }}
    >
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
            style={{ backgroundColor: GREEN, clipPath: PANEL_CLIP_PATH }}
          >
            {/* ---------- Header ---------- */}
            <div className="flex items-center justify-between px-[4.5%] pt-[3.6%]">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70">
                  <span className="text-[10px] font-bold tracking-tight text-white">
                    N
                  </span>
                </span>
                <span className="text-[15px] font-semibold tracking-[0.15em] text-white">
                  NOBLE
                </span>
              </div>

              <nav className="hidden md:flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-[13px] font-medium text-white/90 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </nav>

              <a
                href="#contact"
                className="flex items-center gap-2 rounded-full border border-white/70 px-4 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-white hover:bg-white hover:text-[#2E5843] transition-colors"
              >
                CONTACT US
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* ---------- Eyebrow ---------- */}
            <p className="mt-[2.2%] text-center text-[11px] font-semibold tracking-[0.35em] text-[#E3B23C]">
              AI&#8209;POWERED CLEAN PROTEIN
            </p>

            {/* ---------- Background watermark text ---------- */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-[5%] select-none">
              <span className="text-[7vw] font-black leading-none text-white/[0.05]">
                Eat
              </span>
              <span className="text-[7vw] font-black leading-none text-white/[0.05]">
                Better.
              </span>
            </div>

            {/* ---------- Foreground "Eat" / "Better." ---------- */}
            <span className="absolute left-[4.5%] top-[22%] text-[5vw] font-black leading-none text-white">
              Eat
            </span>
            <span className="absolute right-[3.5%] top-[38%] text-[5vw] font-black leading-none text-[#E3B23C]">
              Better.
            </span>

            {/* ---------- Left floating stat card ---------- */}
            <div className="absolute left-[4.5%] top-[43%] w-[14%] max-w-[190px]">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#1F362C]">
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
                  Grass&#8209;Fed
                </p>
              </div>
              <div className="mt-2 h-[2px] w-full bg-white/40" />
            </div>

            {/* ---------- Right floating stat card ---------- */}
            <div className="absolute right-[4%] top-[52%] w-[15%] max-w-[210px]">
              <div className="flex items-center justify-end gap-3">
                <p className="text-right text-[13px] font-semibold leading-tight text-white">
                  Pasture to
                  <br />
                  <span className="font-bold">Table</span>
                </p>
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#1F362C]">
                  <Image
                    src={HERO_IMAGE_SRC}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
              </div>
              <div className="mt-2 h-[2px] w-full bg-white/40" />
            </div>
          </div>

          {/* ===================== CENTER PRODUCT IMAGE ===================== */}
          {/* Sized/positioned to hang slightly past the green panel's bottom
              edge into the notch/peninsula zone, like the reference. */}
          <div className="absolute left-1/2 top-[13%] h-[80%] w-[40%] -translate-x-1/2">
            <div className="relative h-full w-full">
              <Image
                src={HERO_IMAGE_SRC}
                alt="Featured product"
                fill
                priority
                className="object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)]"
                sizes="(max-width: 768px) 80vw, 40vw"
              />
            </div>
          </div>

          {/* ===================== BOTTOM WHITE ZONE — LEFT ===================== */}
          <div className="absolute left-0 bottom-0 w-[28%] px-[4%] pb-[4%]">
            <div className="flex items-center gap-3 pt-[4%]">
              <a
                href="tel:+10000000000"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3B23C]"
              >
                <Phone className="h-4 w-4 text-[#2E5843]" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2E5843]/30"
              >
                <LinkedInIcon className="h-4 w-4 text-[#2E5843]" />
              </a>
            </div>
            <div className="my-3 h-px w-full bg-[#2E5843]/15" />
            <p className="text-[15px] font-semibold leading-snug text-[#1F2A24]">
              Noble helps people enjoy cleaner, better meat.
            </p>
          </div>

          {/* ===================== BOTTOM GREEN PENINSULA — CENTER CTA =========== */}
          <div className="absolute left-1/2 bottom-[2.5%] w-[36%] -translate-x-1/2 text-center">
            <p className="mb-3 text-[12px] font-medium text-white/90">
              Discover a new way to experience real meat.
            </p>
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[11px] font-bold tracking-[0.08em] text-[#2E5843] hover:bg-[#E3B23C] transition-colors"
            >
              GET STARTED
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* ===================== BOTTOM WHITE ZONE — RIGHT ===================== */}
          <div className="absolute right-0 bottom-0 w-[28%] px-[4%] pb-[4%] text-right">
            <div className="flex justify-end pt-[4%]">
              <a
                href="#watch"
                className="inline-flex items-center gap-2 rounded-full bg-[#E3B23C] py-2 pl-3 pr-4 text-[11px] font-bold tracking-[0.08em] text-[#2E5843]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2E5843]">
                  <Play className="ml-0.5 h-2.5 w-2.5 fill-white text-white" />
                </span>
                WATCH VIDEO
              </a>
            </div>
            <div className="my-3 h-px w-full bg-[#2E5843]/15" />
            <div className="flex items-start justify-end gap-2">
              <span className="text-[24px] font-extrabold leading-none text-[#1F2A24]">
                12M
              </span>
              <span className="pt-0.5 text-[11px] leading-tight text-[#1F2A24]/70">
                Clean meals
                <br />
                delivered
              </span>
            </div>
            <a
              href="#nutrition"
              className="mt-2 inline-block text-[11px] font-semibold text-[#1F2A24] underline underline-offset-4"
            >
              EXPLORE NUTRITION
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}