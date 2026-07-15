"use client";

export default function Ticker() {
  return (
    <div className="bg-[#0C3057] text-[#F9B418] overflow-hidden whitespace-nowrap py-2 text-[10px] md:text-xs font-semibold tracking-widest border-b border-white/5 uppercase select-none">
      <div className="inline-block animate-[dnfi-drift_28s_linear_infinite]">
        {[0, 1].map((rep) => (
          <span key={rep}>
            <span className="px-8">✦ CERTIFIED NATURAL, ALWAYS</span>
            <span className="px-8">MADE IN DOHA, QATAR</span>
            <span className="px-8">PROCESSED FRESH, FROZEN AT PEAK</span>
            <span className="px-8">DELIVERY ACROSS QATAR · +974 4000 1234</span>
          </span>
        ))}
      </div>
    </div>
  );
}
