"use client";

import { css, ScrollReveal } from "../util";
import { mfgStepsData } from "../data";

export default function Manufacturing() {
  return (
    <div id="manufacturing" style={css("padding: 140px 48px; background: #F4EBDC;")}>
      <div style={css("max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 90px; align-items: center;")}>
        <ScrollReveal style={{ order: 2 }}>
          <div style={css("position: relative; aspect-ratio: 5/4; border-radius: 4px; overflow: hidden; background: repeating-linear-gradient(135deg, #D9C4A0, #D9C4A0 16px, #CBB187 16px, #CBB187 32px); box-shadow: 0 30px 60px -20px rgba(0,0,0,0.2);")}>
            <div style={css("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 12px; letter-spacing: 0.08em; text-align: center;")}>
              [ PRODUCTION LINE PHOTO ]<br />Processing &amp; Freezing Floor
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1} style={{ order: 1 }}>
          <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #6E1F30; margin-bottom: 18px;")}>MANUFACTURING · التصنيع</div>
          <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.4vw, 46px); line-height: 1.14; margin: 0 0 24px 0; color: #2A1712;")}>
            Precision on the line, care in every batch.
          </h2>
          <p style={css("font-size: 17px; line-height: 1.65; color: #5A453C; margin: 0 0 32px 0; max-width: 480px;")}>
            Every product moves through a single, disciplined line — intake, seasoning, forming, breading, and blast-freezing — each stage monitored so the batch that reaches your freezer is identical to the one before it.
          </p>
          {mfgStepsData.map((step) => (
            <div key={step.num} style={css("display: flex; gap: 18px; padding: 18px 0; border-top: 1px solid rgba(110,31,48,0.14);")}>
              <div style={css("font-family: 'Domine', serif; font-weight: 700; color: #C9A227; font-size: 15px; min-width: 28px;")}>{step.num}</div>
              <div>
                <div style={css("font-weight: 700; font-size: 14.5px; color: #2A1712; margin-bottom: 4px;")}>{step.title}</div>
                <div style={css("font-size: 14px; color: #7A6A5F; line-height: 1.5;")}>{step.body}</div>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </div>
  );
}
