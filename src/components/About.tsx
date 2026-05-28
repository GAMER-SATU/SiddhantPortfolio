"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;

    // Create single scroll timeline to pin and reveal elements sequentially
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "+=120%", // Smooth scroll distance for pinning
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
      }
    });

    // 1. Reveal main statement word-by-word with blur and opacity
    tl.fromTo(
      ".about-word-inner",
      {
        opacity: 0.06,
        filter: "blur(6px)",
        y: 10,
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        stagger: 0.06,
        duration: 1.5,
        ease: "power2.out"
      }
    );

    // 2. Fade in the supporting details paragraph
    tl.fromTo(
      ".about-extra",
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.6" // Start slightly before the statement reveal finishes
    );

    // 3. Stagger the statistics panels entry
    tl.fromTo(
      ".stat-block",
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.5"
    );

  }, { scope: container });

  const statement = "Chemical engineering graduate bridging EPC scale with rigorous systems modeling. 3+ years engineering $2.9B mega-projects at L&T. Now advancing Digital Twins at Cornell. Available immediately.".split(" ");

  return (
    <section 
      id="about" 
      ref={container} 
      className="relative min-h-screen w-full flex items-center justify-center py-20 z-10 border-t border-foreground/10 bg-background text-foreground overflow-hidden"
    >
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-primary/[0.02] via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 md:gap-24">
          
          {/* Main Statement & Description */}
          <div className="w-full md:w-[65%] flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium leading-[1.2] tracking-tight text-foreground flex flex-wrap gap-x-2 md:gap-x-3 gap-y-2 md:gap-y-3 font-sans">
              {statement.map((word, i) => (
                <span key={i} className="about-word-inner inline-block will-change-transform">
                  <span className={
                    word.includes("$2.9B") || 
                    word.includes("L&T") || 
                    word.includes("Cornell") ||
                    word.includes("EPC") ||
                    word.includes("Twins")
                      ? "text-accent-primary font-bold" 
                      : "text-foreground/80"
                  }>
                    {word}
                  </span>
                </span>
              ))}
            </h2>
            
            <div className="about-extra mt-12 flex items-start gap-4 opacity-0">
              <ArrowDownRight className="w-6 h-6 md:w-8 md:h-8 text-accent-primary shrink-0 mt-1" />
              <p className="text-lg md:text-xl text-foreground/60 max-w-xl leading-relaxed">
                I thrive at the intersection of process design and operational excellence, applying HAZOP, FMEA, Six Sigma, and PSM frameworks to deliver safe, efficient, and optimized systems. 
              </p>
            </div>
          </div>

          {/* Quantified Statistics */}
          <div className="w-full md:w-[30%] flex flex-col justify-center gap-8 md:gap-12 mt-8 md:mt-0">
            {[
              { value: "3+", label: "Years EPC Experience" },
              { value: "$2.9B", label: "Project Scale Designed" },
              { value: "20+", label: "Simulation Models Built" }
            ].map((stat, i) => (
              <div key={i} className="stat-block border-t border-foreground/10 pt-5 md:pt-6 opacity-0">
                <div className="text-5xl md:text-6xl font-black tracking-tighter text-foreground mb-2 font-mono">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm font-mono text-foreground/40 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
