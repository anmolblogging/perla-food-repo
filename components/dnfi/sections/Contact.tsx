"use client";

import { css } from "../util";

export default function Contact() {
  return (
    <div id="contact" style={css("background: #6E1F30; padding: 140px 48px 80px 48px;")}>
      <div style={css("max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 80px;")}>
        <div>
          <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #E0A8A8; margin-bottom: 18px;")}>GET IN TOUCH · تواصل معنا</div>
          <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(32px, 4vw, 52px); line-height: 1.1; margin: 0 0 28px 0; color: #F4EBDC;")}>
            Let&apos;s work <span style={css("color: #C9A227;")}>together.</span>
          </h2>
          <p style={css("font-size: 16px; line-height: 1.65; color: rgba(244,235,220,0.72); max-width: 420px; margin: 0 0 40px 0;")}>
            Whether you&apos;re a home customer, hotel or restaurant buyer, or wholesale client, our team is glad to hear from you.
          </p>
          <div style={css("display: flex; flex-direction: column; gap: 22px;")}>
            <div>
              <div style={css("font-size: 11px; letter-spacing: 0.12em; font-weight: 700; color: #E0A8A8; margin-bottom: 6px;")}>SHOWROOM &amp; COUNTER</div>
              <div style={css("font-size: 15px; color: #F4EBDC;")}>Salwa Road, Doha, State of Qatar</div>
            </div>
            <div>
              <div style={css("font-size: 11px; letter-spacing: 0.12em; font-weight: 700; color: #E0A8A8; margin-bottom: 6px;")}>WHATSAPP &amp; PHONE</div>
              <div style={css("font-size: 15px; color: #F4EBDC;")}>+974 4000 1234</div>
            </div>
            <div>
              <div style={css("font-size: 11px; letter-spacing: 0.12em; font-weight: 700; color: #E0A8A8; margin-bottom: 6px;")}>EMAIL</div>
              <div style={css("font-size: 15px; color: #F4EBDC;")}>enquiries@dnfifactory.qa</div>
            </div>
          </div>
        </div>
        <div style={css("background: rgba(244,235,220,0.06); border: 1px solid rgba(244,235,220,0.14); border-radius: 8px; padding: 40px;")}>
          <div style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 18px; color: #F4EBDC; margin-bottom: 24px;")}>Send us a message</div>
          <div style={css("display: flex; flex-direction: column; gap: 18px;")}>
            <div>
              <div style={css("font-size: 11px; letter-spacing: 0.1em; font-weight: 700; color: #E0A8A8; margin-bottom: 8px;")}>FULL NAME</div>
              <div style={css("border-bottom: 1px solid rgba(244,235,220,0.3); padding: 10px 0; color: rgba(244,235,220,0.4); font-size: 14px;")}>Ahmed Al-Thani</div>
            </div>
            <div style={css("display: grid; grid-template-columns: 1fr 1fr; gap: 18px;")}>
              <div>
                <div style={css("font-size: 11px; letter-spacing: 0.1em; font-weight: 700; color: #E0A8A8; margin-bottom: 8px;")}>EMAIL</div>
                <div style={css("border-bottom: 1px solid rgba(244,235,220,0.3); padding: 10px 0; color: rgba(244,235,220,0.4); font-size: 14px;")}>you@company.qa</div>
              </div>
              <div>
                <div style={css("font-size: 11px; letter-spacing: 0.1em; font-weight: 700; color: #E0A8A8; margin-bottom: 8px;")}>COMPANY</div>
                <div style={css("border-bottom: 1px solid rgba(244,235,220,0.3); padding: 10px 0; color: rgba(244,235,220,0.4); font-size: 14px;")}>Company name</div>
              </div>
            </div>
            <div>
              <div style={css("font-size: 11px; letter-spacing: 0.1em; font-weight: 700; color: #E0A8A8; margin-bottom: 8px;")}>MESSAGE</div>
              <div style={css("border-bottom: 1px solid rgba(244,235,220,0.3); padding: 10px 0; color: rgba(244,235,220,0.4); font-size: 14px;")}>Tell us how we can help...</div>
            </div>
            <a href="#" style={css("text-decoration: none; margin-top: 12px; background: #C9A227; color: #2A1712; text-align: center; padding: 16px; border-radius: 6px; font-size: 13.5px; font-weight: 700; letter-spacing: 0.06em;")}>SEND MESSAGE →</a>
          </div>
        </div>
      </div>
      <div style={css("max-width: 1180px; margin: 80px auto 0 auto; padding-top: 28px; border-top: 1px solid rgba(244,235,220,0.15); display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: rgba(244,235,220,0.5);")}>
        <div>© 2026 DNFI Factory. Doha, Qatar.</div>
        <div style={css("display: flex; gap: 18px;")}>
          <a href="#" style={css("color: rgba(244,235,220,0.5); text-decoration: none;")}>Instagram</a>
          <a href="#" style={css("color: rgba(244,235,220,0.5); text-decoration: none;")}>WhatsApp</a>
        </div>
      </div>
    </div>
  );
}
