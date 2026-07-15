"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";

/**
 * Read at call time, not module load: it has to be false during SSR, and a
 * viewer can flip the OS setting mid-session.
 */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Parse a verbatim CSS declaration string (e.g. "padding: 16px; color: #fff")
 * into a React style object. Lets us paste the DNFI markup's inline styles
 * unchanged instead of hand-converting every property to camelCase.
 */
export function css(text: string): CSSProperties {
  const style: Record<string, string> = {};
  for (const decl of text.split(";")) {
    const idx = decl.indexOf(":");
    if (idx === -1) continue;
    const rawProp = decl.slice(0, idx).trim();
    const value = decl.slice(idx + 1).trim();
    if (!rawProp || !value) continue;
    // Leave CSS custom properties (--foo) as-is; camelCase the rest.
    const prop = rawProp.startsWith("--")
      ? rawProp
      : rawProp.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    style[prop] = value;
  }
  return style as CSSProperties;
}

/**
 * A div that merges an extra style object while hovered — a React stand-in for
 * the source template's custom `style-hover` attribute.
 */
export function Hoverable({
  as: Tag = "div",
  style,
  hoverStyle,
  children,
  ...rest
}: {
  as?: "div";
  style?: CSSProperties;
  hoverStyle?: CSSProperties;
  children?: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  const [hovered, setHovered] = useState(false);
  return (
    <Tag
      {...rest}
      style={hovered ? { ...style, ...hoverStyle } : style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </Tag>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
  className?: string;
}

export function ScrollReveal({ children, delay = 0, style, className }: ScrollRevealProps) {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealStyle: CSSProperties = {
    opacity: revealed ? 1 : 0,
    transform: revealed ? "scale(1) translateY(0)" : "scale(0.85) translateY(50px)",
    filter: revealed ? "blur(0px)" : "blur(4px)",
    transition: `opacity 0.95s ease ${delay}s, transform 0.95s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}s, filter 0.95s ease ${delay}s`,
    ...style,
  };

  return (
    <div ref={ref} style={revealStyle} className={className}>
      {children}
    </div>
  );
}

