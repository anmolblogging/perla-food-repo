"use client";

import { CSSProperties, useEffect, useState } from "react";
import { css, Hoverable } from "../util";
import { categoriesData } from "../data";

export default function ExploreRange() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [liveIndex, setLiveIndex] = useState(0);

  // Live production pulse — cycles through the zones while none is selected.
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveIndex((i) => (i + 1) % categoriesData.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const selectCategory = (id: string) =>
    setSelectedCategory((cur) => (cur === id ? null : id));
  const clearSelection = () => setSelectedCategory(null);

  const selectedData =
    categoriesData.find((c) => c.id === selectedCategory) || null;

  return (
    <div id="range" style={css("position: relative; padding: 100px 0 90px 0; background: linear-gradient(180deg, #F4EBDC 0%, #ECDBBB 100%); overflow: hidden;")}>
      <div style={css("position: absolute; top: -80px; right: -80px; font-size: 300px; font-family: 'Domine', serif; color: rgba(110,31,48,0.035); font-weight: 700; line-height: 1; user-select: none;")}>حلال</div>

      <div style={css("text-align: center; max-width: 680px; margin: 0 auto 56px auto; padding: 0 24px; position: relative; z-index: 1;")}>
        <div style={css("font-size: 12.5px; letter-spacing: 0.22em; font-weight: 700; color: #C9A227; margin-bottom: 18px;")}>LIVE FACTORY FLOOR PLAN · استكشف</div>
        <h2 style={css("font-family: 'Domine', serif; font-weight: 700; font-size: clamp(30px, 3.6vw, 48px); line-height: 1.14; margin: 0 0 16px 0; color: #2A1712;")}>
          Six zones. One continuous line.
        </h2>
        <p style={css("font-size: 16px; line-height: 1.6; color: #5A453C; margin: 0 0 20px 0;")}>
          Raw Natuarl meat becomes six crafts on a single working floor — tap any zone to see what comes off it.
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
              Natuarl CHECKPOINT — EVERY ZONE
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
  );
}
