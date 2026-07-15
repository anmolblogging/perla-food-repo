"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../util";
import { badgesData } from "../data";

/** Split "100%" into 100 + "%" so the number can tick and the unit stays put. */
function splitNumeric(value: string): { target: number; suffix: string } | null {
  const m = /^(\d+)(\D*)$/.exec(value);
  return m ? { target: Number(m[1]), suffix: m[2] } : null;
}

/**
 * Ease a number up to `target` once `start` flips true. Mirrors the Hero's
 * "12M" counter: easeOutCubic, reduced-motion lands on the value in one step,
 * and a timeout backstops a throttled rAF — a backgrounded tab never fires one,
 * which would otherwise strand the figure mid-count.
 */
function useCountUp(target: number | null, start: boolean) {
  // Seeded with the real figure, not 0. The Hero can seed 0 because it counts
  // on first paint, but this strip waits for an observer — so a 0 seed is what
  // SSR ships and what a no-JS client keeps, leaving "0 Founded in Doha" and
  // "0% Natural Certified" in the served HTML. Server and first client render
  // both paint the true figure, so hydration still matches.
  const [n, setN] = useState(target ?? 0);

  // Drop to 0 only once JS is live, so there's something to count up from.
  // Runs post-hydration while the strip is still below the fold. Scheduled in a
  // rAF rather than set straight from the effect body — a synchronous setState
  // there cascades renders, same reason the Hero defers its counter.
  useEffect(() => {
    if (target === null || prefersReducedMotion()) return;
    const raf = requestAnimationFrame(() => setN(0));
    return () => cancelAnimationFrame(raf);
  }, [target]);

  useEffect(() => {
    if (target === null || !start) return;
    if (prefersReducedMotion()) {
      const jump = requestAnimationFrame(() => setN(target));
      return () => cancelAnimationFrame(jump);
    }
    const DUR = 1600;
    let raf = 0;
    let t0 = 0;
    const step = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / DUR);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const done = setTimeout(() => setN(target), DUR + 250);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, [target, start]);

  return n;
}

function Badge({
  value,
  label,
  index,
  start,
}: {
  value: string;
  label: string;
  index: number;
  start: boolean;
}) {
  // Only two of the four figures are numbers; the rest reveal without a tick
  // rather than pretending to be stats.
  const numeric = splitNumeric(value);
  const count = useCountUp(numeric?.target ?? null, start);
  const shown = numeric ? `${count}${numeric.suffix}` : value;

  return (
    <div
      className="group relative text-center px-2 transition-all duration-700 ease-out"
      style={{
        opacity: start ? 1 : 0,
        translate: start ? "0 0" : "0 14px",
        transitionDelay: `${index * 0.09}s`,
      }}
    >
      {/* Seam between badges: fades out at both ends instead of ruling a hard
          line edge to edge. Suppressed after the last one. */}
      <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-14 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent group-last:hidden" />

      {/* tabular-nums: proportional digits change width on every tick, so the
          figure visibly jitters while counting without this. */}
      <div className="font-serif font-normal text-3xl md:text-4xl text-white mb-2 tabular-nums transition-colors duration-300 group-hover:text-[#F9B418]">
        {shown}
      </div>
      <div className="text-[10px] md:text-xs font-bold tracking-widest text-[#F9B418] uppercase">
        {label}
      </div>

      {/* Gold rule that draws itself in under the badge on hover. */}
      <span className="mx-auto mt-3 block h-px w-0 bg-[#F9B418] transition-all duration-500 ease-out group-hover:w-10" />
    </div>
  );
}

export default function BadgeStrip() {
  const [start, setStart] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Counting while the strip is offscreen wastes the animation — it would sit
  // at its final value by the time anyone scrolled down to it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStart(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative overflow-hidden bg-[#00538B] py-16 px-8 border-b border-white/5">
      {/* Depth in three passes: a centre bloom lifts the band off flat, a navy
          floor grounds it, and a gold haze puts the accent in the field itself
          rather than only in the text. */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(85%_150%_at_50%_45%,rgba(255,255,255,0.11),transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none bg-gradient-to-b from-transparent to-[#0C3057]/55" />
      <div className="absolute -right-24 -top-28 w-[400px] h-[400px] rounded-full pointer-events-none bg-[#F9B418]/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 gap-y-12 relative z-10">
        {badgesData.map((b, i) => (
          <Badge key={b.id} value={b.value} label={b.label} index={i} start={start} />
        ))}
      </div>
    </div>
  );
}
