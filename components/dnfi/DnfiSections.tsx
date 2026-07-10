"use client";

import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { css, Hoverable } from "./util";
import {
  badgesData,
  categoriesData,
  heritageData,
  innovationTagsData,
  mfgStepsData,
  qualityData,
} from "./data";

/**
 * DnfiSections — a React port of the DNFI Factory standalone design. Renders
 * every section from that page EXCEPT the hero (the site has its own hero).
 * Interactivity (live floor-plan pulse, zone selection, scroll reveals, the
 * products scrollbar) mirrors the original component class one-to-one.
 */
export default function DnfiSections() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [productsScrollPct, setProductsScrollPct] = useState(0);
  const [liveIndex, setLiveIndex] = useState(0);

  const productsScrollRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Scroll-reveal observer — reveals each [data-reveal-id] once, then unobserves.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.revealId;
            if (id) setRevealed((s) => ({ ...s, [id]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observerRef.current = observer;
    return () => observer.disconnect();
  }, []);

  const registerReveal = useCallback((el: HTMLElement | null) => {
    if (el && observerRef.current) observerRef.current.observe(el);
  }, []);

  // Live production pulse — cycles through the zones while none is selected.
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveIndex((i) => (i + 1) % categoriesData.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  // Products gallery scrollbar progress.
  useEffect(() => {
    const el = productsScrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProductsScrollPct(max > 0 ? el.scrollLeft / max : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const selectCategory = (id: string) =>
    setSelectedCategory((cur) => (cur === id ? null : id));
  const clearSelection = () => setSelectedCategory(null);

  const revealStyle = (id: string, delay = 0): CSSProperties => {
    const visible = !!revealed[id];
    return {
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    };
  };

  const selectedData =
    categoriesData.find((c) => c.id === selectedCategory) || null;

  return (
    <div
      style={{
        fontFamily: "'Manrope', sans-serif",
        background: "#F4EBDC",
        color: "#2A1712",
        position: "relative",
      }}
    >
      {/* ============ TOP TICKER ============ */}
      <div style={css("background: #4A1420; color: #E9CFA6; overflow: hidden; white-space: nowrap; padding: 8px 0; font-size: 11px; letter-spacing: 0.14em; font-weight: 600;")}>
        <div style={css("display: inline-block; animation: dnfi-drift 28s linear infinite;")}>
          {[0, 1].map((rep) => (
            <span key={rep}>
              <span style={css("padding: 0 40px;")}>✦ CERTIFIED HALAL, ALWAYS</span>
              <span style={css("padding: 0 40px;")}>MADE IN DOHA, QATAR</span>
              <span style={css("padding: 0 40px;")}>PROCESSED FRESH, FROZEN AT PEAK</span>
              <span style={css("padding: 0 40px;")}>DELIVERY ACROSS QATAR · +974 4000 1234</span>
            </span>
          ))}
        </div>
      </div>

      {/* ============ EXPLORE OUR RANGE (live factory floor plan) ============ */}
      <div id="range" style={css("position: relative; padding: 100px 0 90px 0; background: linear-gradient(180deg, #F4EBDC 0%, #ECDBBB 100%); overflow: hidden;")}>
        <div style={css("position: absolute; top: -80px; right: -80px; font-size: 300px; font-family: 'Domine', serif; color: rgba(110,31,48,0.035); font-weight: 700; line-height: 1; user-select: none;")}>حلال</div>

        <div style={css("text-align: center; max-width: 680px; margin: 0 auto 56px auto; padding: 0 24px; position: relative; z-index: 1;")}>
          <div style={css("font-size: 12.5px; letter-spacing: 0.22em; font-weight: 700; color: #C9A227; margin-bottom: 18px;")}>LIVE FACTORY FLOOR PLAN · استكشف</div>
          <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0 0 16px 0; color: #2A1712;")}>
            Six zones. One continuous line.
          </h2>
          <p style={css("font-size: 16px; line-height: 1.6; color: #5A453C; margin: 0 0 20px 0;")}>
            Raw halal meat becomes six crafts on a single working floor — tap any zone to see what comes off it.
          </p>
          <div style={css("display: inline-flex; align-items: center; gap: 10px; background: #6E1F30; color: #F4EBDC; padding: 10px 20px; border-radius: 999px; font-size: 12px; font-weight: 700; letter-spacing: 0.04em; box-shadow: 0 14px 28px -12px rgba(110,31,48,0.5);")}>
            <span style={css("width: 9px; height: 9px; border-radius: 50%; background: #C9A227; display: inline-block; animation: dnfi-pulse 1.6s ease-in-out infinite;")} />
            ALL 6 ZONES BELOW ARE CLICKABLE — TAP TO EXPLORE
          </div>
        </div>

        {/* FULL-BLEED FLOOR PLAN */}
        <div style={css("width: 100%; padding: 0 20px; position: relative; z-index: 1;")}>
          <div style={css("max-width: 1700px; margin: 0 auto; border: 2px solid rgba(42,23,18,0.45); border-radius: 10px; overflow: hidden; box-shadow: 0 60px 100px -40px rgba(42,23,18,0.5); background: #F8F1E4;")}>

            {/* zone header strip */}
            <div style={css("display: grid; grid-template-columns: repeat(6, 1fr);")}>
              {categoriesData.map((cat, i) => {
                const active = cat.id === selectedCategory;
                const isLive = !selectedCategory && i === liveIndex;
                const highlighted = active || isLive;
                return (
                  <Hoverable
                    key={cat.id}
                    onClick={() => selectCategory(cat.id)}
                    style={{
                      cursor: "pointer",
                      textAlign: "center",
                      padding: "16px 10px 14px 10px",
                      background: highlighted ? cat.bg : "#F4E9D4",
                      color: cat.strong,
                      borderRight: "1px solid rgba(42,23,18,0.12)",
                      position: "relative",
                      transition: "background 0.3s ease",
                    }}
                    hoverStyle={css(`background: ${cat.bg};`)}
                  >
                    <div
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        background: cat.strong,
                        color: "#F8F1E4",
                        fontSize: "10px",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 13px; line-height: 1.2; margin: 8px 0 8px 0;")}>{cat.label}</div>
                    <div style={css("font-size: 9.5px; line-height: 1.6; opacity: 0.85; font-weight: 600;")}>
                      {cat.items.slice(0, 2).map((it) => (
                        <div key={it.name}>· {it.name}</div>
                      ))}
                    </div>
                  </Hoverable>
                );
              })}
            </div>

            {/* zone body: schematic equipment */}
            <div style={css("display: grid; grid-template-columns: repeat(6, 1fr);")}>
              {categoriesData.map((cat, i) => {
                const active = cat.id === selectedCategory;
                const isLive = !selectedCategory && i === liveIndex;
                const highlighted = active || isLive;
                const dotBaseV: CSSProperties = {
                  position: "absolute",
                  left: "50%",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: cat.accent,
                  top: "0%",
                  transform: "translateX(-50%)",
                  boxShadow: `0 0 6px ${cat.accent}`,
                };
                return (
                  <Hoverable
                    key={cat.id}
                    onClick={() => selectCategory(cat.id)}
                    style={{
                      cursor: "pointer",
                      position: "relative",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      padding: "20px 8px 24px 8px",
                      minHeight: "210px",
                      background: highlighted ? cat.bg : "rgba(255,255,255,0.35)",
                      borderRight: "1px solid rgba(42,23,18,0.1)",
                      borderTop: highlighted ? `3px solid ${cat.accent}` : "3px solid transparent",
                      transition: "all 0.3s ease",
                      boxShadow: active
                        ? `inset 0 0 0 2px ${cat.accent}, 0 26px 40px -18px rgba(42,23,18,0.45)`
                        : "0 10px 22px -16px rgba(42,23,18,0.25)",
                      transform: active ? "translateY(-4px)" : "translateY(0)",
                    }}
                    hoverStyle={css(`background: ${cat.bg}; transform: translateY(-6px); box-shadow: inset 0 0 0 2px ${cat.accent}, 0 28px 44px -18px rgba(42,23,18,0.4);`)}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "34px",
                        height: "34px",
                        borderRadius: "50%",
                        border: `2.5px solid ${cat.accent}`,
                        background: "#F8F1E4",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          inset: "5px",
                          borderRadius: "50%",
                          background: cat.accent,
                          opacity: highlighted ? 0.85 : 0.35,
                          animation: highlighted ? "dnfi-pulse 1.6s ease-in-out infinite" : "none",
                        }}
                      />
                    </div>
                    <div style={css("position: relative; width: 2px; height: 30px; background: repeating-linear-gradient(180deg, rgba(42,23,18,0.35) 0, rgba(42,23,18,0.35) 4px, transparent 4px, transparent 9px);")}>
                      <div style={{ ...dotBaseV, animation: "dnfi-flow-dot-v 2.2s linear infinite", animationDelay: `${i * 0.15}s` }} />
                    </div>
                    <div
                      style={{
                        fontSize: "8px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: cat.strong,
                        border: `1.5px dashed ${cat.strong}`,
                        borderRadius: "4px",
                        padding: "5px 10px",
                      }}
                    >
                      LINE
                    </div>
                    <div style={css("position: relative; width: 2px; height: 30px; background: repeating-linear-gradient(180deg, rgba(42,23,18,0.35) 0, rgba(42,23,18,0.35) 4px, transparent 4px, transparent 9px);")}>
                      <div style={{ ...dotBaseV, animation: "dnfi-flow-dot-v 2.2s linear infinite", animationDelay: `${i * 0.15 + 1.1}s` }} />
                    </div>
                    <div
                      style={{
                        fontSize: "8px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: "#F8F1E4",
                        background: cat.strong,
                        borderRadius: "4px",
                        padding: "5px 10px",
                        marginTop: "2px",
                      }}
                    >
                      FREEZE
                    </div>
                    <Hoverable
                      style={{
                        marginTop: "16px",
                        fontSize: "9.5px",
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                        color: active ? "#F8F1E4" : cat.strong,
                        background: active ? cat.strong : "rgba(255,255,255,0.7)",
                        border: `1.5px solid ${cat.strong}`,
                        borderRadius: "999px",
                        padding: "6px 12px",
                        boxShadow: "0 6px 14px -8px rgba(42,23,18,0.35)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        transition: "all 0.25s ease",
                      }}
                      hoverStyle={css(`background: ${cat.strong}; color: #F8F1E4; transform: scale(1.06);`)}
                    >
                      {active ? "SELECTED ✓" : "VIEW RANGE →"}
                    </Hoverable>
                  </Hoverable>
                );
              })}
            </div>

            {/* continuous utility line */}
            <div style={css("position: relative; height: 30px; background: #EADFC7; border-top: 1px solid rgba(42,23,18,0.15); border-bottom: 1px solid rgba(42,23,18,0.15);")}>
              <div style={css("position: absolute; inset: 0; margin: 0 24px; top: 50%; height: 2px; background: repeating-linear-gradient(90deg, rgba(110,31,48,0.4) 0, rgba(110,31,48,0.4) 6px, transparent 6px, transparent 13px); transform: translateY(-50%);")}>
                <div style={css("position: absolute; top: 50%; left: 0%; width: 8px; height: 8px; border-radius: 50%; background: #C9A227; transform: translateY(-50%); box-shadow: 0 0 10px rgba(201,162,39,0.9); animation: dnfi-flow-dot 5s linear infinite;")} />
                <div style={css("position: absolute; top: 50%; left: 0%; width: 8px; height: 8px; border-radius: 50%; background: #C9A227; transform: translateY(-50%); box-shadow: 0 0 10px rgba(201,162,39,0.9); animation: dnfi-flow-dot 5s linear infinite; animation-delay: 2.5s;")} />
              </div>
            </div>

            {/* legend */}
            <div style={css("display: flex; gap: 32px; flex-wrap: wrap; padding: 16px 28px; background: #EFE3CF;")}>
              <div style={css("display: flex; align-items: center; gap: 8px; font-size: 10.5px; font-weight: 700; color: #5A453C; letter-spacing: 0.04em;")}>
                <span style={css("width: 18px; height: 2px; background: repeating-linear-gradient(90deg, #6E1F30 0, #6E1F30 4px, transparent 4px, transparent 8px); display: inline-block;")} />
                MATERIAL FLOW
              </div>
              <div style={css("display: flex; align-items: center; gap: 8px; font-size: 10.5px; font-weight: 700; color: #5A453C; letter-spacing: 0.04em;")}>
                <span style={css("width: 8px; height: 8px; border-radius: 50%; background: #C9A227; display: inline-block;")} />
                LIVE PRODUCTION
              </div>
              <div style={css("display: flex; align-items: center; gap: 8px; font-size: 10.5px; font-weight: 700; color: #5A453C; letter-spacing: 0.04em;")}>
                <span style={css("width: 14px; height: 14px; border-radius: 3px; border: 1.5px solid #6E1F30; display: inline-block;")} />
                HALAL CHECKPOINT — EVERY ZONE
              </div>
            </div>
          </div>
        </div>

        {/* selection readout */}
        <div style={css("max-width: 720px; margin: 56px auto 0 auto; padding: 0 24px; text-align: center; position: relative; z-index: 1;")}>
          {!selectedData ? (
            <p style={css("font-size: 15px; color: #7A6A5F; margin: 0;")}>Tap a zone above to see its retail range.</p>
          ) : (
            <>
              <div style={css("font-size: 11px; letter-spacing: 0.16em; font-weight: 700; color: #7A6A5F; margin-bottom: 8px;")}>SELECTED</div>
              <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(26px, 3vw, 36px); margin: 0 0 6px 0; color: #6E1F30;")}>{selectedData.label}</h2>
            </>
          )}
        </div>

        {selectedData && (
          <div style={css("max-width: 1180px; margin: 32px auto 0 auto; padding: 0 24px; position: relative; z-index: 1;")}>
            <div style={css("animation: dnfi-panel-in 0.5s cubic-bezier(0.16,1,0.3,1); background: #2A1712; border-radius: 12px; padding: 44px; box-shadow: 0 30px 60px -24px rgba(42,23,18,0.4);")}>
              <div style={css("display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; border-bottom: 1px solid rgba(244,235,220,0.14); padding-bottom: 24px; margin-bottom: 36px;")}>
                <div>
                  <div style={css("font-size: 11px; letter-spacing: 0.18em; font-weight: 700; color: #C9A227; margin-bottom: 10px;")}>RETAIL RANGE</div>
                  <h3 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 26px; color: #F4EBDC; margin: 0;")}>{selectedData.label}</h3>
                </div>
                <div onClick={clearSelection} style={css("cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: rgba(244,235,220,0.55);")}>
                  CLOSE
                  <span style={css("width: 26px; height: 26px; border-radius: 50%; border: 1px solid rgba(244,235,220,0.3); display: flex; align-items: center; justify-content: center; font-size: 14px;")}>×</span>
                </div>
              </div>
              <div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 32px;")}>
                {selectedData.items.map((item) => (
                  <div key={item.name} style={css("text-align: center;")}>
                    <div style={{ width: "96px", height: "96px", borderRadius: "50%", margin: "0 auto 16px auto", background: selectedData.stripe, display: "flex", alignItems: "center", justifyContent: "center", color: "#6E1F30", fontFamily: "'Courier New', monospace", fontSize: "9px", textAlign: "center", padding: "6px", border: "1px solid rgba(244,235,220,0.15)" }}>[ SHOT ]</div>
                    <div style={css("font-size: 13px; font-weight: 700; letter-spacing: 0.03em; color: #F4EBDC; margin-bottom: 4px;")}>{item.name}</div>
                    <div style={css("font-size: 12px; color: rgba(244,235,220,0.5);")}>{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={css("text-align: center; margin-top: 56px; position: relative; z-index: 1;")}>
          <a href="#products" style={css("text-decoration: none; color: #6E1F30; font-size: 12.5px; font-weight: 700; letter-spacing: 0.1em; border-bottom: 2px solid #C9A227; padding-bottom: 4px;")}>SEE THE FULL PRODUCT RANGE ↓</a>
        </div>
      </div>

      {/* ============ HERITAGE ============ */}
      <div id="heritage" style={css("padding: 140px 48px; background: #F4EBDC;")}>
        <div style={css("max-width: 1180px; margin: 0 auto;")}>
          <div data-reveal-id="heritage-head" ref={registerReveal} style={{ ...revealStyle("heritage-head", 0), maxWidth: "640px", margin: "0 0 72px 0" }}>
            <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #6E1F30; margin-bottom: 18px;")}>OUR STORY · قصتنا</div>
            <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0 0 20px 0; color: #2A1712;")}>
              From Doha&apos;s New Industrial Area to tables across Qatar.
            </h2>
            <p style={css("font-size: 17px; line-height: 1.65; color: #5A453C; margin: 0;")}>
              A short history — three moments that built the standard we still hold today.
            </p>
          </div>

          <div style={css("display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-bottom: 72px;")}>
            {heritageData.map((stage, i) => (
              <div key={stage.id} data-reveal-id={stage.id} ref={registerReveal} style={revealStyle(stage.id, i * 0.12)}>
                <div style={css("width: 100%; height: 3px; background: #C9A227; margin-bottom: 24px;")} />
                <div style={css("font-family: 'Domine', serif; font-size: 14px; font-weight: 600; color: #C9A227; margin-bottom: 14px;")}>{stage.tag}</div>
                <h3 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 24px; line-height: 1.24; margin: 0 0 14px 0; color: #2A1712;")}>{stage.title}</h3>
                <p style={css("font-size: 15px; line-height: 1.6; color: #5A453C; margin: 0;")}>{stage.body}</p>
              </div>
            ))}
          </div>

          <div data-reveal-id="heritage-img" ref={registerReveal} style={{ ...revealStyle("heritage-img", 0.15), position: "relative", aspectRatio: "21/8", borderRadius: "4px", overflow: "hidden", background: "repeating-linear-gradient(135deg, #E7D6B8, #E7D6B8 14px, #DEC9A4 14px, #DEC9A4 28px)", boxShadow: "0 30px 60px -20px rgba(74,20,32,0.3)" }}>
            <div style={css("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 12px; letter-spacing: 0.08em; padding: 20px;")}>
              [ FACILITY PHOTO ]<br />New Industrial Area, Doha
            </div>
            <div style={css("position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(42,23,18,0.75)); padding: 24px; color: #F4EBDC; font-size: 12px; letter-spacing: 0.1em; font-weight: 700;")}>
              EST. 2021 · DOHA, QATAR
            </div>
          </div>
        </div>
      </div>

      {/* ============ BADGE / STATS STRIP ============ */}
      <div style={css("background: #6E1F30; padding: 64px 48px;")}>
        <div style={css("max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px;")}>
          {badgesData.map((b, i) => (
            <div key={b.id} data-reveal-id={b.id} ref={registerReveal} style={{ ...revealStyle(b.id, i * 0.08), textAlign: "center", borderRight: "1px solid rgba(244,235,220,0.18)" }}>
              <div style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 30px; color: #F4EBDC; margin-bottom: 8px;")}>{b.value}</div>
              <div style={css("font-size: 11.5px; letter-spacing: 0.1em; font-weight: 700; color: #E0A8A8; text-transform: uppercase;")}>{b.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ============ MANUFACTURING ============ */}
      <div id="manufacturing" style={css("padding: 140px 48px; background: #F4EBDC;")}>
        <div style={css("max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 90px; align-items: center;")}>
          <div data-reveal-id="mfg-copy" ref={registerReveal} style={{ ...revealStyle("mfg-copy", 0), order: 2 }}>
            <div style={css("position: relative; aspect-ratio: 5/4; border-radius: 4px; overflow: hidden; background: repeating-linear-gradient(135deg, #D9C4A0, #D9C4A0 16px, #CBB187 16px, #CBB187 32px); box-shadow: 0 30px 60px -20px rgba(0,0,0,0.2);")}>
              <div style={css("position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 12px; letter-spacing: 0.08em; text-align: center;")}>
                [ PRODUCTION LINE PHOTO ]<br />Processing &amp; Freezing Floor
              </div>
            </div>
          </div>
          <div data-reveal-id="mfg-text" ref={registerReveal} style={{ ...revealStyle("mfg-text", 0.1), order: 1 }}>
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
          </div>
        </div>
      </div>

      {/* ============ QUALITY / HALAL ============ */}
      <div id="quality" style={css("background: #2A1712; padding: 140px 48px; position: relative; overflow: hidden;")}>
        <div style={css("position: absolute; top: -60px; right: -60px; font-size: 340px; font-family: 'Domine', serif; color: rgba(244,235,220,0.03); font-weight: 700; line-height: 1; user-select: none;")}>حلال</div>
        <div style={css("max-width: 1180px; margin: 0 auto; position: relative; z-index: 1;")}>
          <div data-reveal-id="quality-head" ref={registerReveal} style={{ ...revealStyle("quality-head", 0), textAlign: "center", marginBottom: "64px" }}>
            <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #C9A227; margin-bottom: 18px;")}>QUALITY &amp; HALAL ASSURANCE · ضمان الجودة</div>
            <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0 auto; color: #F4EBDC; max-width: 640px;")}>
              Certified halal. Verified quality. No exceptions.
            </h2>
          </div>
          <div style={css("display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;")}>
            {qualityData.map((q, i) => (
              <div key={q.id} data-reveal-id={q.id} ref={registerReveal} style={{ ...revealStyle(q.id, i * 0.1), background: "rgba(244,235,220,0.05)", border: "1px solid rgba(244,235,220,0.1)", borderRadius: "6px", padding: "30px 24px" }}>
                <div style={css("width: 36px; height: 36px; border-radius: 50%; background: #C9A227; display: flex; align-items: center; justify-content: center; color: #2A1712; font-weight: 700; margin-bottom: 20px;")}>✓</div>
                <div style={css("font-weight: 700; font-size: 15px; color: #F4EBDC; margin-bottom: 10px;")}>{q.title}</div>
                <div style={css("font-size: 13.5px; color: rgba(244,235,220,0.6); line-height: 1.6;")}>{q.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ INNOVATION ============ */}
      <div style={css("padding: 140px 48px; background: #F4EBDC;")}>
        <div style={css("max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 90px; align-items: center;")}>
          <div data-reveal-id="innov-text" ref={registerReveal} style={revealStyle("innov-text", 0)}>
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
          </div>
          <div data-reveal-id="innov-img" ref={registerReveal} style={{ ...revealStyle("innov-img", 0.15), display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
            <div style={css("aspect-ratio: 3/4; border-radius: 4px; background: repeating-linear-gradient(135deg, #E7D6B8, #E7D6B8 12px, #DEC9A4 12px, #DEC9A4 24px); display: flex; align-items: center; justify-content: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 11px; text-align: center; padding: 12px; margin-top: 50px;")}>[ TEST KITCHEN PHOTO ]</div>
            <div style={css("aspect-ratio: 3/4; border-radius: 4px; background: repeating-linear-gradient(135deg, #D9C4A0, #D9C4A0 12px, #CBB187 12px, #CBB187 24px); display: flex; align-items: center; justify-content: center; color: #6E1F30; font-family: 'Courier New', monospace; font-size: 11px; text-align: center; padding: 12px;")}>[ FLAVOR TESTING PHOTO ]</div>
          </div>
        </div>
      </div>

      {/* ============ PRODUCTS (horizontal gallery) ============ */}
      <div id="products" style={css("padding: 140px 0 120px 0; background: #EFE3CF; overflow: hidden;")}>
        <div style={css("max-width: 1180px; margin: 0 auto 56px auto; padding: 0 48px; display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; flex-wrap: wrap;")}>
          <div>
            <div style={css("font-size: 12.5px; letter-spacing: 0.2em; font-weight: 700; color: #6E1F30; margin-bottom: 18px;")}>OUR PRODUCTS · منتجاتنا</div>
            <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0; color: #2A1712; max-width: 560px;")}>
              A full range, made for the everyday table.
            </h2>
          </div>
          <div style={css("font-size: 14px; color: #7A6A5F; max-width: 340px;")}>Scroll to browse the range — from crispy bites to ready-to-cook classics, every product built on the same halal standard.</div>
        </div>

        <div ref={productsScrollRef} style={css("display: flex; gap: 26px; overflow-x: auto; padding: 0 48px 40px 48px; scroll-snap-type: x proximity;")}>
          {categoriesData.map((p) => (
            <div key={p.id} style={css("scroll-snap-align: start; flex: 0 0 320px; background: #F8F1E4; border-radius: 8px; overflow: hidden; box-shadow: 0 20px 40px -24px rgba(42,23,18,0.25);")}>
              <div style={{ aspectRatio: "1/1", background: p.stripe, display: "flex", alignItems: "center", justifyContent: "center", color: "#6E1F30", fontFamily: "'Courier New', monospace", fontSize: "11px", textAlign: "center", padding: "16px" }}>
                [ PRODUCT SHOT ]<br />{p.label}
              </div>
              <div style={css("padding: 24px;")}>
                <div style={css("font-family: 'Domine', serif; font-weight: 700; font-size: 19px; color: #2A1712; margin-bottom: 8px;")}>{p.label}</div>
                <div style={css("font-size: 13.5px; color: #7A6A5F; line-height: 1.55;")}>{p.blurb}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={css("max-width: 1180px; margin: 0 auto; padding: 0 48px;")}>
          <div style={css("height: 3px; background: rgba(110,31,48,0.12); border-radius: 2px; overflow: hidden;")}>
            <div style={{ width: `${Math.max(8, productsScrollPct * 100)}%`, transition: "width 0.1s linear", height: "100%", background: "#6E1F30", borderRadius: "2px" }} />
          </div>
        </div>
      </div>

      {/* ============ CONTACT ============ */}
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
    </div>
  );
}
