"use client";

import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-white" style={{ paddingTop: "clamp(8px, 1.1vw, 14px)", paddingLeft: "clamp(8px, 1.1vw, 14px)", paddingRight: "clamp(8px, 1.1vw, 14px)", paddingBottom: 0 }}>
      <div className="w-full bg-[#0C3057] py-24 px-4 sm:px-8 lg:px-12  relative overflow-hidden rounded-t-[32px] rounded-b-none border-b border-white/5">
        {/* Background ambient light */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(100%_80%_at_50%_0%,rgba(255,255,255,0.03),transparent_60%)]" />
        <div className="absolute -right-32 top-1/3 w-[460px] h-[460px] rounded-full pointer-events-none bg-[#F9B418]/5 blur-[120px]" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 relative z-10">

          {/* Left Column: Direct Contact Info */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#F9B418] block mb-3 uppercase ">
                GET IN TOUCH · تواصل معنا
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-6">
                Let&apos;s build the <br />future <span className="text-[#F9B418]">together.</span>
              </h2>
              <p className="text-sm md:text-base text-white/70 leading-relaxed mb-10 max-w-md font-light">
                Whether you are a retail customer, restaurant partner, or wholesale client, our team in Doha is always here to support you.
              </p>
            </div>

            {/* Clean borderless contact strips */}
            <div className="flex flex-col gap-6 max-w-md">
              <div className="flex gap-4 pb-5 border-b border-white/10 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#F9B418]" />
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-[#F9B418] uppercase block mb-1 ">
                    DOHA SHOWROOM &amp; COUNTER
                  </span>
                  <span className="text-sm text-white font-medium">
                    Salwa Road, Doha, State of Qatar
                  </span>
                </div>
              </div>

              <div className="flex gap-4 pb-5 border-b border-white/10 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#F9B418]" />
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-[#F9B418] uppercase block mb-1 ">
                    WHATSAPP &amp; TELEPHONE
                  </span>
                  <span className="text-sm text-white font-medium">
                    +974 4000 1234
                  </span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#F9B418]" />
                </div>
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-[#F9B418] uppercase block mb-1 ">
                    EMAIL ADDRESS
                  </span>
                  <span className="text-sm text-white font-medium">
                    enquiries@perla-food.com
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium High-Contrast Form Box */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl flex flex-col justify-between relative overflow-hidden border border-slate-100">
            <div>
              <h3 className="font-serif text-2xl text-[#0C3057] font-semibold mb-2">
                Send us a message
              </h3>
              <p className="text-xs text-slate-400 mb-8">
                We usually respond within 2 hours during business hours.
              </p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-5">
              <div>
                <label className="text-[9px] font-bold tracking-widest text-[#0C3057] uppercase block mb-1.5 ">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Ahmed Al-Thani"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00538B] focus:border-[#00538B] outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-[9px] font-bold tracking-widest text-[#0C3057] uppercase block mb-1.5 ">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.qa"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00538B] focus:border-[#00538B] outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-bold tracking-widest text-[#0C3057] uppercase block mb-1.5 ">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="Optional"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00538B] focus:border-[#00538B] outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[9px] font-bold tracking-widest text-[#0C3057] uppercase block mb-1.5 ">
                  Your Message
                </label>
                <textarea
                  placeholder="How can we help your business?"
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#00538B] focus:border-[#00538B] outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full flex items-center justify-center gap-2 bg-[#0C3057] text-[#F9B418] hover:bg-[#00538B] hover:text-white text-xs font-bold tracking-widest py-4 rounded-xl uppercase transition-all duration-300 shadow-md active:scale-[0.98]"
              >
                <Send className="w-3.5 h-3.5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
