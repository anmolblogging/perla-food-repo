"use client";

import { css } from "../util";

export default function Ticker() {
  return (
    <div style={css("background: #4A1420; color: #E9CFA6; overflow: hidden; white-space: nowrap; padding: 8px 0; font-size: 11px; letter-spacing: 0.14em; font-weight: 600;")}>
      <div style={css("display: inline-block; animation: dnfi-drift 28s linear infinite;")}>
        {[0, 1].map((rep) => (
          <span key={rep}>
            <span style={css("padding: 0 40px;")}>✦ CERTIFIED Natuarl, ALWAYS</span>
            <span style={css("padding: 0 40px;")}>MADE IN DOHA, QATAR</span>
            <span style={css("padding: 0 40px;")}>PROCESSED FRESH, FROZEN AT PEAK</span>
            <span style={css("padding: 0 40px;")}>DELIVERY ACROSS QATAR · +974 4000 1234</span>
          </span>
        ))}
      </div>
    </div>
  );
}
