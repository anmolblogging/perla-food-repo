"use client";

import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-[#0F3C6D] pt-24 pb-12 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 pb-20 border-b border-white/10">
        
        {/* Left Column: Info Cards */}
        <div>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-[#FFBA00] block mb-3 uppercase">
            GET IN TOUCH · تواصل معنا
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white tracking-tight leading-[1.1] mb-6">
            Let&apos;s work <span className="text-[#FFBA00]">together.</span>
          </h2>
          <p className="text-sm md:text-base text-white/75 leading-relaxed mb-10 max-w-md">
            Whether you&apos;re a home customer, hotel or restaurant buyer, or wholesale client, our team is glad to hear from you.
          </p>

          {/* Structured Info Cards with Yellow details */}
          <div className="flex flex-col gap-4 max-w-md">
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[#FFBA00] shrink-0 mt-1" />
              <div>
                <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block mb-1">
                  SHOWROOM &amp; COUNTER
                </span>
                <span className="text-sm text-white/90">
                  Salwa Road, Doha, State of Qatar
                </span>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
              <Phone className="w-5 h-5 text-[#FFBA00] shrink-0 mt-1" />
              <div>
                <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block mb-1">
                  WHATSAPP &amp; PHONE
                </span>
                <span className="text-sm text-white/90">
                  +974 4000 1234
                </span>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
              <Mail className="w-5 h-5 text-[#FFBA00] shrink-0 mt-1" />
              <div>
                <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block mb-1">
                  EMAIL ADDRESS
                </span>
                <span className="text-sm text-white/90">
                  enquiries@dnfifactory.qa
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Redesigned Frosted Form Box */}
        <div className="relative bg-white/[0.03] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-md overflow-hidden">
          {/* Subtle Ambient Yellow Glow inside the card */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#FFBA00]/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-8">
            <MessageSquare className="w-5 h-5 text-[#FFBA00]" />
            <h3 className="font-serif text-xl text-white font-normal">
              Send us a message
            </h3>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-6 relative z-10">
            <div>
              <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block mb-1">
                FULL NAME
              </span>
              <input
                type="text"
                placeholder="Ahmed Al-Thani"
                className="w-full bg-transparent border-b border-white/10 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#FFBA00] transition-colors"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block mb-1">
                  EMAIL ADDRESS
                </span>
                <input
                  type="email"
                  placeholder="you@company.qa"
                  className="w-full bg-transparent border-b border-white/10 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#FFBA00] transition-colors"
                />
              </div>
              <div>
                <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block mb-1">
                  COMPANY NAME
                </span>
                <input
                  type="text"
                  placeholder="Company name"
                  className="w-full bg-transparent border-b border-white/10 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#FFBA00] transition-colors"
                />
              </div>
            </div>

            <div>
              <span className="text-[9px] font-bold tracking-widest text-[#FFBA00] uppercase block mb-1">
                YOUR MESSAGE
              </span>
              <textarea
                placeholder="Tell us how we can help..."
                rows={3}
                className="w-full bg-transparent border-b border-white/10 py-2.5 text-sm text-white placeholder-white/20 resize-none focus:outline-none focus:border-[#FFBA00] transition-colors"
              />
            </div>

            <button
              type="submit"
              className="mt-4 bg-[#FFBA00] text-[#0F3C6D] text-xs font-bold tracking-widest py-4 rounded-xl uppercase hover:bg-white hover:text-[#0F3C6D] transition-all hover:shadow-xl active:scale-[0.98]"
            >
              SEND MESSAGE →
            </button>
          </form>
        </div>
      </div>

      {/* Professional Multi-Column Footer */}
      <div className="max-w-7xl mx-auto pt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-[#F4EBDC]">
        
        {/* Column 1: Brand details */}
        <div className="flex flex-col gap-4">
          <span className="font-serif text-2xl font-normal text-white">
            Perla Food
          </span>
          <p className="text-xs text-white/60 leading-relaxed max-w-xs">
            Standard of excellence in local Qatar food manufacturing. Built on Zabiha Halal principles in Doha&apos;s New Industrial Area.
          </p>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-bold tracking-wider text-[#FFBA00] uppercase mb-1">
            Navigation
          </span>
          <ul className="flex flex-col gap-2 text-xs text-white/70">
            <li><a href="#range" className="hover:text-[#FFBA00] transition-colors">Explore Zones</a></li>
            <li><a href="#heritage" className="hover:text-[#FFBA00] transition-colors">Our Timeline</a></li>
            <li><a href="#manufacturing" className="hover:text-[#FFBA00] transition-colors">Production Process</a></li>
            <li><a href="#products" className="hover:text-[#FFBA00] transition-colors">Product Catalog</a></li>
          </ul>
        </div>

        {/* Column 3: Quality & Standards */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-bold tracking-wider text-[#FFBA00] uppercase mb-1">
            Our Standards
          </span>
          <ul className="flex flex-col gap-2 text-xs text-white/70">
            <li>100% Zabiha Halal Certified</li>
            <li>HACCP food safety aligned</li>
            <li>State-of-the-art Cold Chain</li>
            <li>Doha local manufacturing</li>
          </ul>
        </div>

        {/* Column 4: Socials & Support */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-bold tracking-wider text-[#FFBA00] uppercase mb-1">
            Socials &amp; Contact
          </span>
          <ul className="flex flex-col gap-2 text-xs text-white/70">
            <li><a href="#" className="hover:text-[#FFBA00] transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-[#FFBA00] transition-colors">WhatsApp Business</a></li>
            <li>Phone: +974 4000 1234</li>
          </ul>
        </div>

      </div>

      {/* Footer bottom row */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
        <span>© 2026 Perla Food / DNFI Factory. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </section>
  );
}
