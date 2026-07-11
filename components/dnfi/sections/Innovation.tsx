"use client";

import { css, ScrollReveal } from "../util";
import { innovationTagsData } from "../data";

export default function Innovation() {
  return (
    <div style={css("padding: 140px 48px; background: #F4EBDC;")}>
      <div style={css("max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 90px; align-items: center;")}>
        <ScrollReveal>
          <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #6E1F30; margin-bottom: 18px;")}>INNOVATION · الابتكار</div>
          <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.4vw, 46px); line-height: 1.14; margin: 0 0 24px 0; color: #2A1712;")}>
            Restaurant recipes,<br />engineered for the freezer.
          </h2>
          <p style={css("font-size: 17px; line-height: 1.65; color: #5A453C; margin: 0 0 28px 0;")}>
            Our development kitchen tests every flavor the way a chef would — then our line engineers rebuild it so it survives freezing, shipping and reheating without losing what made it good in the first place.
          </p>
          <div style={css("display: flex; gap: 28px; flex-wrap: wrap;")}>
            {innovationTagsData.map((tag) => (
              <div key={tag} style={css("display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #4A1420;")}>
                <span style={css("width: 6px; height: 6px; border-radius: 50%; background: #C9A227; display: inline-block;")} />
                {tag}
              </div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.15} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
          <div style={css("aspect-ratio: 3/4; border-radius: 4px; background: repeating-linear-gradient(135deg, #E7D6B8, #E7D6B8 12px, #DEC9A4 12px, #DEC9A4 24px); display: flex; align-items: center; justify-content: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 11px; text-align: center; padding: 12px; margin-top: 50px;")}>[ TEST KITCHEN PHOTO ]</div>
          <div style={css("aspect-ratio: 3/4; border-radius: 4px; background: repeating-linear-gradient(135deg, #D9C4A0, #D9C4A0 12px, #CBB187 12px, #CBB187 24px); display: flex; align-items: center; justify-content: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 11px; text-align: center; padding: 12px;")}>[ FLAVOR TESTING PHOTO ]</div>
        </ScrollReveal>
      </div>
    </div>
  );
}
