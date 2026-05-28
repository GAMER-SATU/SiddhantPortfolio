"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { animate } from "animejs";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);

  const triggerAnimeAnimations = () => {
    // Anime.js SVG Path Drawing
    animate("#reactor-svg .draw-path", {
      strokeDashoffset: 0,
      ease: "inOutSine",
      duration: 1800,
      delay: (_el: unknown, i: number) => i * 150,
    });

    // Anime.js Node pulse/glow
    animate("#reactor-svg .svg-node", {
      scale: [0, 1],
      opacity: [0, 1],
      ease: "outElastic(1, .6)",
      duration: 1000,
      delay: 1200
    });

    // Anime.js Metric tickers counting up
    const tickers = container.current?.querySelectorAll(".metric-ticker");
    if (tickers) {
      tickers.forEach(ticker => {
        const val = parseFloat(ticker.getAttribute("data-val") || "0");
        const isFloat = val % 1 !== 0;
        
        const obj = { value: 0 };
        animate(obj, {
          value: val,
          ease: "outExpo",
          duration: 2000,
          onUpdate: () => {
            if (ticker) {
              ticker.textContent = isFloat 
                ? obj.value.toFixed(1) 
                : Math.floor(obj.value).toString();
            }
          }
        });
      });
    }
  };

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    // 1. Initial State setting
    gsap.set(".hero-portrait-wrapper", {
      clipPath: "inset(100% 0% 0% 0%)",
    });
    
    // 2. Timeline Reveal Animation
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.to(".hero-portrait-wrapper", {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.6,
      ease: "power4.inOut",
    })
    .to(".hero-portrait-img", {
      scale: 1.05,
      duration: 1.6,
      ease: "power4.inOut",
    }, "<")
    // Slide out left and right names (inner text elements)
    .from(".hero-title-left-inner", {
      xPercent: 35,
      opacity: 0,
      duration: 1.4,
    }, "-=0.6")
    .from(".hero-title-right-inner", {
      xPercent: -35,
      opacity: 0,
      duration: 1.4,
    }, "<")
    // Mobile titles slide up
    .from(".hero-mobile-title-first", {
      y: 40,
      opacity: 0,
      duration: 1.2,
    }, "-=1.2")
    .from(".hero-mobile-title-second", {
      y: 40,
      opacity: 0,
      duration: 1.2,
    }, "-=1.0")
    // Cards slide up
    .from(".hero-card-left", {
      y: 60,
      opacity: 0,
      duration: 1.2,
    }, "-=1.0")
    .from(".hero-card-right", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      onComplete: () => {
        // Trigger Anime.js animations once cards are revealed!
        triggerAnimeAnimations();
      }
    }, "-=1.0")
    // Scroll indicator fades in
    .from(".hero-scroll-indicator", {
      opacity: 0,
      duration: 1,
    }, "-=0.5");

    // 3. ScrollTrigger Parallax Animations (Flowing naturally with no pinning!)
    // Portrait image zoom/scroll parallax
    gsap.to(".hero-portrait-img", {
      yPercent: 12,
      scale: 1.12,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    // Horizontal title splits - moves outer container far left & right out of the screen on scroll
    gsap.to(".hero-title-left", {
      xPercent: -45,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    gsap.to(".hero-title-right", {
      xPercent: 45,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    // Card offsets (subtle vertical parallax)
    gsap.to(".hero-card-left", {
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    gsap.to(".hero-card-right", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    // Fades out scroll indicator smoothly as scroll starts
    gsap.to(".hero-scroll-indicator", {
      opacity: 0,
      y: 20,
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "20% top",
        scrub: true,
      }
    });



  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-screen flex flex-col justify-center items-center py-20 px-6 overflow-hidden bg-background text-foreground select-none">
      {/* Visually hidden H1 for SEO and screen-reader accessibility */}
      <h1 className="sr-only">Siddhant Dhende</h1>

      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Main layout wrapper */}
      <div className="relative w-full max-w-7xl mx-auto min-h-[70vh] md:min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0 z-10 py-10 md:py-0">
        
        {/* Mobile typography replacement (hidden on desktop) */}
        <div className="md:hidden text-center z-15 flex flex-col gap-2 mb-2 select-none pointer-events-none order-1">
          <h2 className="hero-mobile-title-first font-serif text-5xl uppercase tracking-tighter text-foreground leading-none">SIDDHANT</h2>
          <h2 className="hero-mobile-title-second font-serif text-5xl uppercase tracking-tighter text-foreground leading-none">DHENDE</h2>
        </div>

        {/* LEFT SIDE (Mobile: bottom/stacked, Desktop: floating left) */}
        <div className="w-full md:w-[30%] flex flex-col items-center md:items-start z-30 md:absolute md:left-0 md:top-[60%] md:-translate-y-1/2 order-4 md:order-none">
          <div className="hero-card-left w-full max-w-[320px] p-6 glass-panel border-foreground/5 flex flex-col gap-4 text-left rounded-[20px]">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 border border-foreground/10 bg-foreground/[0.02] rounded-full">
              <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-accent-primary">
                System State: Online
              </span>
            </div>
            
            {/* SVG Drawing (Self-drawing) */}
            <div className="w-full h-20 relative flex items-center justify-center border-y border-foreground/5 py-2">
              <svg id="reactor-svg" className="w-full h-full opacity-60 text-foreground" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 10,40 H 50 C 60,40 65,15 75,15 C 85,15 90,65 100,65 C 110,65 115,40 125,40 H 165" stroke="currentColor" strokeWidth="1.5" className="draw-path" style={{ strokeDasharray: 300, strokeDashoffset: 300 }} />
                <circle cx="75" cy="15" r="3" fill="var(--accent-primary)" className="svg-node" />
                <circle cx="100" cy="65" r="3" fill="var(--accent-primary)" className="svg-node" />
                <path d="M 165,40 C 175,25 190,25 200,40 C 210,55 225,55 235,40 H 270" stroke="currentColor" strokeWidth="1.5" className="draw-path" style={{ strokeDasharray: 300, strokeDashoffset: 300 }} />
                <circle cx="200" cy="40" r="3.5" stroke="currentColor" strokeWidth="1" />
                <circle cx="235" cy="40" r="3.5" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            {/* Signature */}
            <div className="flex flex-col items-end w-full h-12 relative select-none">
              <div className="relative w-36 h-full flex items-center justify-end">
                <Image
                  src={isDark ? "/images/signature dark mode.png" : "/images/signature light mode.png"}
                  alt="Siddhant Dhende Signature"
                  fill
                  sizes="144px"
                  priority
                  className={`object-contain transition-all duration-300 ${
                    isDark ? "drop-shadow(0 0 6px rgba(213, 255, 64, 0.15))" : "signature-image-accent"
                  }`}
                />
              </div>
              <p className="text-[9px] font-mono text-foreground/40 uppercase tracking-widest mt-1">digital twin signature</p>
            </div>
          </div>
        </div>

        {/* CENTER PORTRAIT (Z-index 20) */}
        <div className="hero-portrait-container relative z-20 flex justify-center items-end w-full md:w-auto order-2 md:order-none md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2">
          <div className="hero-portrait-wrapper relative w-[440px] md:w-[820px] aspect-[3/4] transform md:-translate-y-44 md:-translate-x-8">
            <Image
              src="/images/siddhant_portrait.png"
              alt="Siddhant Dhende Portrait"
              width={820}
              height={1093}
              priority
              className="object-contain object-bottom hero-portrait-img w-full h-full absolute bottom-0"
            />
            {/* Smooth bottom fade-out to blend the cut-off suit into the background */}
            <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* RIGHT SIDE (Mobile: bottom/stacked, Desktop: floating right) */}
        <div className="w-full md:w-[30%] flex flex-col items-center md:items-end z-30 md:absolute md:right-0 md:top-[60%] md:-translate-y-1/2 order-3 md:order-none">
          <div className="hero-card-right w-full max-w-[320px] p-6 glass-panel border-foreground/5 flex flex-col gap-6 text-left rounded-[20px]">
            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-mono uppercase tracking-widest text-foreground/50">Profile Summary</h3>
              <p className="text-sm font-light text-foreground/75 leading-relaxed">
                <strong className="text-foreground font-semibold">Senior Process Engineer</strong> specializing in scalable architectures, complex system orchestration, and digital twins.
              </p>
            </div>

            {/* Metric tickers */}
            <div className="border-y border-foreground/5 py-4 flex justify-between gap-4">
              <div>
                <div className="flex items-baseline">
                  <span className="text-xs font-mono text-accent-primary mr-0.5">$</span>
                  <span className="metric-ticker text-2xl font-bold font-mono tracking-tight text-foreground" data-val="2.9">0.0</span>
                  <span className="text-xs font-mono text-accent-primary ml-0.5">B</span>
                </div>
                <span className="text-[9px] font-mono text-foreground/40 uppercase tracking-widest">Designed EPC</span>
              </div>
              <div className="text-right">
                <div className="flex items-baseline justify-end">
                  <span className="metric-ticker text-2xl font-bold font-mono tracking-tight text-foreground" data-val="3">0</span>
                  <span className="text-xs font-mono text-accent-primary ml-0.5">+</span>
                  <span className="text-[10px] font-mono text-foreground/70 uppercase ml-1">Yrs</span>
                </div>
                <span className="text-[9px] font-mono text-foreground/40 uppercase tracking-widest">Aramco & L&T</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
              <a 
                href="#experience" 
                className="w-full px-5 py-3 bg-accent-primary text-black font-bold text-xs uppercase tracking-wider rounded-full hover:bg-foreground hover:text-background transition-colors text-center shadow-lg shadow-accent-primary/20 hover:shadow-xl hover:shadow-foreground/10 flex items-center justify-center gap-2 pointer-events-auto"
              >
                Explore Systems
              </a>
              <a 
                href="#contact" 
                className="w-full text-center text-foreground/60 hover:text-accent-primary font-mono tracking-wider uppercase text-xs transition-colors border-b border-transparent hover:border-accent-primary pb-1 pointer-events-auto"
              >
                Init Contact
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* HUGE OVERLAID NAME SPLIT (Desktop: behind portrait, Mobile: stacked text) */}
      <div className="absolute inset-0 w-full h-full hidden md:flex items-center justify-center pointer-events-none z-10 select-none overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-6 h-full flex justify-between items-center relative font-serif text-[8vw] xl:text-[6.8rem] uppercase tracking-tighter leading-none text-foreground">
          <div className="hero-title-left text-right w-1/2 flex items-center justify-end h-full pr-[2vw]">
            <span className="hero-title-left-inner inline-block">SIDDHANT</span>
          </div>
          <div className="hero-title-right text-left w-1/2 flex items-center justify-start h-full pl-[2vw]">
            <span className="hero-title-right-inner inline-block">DHENDE</span>
          </div>
        </div>
      </div>



      {/* Scroll indicator */}
      <div className="hero-scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-20">
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-foreground">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-foreground/50 to-transparent"></div>
      </div>
    </section>
  );
}
