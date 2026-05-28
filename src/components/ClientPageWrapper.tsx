"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ToggleTheme } from "@/components/ui/ToggleTheme";
import { SmoothCursor } from "@/components/lightswind/smooth-cursor";

interface ClientPageWrapperProps {
  children: React.ReactNode;
}

export default function ClientPageWrapper({ children }: ClientPageWrapperProps) {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const sigRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);

  // Monitor document theme to swap light/dark signatures on the fly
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

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  useEffect(() => {
    if (!loading) return;

    // Initialize drawing vectors to hidden states
    gsap.set(".mask-path", { strokeDashoffset: 2000, strokeDasharray: 2000 });
    gsap.set("#loader-mask-safeguard", { opacity: 0 });
    gsap.set(sigRef.current, { scale: 0.95, opacity: 0, rotation: -8 });

    const tl = gsap.timeline({
      onComplete: () => {
        setLoading(false);
      }
    });

    // A. Elegant fade in
    tl.to(sigRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: "power2.out"
    })
    // B. Draw path 1 (first initial)
    .to("#loader-mask-path-1", {
      strokeDashoffset: 0,
      duration: 0.5,
      ease: "power1.inOut"
    }, "0.1")
    // C. Draw path 2 (middle name/body)
    .to("#loader-mask-path-2", {
      strokeDashoffset: 0,
      duration: 0.5,
      ease: "power1.inOut"
    }, "0.5")
    // D. Draw path 3 (last name and sweep accent line)
    .to("#loader-mask-path-3", {
      strokeDashoffset: 0,
      duration: 0.6,
      ease: "power1.inOut"
    }, "0.9")
    // E. White mask safeguard reveal
    .to("#loader-mask-safeguard", {
      opacity: 1,
      duration: 0.2,
      ease: "power2.out"
    }, "1.4")
    // F. Final subtle expansion
    .to(sigRef.current, {
      scale: 1.05,
      duration: 0.6,
      ease: "power2.out"
    }, "1.4");

  }, [loading]);

  useEffect(() => {
    if (!loading) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }
  }, [loading]);

  return (
    <>
      {/* High-end smooth follower trailing cursor in the signature accent color */}
      <SmoothCursor 
        color="var(--accent-primary)" 
        size={14} 
        glowEffect={true} 
        showTrail={true} 
        trailLength={6} 
        magneticElements="a, button, [role='button'], .cursor-pointer, .stat-block"
      />

      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-difference">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-industrial-800 via-background to-background" />

      {/* Floating Header */}
      <header className="fixed top-0 left-0 w-full z-40 bg-background/30 backdrop-blur-md border-b border-foreground/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-display-serif font-black tracking-tighter text-foreground">
            SD<span className="text-accent-primary font-bold">.</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-sans font-semibold tracking-[0.2em] uppercase">
            <a href="#experience" className="text-foreground/60 hover:text-foreground transition-colors">Experience</a>
            <a href="#projects" className="text-foreground/60 hover:text-foreground transition-colors">Selected Work</a>
            <a href="#education" className="text-foreground/60 hover:text-foreground transition-colors">Education</a>
            <a href="#skills" className="text-foreground/60 hover:text-foreground transition-colors">Skills</a>
            <a href="#awards" className="text-foreground/60 hover:text-foreground transition-colors">Awards</a>
            <a href="#contact" className="text-foreground/60 hover:text-foreground transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <ToggleTheme className="text-foreground hover:scale-110 transition-transform pointer-events-auto" />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 0.8, ease: "easeInOut" } }}
          >
            <div
              ref={sigRef}
              className="relative w-[75vw] md:w-[45vw] max-w-[460px] aspect-[991/464] flex items-center justify-center opacity-0"
            >
              <svg
                viewBox="0 0 991 464"
                className={`w-full h-full z-20 pointer-events-none transition-all duration-300 ${
                  isDark ? "drop-shadow(0 0 16px rgba(213, 255, 64, 0.25))" : "signature-image-accent"
                }`}
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <mask id="loader-sig-mask">
                    {/* Black background masks out the signature */}
                    <rect x="0" y="0" width="991" height="464" fill="black" />

                    {/* Mask Stroke 1: Sweep curve from left to initial loops */}
                    <path
                      d="M 50,230 C 120,70 180,60 210,230 C 230,340 280,340 310,210"
                      stroke="white"
                      strokeWidth="150"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      id="loader-mask-path-1"
                      className="mask-path"
                    />

                    {/* Mask Stroke 2: Connecting center loops of the first name */}
                    <path
                      d="M 300,210 C 340,160 380,260 430,220 C 480,180 520,260 570,210"
                      stroke="white"
                      strokeWidth="150"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      id="loader-mask-path-2"
                      className="mask-path"
                    />

                    {/* Mask Stroke 3: Last name and the final stylish underline sweep */}
                    <path
                      d="M 560,210 C 620,80 670,380 750,200 C 790,80 850,280 930,170 M 60,330 Q 500,345 940,320"
                      stroke="white"
                      strokeWidth="150"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      id="loader-mask-path-3"
                      className="mask-path"
                    />

                    {/* Safeguard white rect: Fades in to cover 100% of vector outline details */}
                    <rect x="0" y="0" width="991" height="464" fill="white" id="loader-mask-safeguard" style={{ opacity: 0 }} />
                  </mask>
                </defs>
                <g mask="url(#loader-sig-mask)">
                  <image
                    href={isDark ? "/images/signature dark mode.png" : "/images/signature light mode.png"}
                    width="991"
                    height="464"
                    className="w-full h-full"
                  />
                </g>
              </svg>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="content" 
            className="relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="fixed top-0 left-0 w-full h-1 bg-foreground/5 z-50 backdrop-blur-sm">
              <motion.div 
                className="h-full bg-accent-primary"
                style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
              />
            </div>

            <div id="smooth-wrapper">
              <div id="smooth-content">
                {children}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
