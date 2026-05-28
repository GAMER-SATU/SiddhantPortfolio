"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KineticText } from "@/components/ui/kinetic-text";

const skillsRow1 = [
  "PFD / P&ID Reviews", "FEED Engineering", "Commissioning", 
  "Process Simulation", "Equipment Sizing", "Heat & Material Balances",
  "PSM", "HAZOP", "FMEA / RCA", "Risk Assessment", "OSHA Compliance"
];

const skillsRow2 = [
  "Six Sigma", "Lean / Kaizen", "DMAIC", "SPC", "5S & 6S", "GMP",
  "MATLAB", "Julia", "MS Office Suite", "Process Modeling", "Data Analysis",
  "Process Safety Management"
];

const skillsRow3 = [
  "Communication", "Public Speaking", "Leadership", "Mentoring", 
  "Problem Solving", "Team Collaboration", "Project Management", "Digital Twins"
];

export default function Skills() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Basic seamless marquee logic using GSAP timeline
      const speed1 = 30; // seconds
      const speed2 = 35;
      const speed3 = 25;

      gsap.to(".marquee-1-inner", {
        xPercent: -50,
        ease: "none",
        duration: speed1,
        repeat: -1
      });

      gsap.fromTo(".marquee-2-inner", 
        { xPercent: -50 },
        {
          xPercent: 0,
          ease: "none",
          duration: speed2,
          repeat: -1
        }
      );

      gsap.to(".marquee-3-inner", {
        xPercent: -50,
        ease: "none",
        duration: speed3,
        repeat: -1
      });

    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={container} className="py-32 relative z-10 bg-background border-t border-foreground/10 overflow-hidden flex flex-col justify-center min-h-[70vh]">
      
      <div className="container mx-auto px-6 mb-20 text-center relative z-20">
        <h2 className="text-sm font-mono text-accent-primary tracking-widest uppercase mb-4">Capabilities</h2>
        <KineticText 
          text="Technical Toolkit" 
          as="h3" 
          className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter justify-center" 
        />
      </div>

      <div className="flex flex-col gap-10 md:gap-16 opacity-60 hover:opacity-100 transition-opacity duration-700 w-full overflow-hidden relative">
        
        {/* Marquee 1 */}
        <div className="w-full overflow-hidden flex whitespace-nowrap">
          <div className="marquee-1-inner w-max inline-flex shrink-0 items-center gap-10 md:gap-16 pr-10 md:pr-16 text-4xl md:text-6xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-foreground/40 via-foreground to-foreground/40">
            {[...skillsRow1, ...skillsRow1].map((skill, i) => (
              <span key={`r1-${i}`} className="flex shrink-0 items-center gap-10 md:gap-16 text-foreground">
                {skill}
                <span className="w-4 h-4 md:w-6 md:h-6 shrink-0 rounded-full bg-accent-primary" />
              </span>
            ))}
          </div>
        </div>

        {/* Marquee 2 */}
        <div className="w-full overflow-hidden flex whitespace-nowrap">
          <div className="marquee-2-inner w-max inline-flex shrink-0 items-center gap-10 md:gap-16 pr-10 md:pr-16 text-4xl md:text-6xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground/40 to-foreground">
            {[...skillsRow2, ...skillsRow2].map((skill, i) => (
              <span key={`r2-${i}`} className="flex shrink-0 items-center gap-10 md:gap-16">
                <span className="style-outline">{skill}</span>
                <span className="w-4 h-4 md:w-6 md:h-6 shrink-0 bg-foreground rotate-45" />
              </span>
            ))}
          </div>
        </div>

        {/* Marquee 3 */}
        <div className="w-full overflow-hidden flex whitespace-nowrap">
          <div className="marquee-3-inner w-max inline-flex shrink-0 items-center gap-10 md:gap-16 pr-10 md:pr-16 text-4xl md:text-6xl font-black uppercase tracking-tighter text-foreground">
            {[...skillsRow3, ...skillsRow3].map((skill, i) => (
              <span key={`r3-${i}`} className="flex shrink-0 items-center gap-10 md:gap-16 opacity-50 hover:opacity-100 transition-opacity duration-300">
                {skill}
                <span className="w-4 h-4 md:w-6 md:h-6 shrink-0 rounded-full border-4 border-accent-primary" />
              </span>
            ))}
          </div>
        </div>

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .style-outline {
          -webkit-text-stroke: 1px var(--foreground);
          color: transparent;
        }
      `}} />
    </section>
  );
}
