"use client";

import { css } from "./util";

/**
 * Nav — the single site-wide navbar (DNFI Factory). Sticky at the very top of
 * the page so it sits over the hero and every section below it.
 */
export default function Nav() {
  return (
    <div style={css("position: sticky; top: 0; z-index: 50; background: rgba(244,235,220,0.92); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(110,31,48,0.12); display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 28px;")}>
      <div style={css("display: flex; align-items: center; gap: 10px; font-family: 'Domine', serif; font-weight: 700; font-size: 16px; letter-spacing: 0.02em; color: #4A1420; white-space: nowrap; flex-shrink: 0;")}>
        <span style={css("width: 9px; height: 9px; border-radius: 50%; background: #6E1F30; display: inline-block; flex-shrink: 0;")} />
        DNFI FACTORY
      </div>
      <div style={css("display: flex; align-items: center; gap: 18px; font-size: 11.5px; letter-spacing: 0.06em; font-weight: 700; color: #6E1F30; white-space: nowrap; overflow: hidden; min-width: 0;")}>
        <a href="#range" className="dnfi-link" style={css("text-decoration: none; white-space: nowrap;")}>OUR RANGE</a>
        <a href="#heritage" className="dnfi-link" style={css("text-decoration: none; white-space: nowrap;")}>OUR STORY</a>
        <a href="#manufacturing" className="dnfi-link" style={css("text-decoration: none; white-space: nowrap;")}>MANUFACTURING</a>
        <a href="#quality" className="dnfi-link" style={css("text-decoration: none; white-space: nowrap;")}>QUALITY</a>
        <a href="#products" className="dnfi-link" style={css("text-decoration: none; white-space: nowrap;")}>PRODUCTS</a>
        <a href="#contact" className="dnfi-link" style={css("text-decoration: none; white-space: nowrap;")}>CONTACT</a>
      </div>
      <a href="#contact" style={css("text-decoration: none; background: #6E1F30; color: #F4EBDC; padding: 11px 20px; border-radius: 999px; font-size: 11.5px; font-weight: 700; letter-spacing: 0.06em; white-space: nowrap; flex-shrink: 0;")}>ORDER NOW</a>
    </div>
  );
}
