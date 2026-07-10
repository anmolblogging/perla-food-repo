"use client";

import { CSSProperties, ReactNode, useState } from "react";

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
