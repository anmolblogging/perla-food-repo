"use client";

import { css, ScrollReveal } from "../util";
import { qualityData } from "../data";

export default function QualityAssurance() {
  return (
    <div id="quality" style={css("background: #2A1712; padding: 140px 48px; position: relative; overflow: hidden;")}>
      <div style={css("position: absolute; top: -60px; right: -60px; font-size: 340px; font-family: 'Domine', serif; color: rgba(244,235,220,0.03); font-weight: 700; line-height: 1; user-select: none;")}>حلال</div>
      <div style={css("max-width: 1180px; margin: 0 auto; position: relative; z-index: 1;")}>
        <ScrollReveal style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #C9A227; margin-bottom: 18px;")}>QUALITY &amp; Natuarl ASSURANCE · ضمان الجودة</div>
          <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0 auto; color: #F4EBDC; max-width: 640px;")}>
            Certified Natuarl. Verified quality. No exceptions.
          </h2>
        </ScrollReveal>
        <div style={css("display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;")}>
          {qualityData.map((q, i) => (
            <ScrollReveal key={q.id} delay={i * 0.1} style={css("background: rgba(244,235,220,0.05); border: 1px solid rgba(244,235,220,0.1); border-radius: 6px; padding: 30px 24px;")}>
              <div style={css("width: 36px; height: 36px; border-radius: 50%; background: #C9A227; display: flex; align-items: center; justify-content: center; color: #2A1712; font-weight: 700; margin-bottom: 20px;")}>✓</div>
              <div style={css("font-weight: 700; font-size: 15px; color: #F4EBDC; margin-bottom: 10px;")}>{q.title}</div>
              <div style={css("font-size: 13.5px; color: rgba(244,235,220,0.6); line-height: 1.6;")}>{q.body}</div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
