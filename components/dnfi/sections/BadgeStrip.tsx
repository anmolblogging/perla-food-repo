"use client";

import { css, ScrollReveal } from "../util";
import { badgesData } from "../data";

export default function BadgeStrip() {
  return (
    <div style={css("background: #6E1F30; padding: 64px 48px;")}>
      <div style={css("max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px;")}>
        {badgesData.map((b, i) => (
          <ScrollReveal key={b.id} delay={i * 0.08} style={css("text-align: center; border-right: 1px solid rgba(244,235,220,0.18);")}>
            <div style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 30px; color: #F4EBDC; margin-bottom: 8px;")}>{b.value}</div>
            <div style={css("font-size: 11.5px; letter-spacing: 0.1em; font-weight: 700; color: #E0A8A8; text-transform: uppercase;")}>{b.label}</div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
