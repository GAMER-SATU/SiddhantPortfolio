"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KineticText } from "@/components/ui/kinetic-text";

export default function Education() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".edu-row", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={container} className="py-32 relative z-10 border-t border-foreground/10 bg-background overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-20 edu-row">
          <KineticText 
            text="Education" 
            as="h2" 
            className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground uppercase max-w-2xl transform-none !rotate-0 not-italic m-0 p-0" 
          />
        </div>

        <div className="flex flex-col gap-20">
          {/* Cornell */}
          <div className="edu-row relative">
              <div className="absolute -left-6 top-0 bottom-0 w-px bg-foreground/10 hidden md:block" />
              <div className="flex justify-between items-end mb-4">
                <div className="text-sm font-mono text-accent-primary uppercase tracking-widest">Jan 2025 – May 2026</div>
                <div className="text-right">
                  <div className="text-4xl font-mono font-black text-foreground">4.16</div>
                  <div className="text-xs text-foreground/50 uppercase tracking-widest">GPA</div>
                </div>
              </div>
              <h3 className="text-4xl font-medium text-foreground mb-2">Cornell University</h3>
              <div className="text-xl text-foreground/60 mb-8">Master of Engineering in Chemical Engineering &bull; Ithaca, NY</div>
              
              <div>
                <div className="text-xs font-mono text-foreground/50 uppercase tracking-widest mb-4">Selected Coursework</div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/75">
                  {["Process Design & Safety", "Project Management", "Six Sigma & Lean", "Electrochemical Engineering", "Sustainable Energy Systems", "Entrepreneurship", "Economics & Financial Decisions", "Solar & Geothermal Energy", "Machine Learning for Engineers", "Advanced Fluid Mechanics"].map(c => (
                    <span key={c} className="hover:text-foreground transition-colors cursor-default border-b border-transparent hover:border-foreground">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* VIT */}
            <div className="edu-row relative">
              <div className="absolute -left-6 top-0 bottom-0 w-px bg-foreground/10 hidden md:block" />
              <div className="flex justify-between items-end mb-4">
                <div className="text-sm font-mono text-accent-primary uppercase tracking-widest">Aug 2018 – Jul 2022</div>
                <div className="text-right">
                  <div className="text-4xl font-mono font-black text-foreground">3.80</div>
                  <div className="text-xs text-foreground/50 uppercase tracking-widest">GPA</div>
                </div>
              </div>
              <h3 className="text-4xl font-medium text-foreground mb-2">Vishwakarma Institute of Technology</h3>
              <div className="text-xl text-foreground/60 mb-8">Bachelor of Technology in Chemical Engineering &bull; Pune, India</div>
              
              <div>
                <div className="text-xs font-mono text-foreground/50 uppercase tracking-widest mb-4">Selected Coursework</div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/75">
                  {["Heat Transfer", "Mass Transfer", "Thermodynamics", "Transport Phenomena", "Fluid Mechanics", "Process Control & Instrumentation", "Process Equipment Design", "Process Calculations", "Chemical Reaction Kinetics", "Plant Economics"].map(c => (
                    <span key={c} className="hover:text-foreground transition-colors cursor-default border-b border-transparent hover:border-foreground">{c}</span>
                  ))}
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
