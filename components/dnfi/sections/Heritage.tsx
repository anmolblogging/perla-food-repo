"use client";

import { css, ScrollReveal } from "../util";
import { heritageData } from "../data";

export default function Heritage() {
  return (
    <div id="heritage" style={css("padding: 140px 48px; background: #F4EBDC;")}>
      <div style={css("max-width: 1180px; margin: 0 auto;")}>
        <ScrollReveal style={css("max-width: 640px; margin: 0 0 72px 0")}>
          <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #6E1F30; margin-bottom: 18px;")}>OUR STORY · قصتنا</div>
          <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0 0 20px 0; color: #2A1712;")}>
            From Doha&apos;s New Industrial Area to tables across Qatar.
          </h2>
          <p style={css("font-size: 17px; line-height: 1.65; color: #5A453C; margin: 0;")}>
            A short history — three moments that built the standard we still hold today.
          </p>
        </ScrollReveal>

        <div style={css("display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-bottom: 72px;")}>
          {heritageData.map((stage, i) => (
            <ScrollReveal key={stage.id} delay={i * 0.12}>
              <div style={css("width: 100%; height: 3px; background: #C9A227; margin-bottom: 24px;")} />
              <div style={css("font-family: 'Domine', serif; font-size: 14px; font-weight: 600; color: #C9A227; margin-bottom: 14px;")}>{stage.tag}</div>
              <h3 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 24px; line-height: 1.24; margin: 0 0 14px 0; color: #2A1712;")}>{stage.title}</h3>
              <p style={css("font-size: 15px; line-height: 1.6; color: #5A453C; margin: 0;")}>{stage.body}</p>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.15} style={{ position: "relative", aspectRatio: "21/8", borderRadius: "4px", overflow: "hidden", background: "repeating-linear-gradient(135deg, #E7D6B8, #E7D6B8 14px, #DEC9A4 14px, #DEC9A4 28px)", boxShadow: "0 30px 60px -20px rgba(74,20,32,0.3)" }}>
          <div style={css("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 12px; letter-spacing: 0.08em; padding: 20px;")}>
            [ FACILITY PHOTO ]<br />New Industrial Area, Doha
          </div>
          <div style={css("position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(42,23,18,0.75)); padding: 24px; color: #F4EBDC; font-size: 12px; letter-spacing: 0.1em; font-weight: 700;")}>
            EST. 2021 · DOHA, QATAR
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
