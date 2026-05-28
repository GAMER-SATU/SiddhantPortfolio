"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const constraintsRef = useRef<HTMLDivElement>(null);

  // Sticker data representing active links & interactive vectors
  const stickers = [
    {
      id: "sticker-rock",
      type: "circle",
      contentId: "quantum-reactor",
      label: "DRAG ME • DRAG ME • ",
      initialX: 80,
      initialY: 40,
      rotate: -12,
      color: "bg-[#FFFCEB] border-black/10 text-black",
      badgeColor: "text-black/60",
    },
    {
      id: "sticker-tongue",
      type: "circle",
      contentId: "cyber-biohazard",
      label: "DRAG ME • DRAG ME • ",
      initialX: 320,
      initialY: 100,
      rotate: 15,
      color: "bg-[#FFF1F2] border-black/10 text-black",
      badgeColor: "text-rose-500/80",
    },
    {
      id: "sticker-heart",
      type: "circle",
      contentId: "radar-waveform",
      label: "DRAG ME • DRAG ME • ",
      initialX: 740,
      initialY: 60,
      rotate: -8,
      color: "bg-[#F5F3FF] border-black/10 text-black",
      badgeColor: "text-violet-500/80",
    },
    {
      id: "sticker-linkedin",
      type: "pill",
      label: "LINKEDIN",
      href: "https://linkedin.com/in/siddhant-dhende",
      initialX: 140,
      initialY: 145,
      rotate: 5,
      color: "bg-[#E0F2FE] hover:bg-[#bae6fd] text-sky-950 font-bold border-sky-200/50 shadow-md",
    },
    {
      id: "sticker-email",
      type: "pill",
      label: "EMAIL ME",
      href: "mailto:sd2247@cornell.edu",
      initialX: 420,
      initialY: 45,
      rotate: -6,
      color: "bg-[#ECFDF5] hover:bg-[#d1fae5] text-emerald-950 font-bold border-emerald-200/50 shadow-md",
    },
    {
      id: "sticker-phone",
      type: "pill",
      label: "CALL: +1 (607) 262-0127",
      href: "tel:+16072620127",
      initialX: 560,
      initialY: 135,
      rotate: 12,
      color: "bg-[#FEF3C7] hover:bg-[#fde68a] text-amber-950 font-bold border-amber-200/50 shadow-md",
    },
    {
      id: "sticker-cornell",
      type: "pill",
      label: "CORNELL M.ENG",
      href: "https://www.cornell.edu",
      initialX: 270,
      initialY: -10,
      rotate: -10,
      color: "bg-[#FFF5F5] hover:bg-[#fee2e2] text-red-950 font-semibold border-red-200/50 shadow-sm",
    },
    {
      id: "sticker-lt",
      type: "pill",
      label: "L&T ENERGY HYDROCARBON",
      href: "https://www.larsentoubro.com",
      initialX: 500,
      initialY: 15,
      rotate: 8,
      color: "bg-[#F3F4F6] hover:bg-[#e5e7eb] text-gray-950 font-semibold border-gray-300/50 shadow-sm",
    },
  ];

  // Render bespoke custom vector illustrations inside circle badges
  const renderStickerGraphic = (contentId?: string) => {
    if (!contentId) return null;
    switch (contentId) {
      case "quantum-reactor":
        return (
          <svg className="w-14 h-14 text-black animate-pulse" viewBox="0 0 100 100" fill="none">
            {/* Concentric dashed chemical orbits */}
            <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
            <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="1.2" />
            {/* Intersecting flow lines */}
            <path d="M 20,50 Q 50,15 80,50 T 20,50" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
            <path d="M 20,50 Q 50,85 80,50 T 20,50" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
            {/* Glow outer core */}
            <circle cx="50" cy="50" r="9" stroke="var(--accent-primary)" strokeWidth="1" className="animate-ping" style={{ animationDuration: "3s" }} />
            {/* Constant reactor core */}
            <circle cx="50" cy="50" r="5" fill="var(--accent-primary)" />
            {/* Electron node details */}
            <circle cx="50" cy="22" r="2.5" fill="currentColor" />
            <circle cx="50" cy="78" r="2.5" fill="currentColor" />
          </svg>
        );
      case "cyber-biohazard":
        return (
          <svg className="w-14 h-14 text-rose-600" viewBox="0 0 100 100" fill="none">
            {/* Spiky gear-shaped cyber hazard badge */}
            <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
            {/* Rotating radar sweep */}
            <motion.line 
              x1="50" y1="50" x2="50" y2="15" 
              stroke="currentColor" strokeWidth="1.5" 
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "50px 50px" }}
            />
            {/* Three biohazard chemical blades */}
            <path d="M 50,22 C 42,22 38,32 50,39 C 62,32 58,22 50,22 Z" fill="currentColor" opacity="0.85" />
            <path d="M 26,60 C 30,52 42,50 45,62 C 48,74 34,70 26,60 Z" fill="currentColor" opacity="0.85" />
            <path d="M 74,60 C 70,52 58,50 55,62 C 52,74 66,70 74,60 Z" fill="currentColor" opacity="0.85" />
            {/* Crosshair grid lines */}
            <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
            <line x1="8" y1="50" x2="92" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
          </svg>
        );
      case "radar-waveform":
        return (
          <svg className="w-14 h-14 text-violet-600 animate-pulse" viewBox="0 0 100 100" fill="none" style={{ animationDuration: "2.5s" }}>
            {/* Oscilloscope telemetry mesh */}
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
            <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
            {/* Dynamic visual frequency heartbeat */}
            <path 
              d="M 12,50 L 32,50 L 38,25 L 45,75 L 52,50 L 58,60 L 64,50 L 88,50" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            {/* High-frequency tick points */}
            <circle cx="38" cy="25" r="2" fill="currentColor" />
            <circle cx="45" cy="75" r="2" fill="currentColor" />
            {/* Compass directional lines */}
            <path d="M 50,5 L 50,12" stroke="currentColor" strokeWidth="1" />
            <path d="M 50,95 L 50,88" stroke="currentColor" strokeWidth="1" />
            <path d="M 5,50 L 12,50" stroke="currentColor" strokeWidth="1" />
            <path d="M 95,50 L 88,50" stroke="currentColor" strokeWidth="1" />
          </svg>
        );
      default:
        return null;
    }
  };

  // Distinguishes tap from drag
  const handleStickerTap = (href?: string) => {
    if (!href) return;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <footer id="contact" className="relative w-full bg-background text-foreground border-t border-foreground/10 py-16 overflow-hidden select-none z-20">
      
      {/* 1. SCROLLING MARQUEE HEADER */}
      <div className="w-full overflow-hidden border-b border-foreground/5 py-4 bg-background">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(6)].map((_, index) => (
            <span
              key={index}
              className="inline-flex items-center text-5xl md:text-8xl font-black font-display-serif uppercase tracking-tight mx-4 text-foreground/90"
            >
              CONTACTS <span className="text-accent-primary mx-6">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. EXACT COLUMNS (MINIMAL & ULTRA-SLEEK TIMELINE INFO) */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 py-8 text-[10px] font-mono text-foreground/40 tracking-[0.25em] uppercase leading-relaxed border-b border-foreground/5">
        <div className="text-left max-w-xs">
          ACADEMIC TRAINING • CORNELL M.ENG
        </div>
        <div className="md:text-center max-w-xs mx-auto">
          NATIONWIDE RELOCATION • AVAILABLE NOW
        </div>
        <div className="md:text-right max-w-xs ml-auto">
          © {new Date().getFullYear()} ALL RIGHTS RESERVED
        </div>
      </div>

      {/* 3. INTERACTIVE DRAGGABLE STICKERS PLAYGROUND */}
      <div 
        ref={constraintsRef} 
        className="relative w-full h-[320px] md:h-[280px] bg-foreground/[0.01] rounded-[32px] border border-foreground/5 max-w-7xl mx-auto px-6 overflow-hidden cursor-grab active:cursor-grabbing mb-10 animate-pulse"
        style={{ animationDuration: "8s" }}
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <span className="font-mono text-xs tracking-[0.3em] uppercase">
            ✦ Drag stickers anywhere • Tap to open ✦
          </span>
        </div>

        {stickers.map((sticker) => {
          if (sticker.type === "circle") {
            return (
              <motion.div
                key={sticker.id}
                drag
                dragConstraints={constraintsRef}
                dragElastic={0.15}
                dragTransition={{ bounceStiffness: 400, bounceDamping: 25 }}
                whileDrag={{ scale: 1.1, rotate: 0, zIndex: 100 }}
                onTap={() => handleStickerTap(sticker.href)}
                style={{
                  position: "absolute",
                  left: sticker.initialX,
                  top: sticker.initialY,
                  rotate: sticker.rotate,
                }}
                className={`w-28 h-28 rounded-full flex items-center justify-center border ${sticker.color} cursor-pointer active:cursor-grabbing select-none shadow-lg will-change-transform`}
              >
                <div className="absolute top-0 right-0 w-6 h-6 bg-background rounded-bl-full border-b border-l border-black/10 opacity-70" />
                
                <div className="relative w-full h-full flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="absolute w-full h-full animate-spin-slow pointer-events-none">
                    <path
                      id={`circle-${sticker.id}`}
                      d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                      fill="none"
                    />
                    <text className={`text-[6.5px] font-mono tracking-widest uppercase fill-current ${sticker.badgeColor}`}>
                      <textPath href={`#circle-${sticker.id}`} startOffset="0%">
                        {sticker.label}{sticker.label}
                      </textPath>
                    </text>
                  </svg>
                  {/* Dynamic Bespoke Custom Vector Illustration */}
                  <div className="flex items-center justify-center pointer-events-none select-none">
                    {renderStickerGraphic(sticker.contentId)}
                  </div>
                </div>
              </motion.div>
            );
          } else {
            return (
              <motion.div
                key={sticker.id}
                drag
                dragConstraints={constraintsRef}
                dragElastic={0.15}
                dragTransition={{ bounceStiffness: 400, bounceDamping: 25 }}
                whileDrag={{ scale: 1.08, rotate: 0, zIndex: 100 }}
                onTap={() => handleStickerTap(sticker.href)}
                style={{
                  position: "absolute",
                  left: sticker.initialX,
                  top: sticker.initialY,
                  rotate: sticker.rotate,
                }}
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/5 ${sticker.color} cursor-pointer active:cursor-grabbing select-none text-xs tracking-wider uppercase font-sans pointer-events-auto will-change-transform`}
              >
                {sticker.label}
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </motion.div>
            );
          }
        })}
      </div>

      {/* 4. MASSIVE EMAIL ADDRESS (EXACT AESTHETIC REPLICA) */}
      <div className="w-full text-center py-8 border-t border-foreground/5 bg-background flex flex-col items-center justify-center gap-6">
        <a 
          href="mailto:sd2247@cornell.edu"
          className="inline-block text-3xl sm:text-6xl md:text-[6.5vw] font-black font-display-serif tracking-tight text-foreground/80 hover:text-accent-primary transition-colors duration-500 lowercase relative group leading-none"
        >
          sd2247@cornell.edu
          <span className="absolute bottom-0 left-0 w-0 h-1.5 bg-accent-primary group-hover:w-full transition-all duration-500 ease-out" />
        </a>
        
        <div className="text-[10px] font-mono tracking-[0.2em] text-foreground/30 uppercase mt-4">
          MADE BY{" "}
          <a 
            href="https://instagram.com/4zurit" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-foreground/40 hover:text-accent-primary font-bold transition-colors duration-300 border-b border-foreground/10 hover:border-accent-primary pb-0.5"
          >
            SATYADEV / @4zurit
          </a>
        </div>
      </div>

    </footer>
  );
}
