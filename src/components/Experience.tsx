"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { KineticText } from "@/components/ui/kinetic-text";

const experiences = [
  {
    role: "Senior Process Engineer",
    company: "Larsen & Toubro Energy Hydrocarbon",
    location: "India",
    date: "Oct 2022 – Dec 2024",
    details: [
      "Designed and optimized process flows (PFDs, P&IDs, HMBs) to deliver scalable, cost-competitive, compliant designs across 10+ unit operations from FEED through detailed engineering, resulting in full code-compliant handover for the $2.9B Saudi Aramco Jafurah GCP on schedule.",
      "Led process scale-up and commissioning engineering to translate design parameters into full-plant operational readiness for a Dual Feed Cracker Unit (1,090 KTPA PE + 520 KTPA PP), resulting in on-time startup with 100+ pre-startup punch items resolved across 5+ multidisciplinary teams.",
      "Developed 20+ mass/energy balance models and process simulations to evaluate efficiency, scalability, and cost performance across unit operations, resulting in data-driven design refinements that improved process economics by ~10% and reduced iteration cycles.",
      "Drove Lean/DMAIC initiatives across 3 EPC project teams to apply structured refinement and improve cross-functional delivery across 4+ engineering disciplines, resulting in ~15% reduction in engineering rework and ~2 week improvement in front-end loading delivery timelines.",
      "Performed root cause failure analysis (RCFA) and FMEA on process and equipment upsets to reduce downtime and improve unit reliability."
    ]
  },
  {
    role: "Research Intern",
    company: "National Chemical Laboratory",
    location: "Pune, India",
    date: "Feb 2022 – Jul 2022",
    details: [
      "Conducted engineering calculations to evaluate operating conditions to reduce energy consumption and improve separation efficiency by ~12%.",
      "Performed process modeling, mass balance validation, process optimization studies using VLE data to improve column performance by ~10%."
    ]
  },
  {
    role: "Instructional Support & TA",
    company: "Cornell University",
    location: "Ithaca, NY",
    date: "Jan 2025 – May 2026",
    details: [
      "SYSEN 5490/5493 (MBSE & Coding with Generative AI): Led recitation sessions and guided students in system modeling, Digital Twins, and AI.",
      "CHEME 4620 Senior Design: Provided technical feedback to senior ChemE capstone design teams on deliverables.",
      "ENMGT 5920 Product Management: Delivered coursework to 160+ students; coordinated sessions and exam logistics.",
      "Energy Transition Club (ETC): Applied Lean Six Sigma to streamline renewable energy workflows."
    ]
  }
];

export default function Experience() {
  const container = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".exp-header-text", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, container);
    return () => ctx.revert();
  }, []);


  return (
    <section id="experience" ref={container} className="py-32 relative z-10 border-t border-foreground/10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 exp-header-text">
          <KineticText 
            text="Work History" 
            as="h2" 
            className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground uppercase" 
          />
          <div className="text-sm font-mono text-foreground/40 max-w-xs">
            PROFESSIONAL TIMELINE &bull; EPC AND ACADEMIA
          </div>
        </div>

        <div className="w-full border-t border-foreground/20">
          {experiences.map((exp, i) => {
            const isActive = activeIdx === i;
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                className="border-b border-foreground/20 py-8 cursor-pointer group"
                onClick={() => setActiveIdx(isActive ? null : i)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-mono text-accent-primary mb-2">{exp.date}</div>
                    <h3 className="text-3xl md:text-4xl font-medium text-foreground group-hover:text-accent-primary transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-lg text-foreground/60 mt-2">{exp.company} &mdash; {exp.location}</div>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center shrink-0 group-hover:border-accent-primary group-hover:bg-accent-primary/10 transition-all">
                    {isActive ? <Minus className="w-5 h-5 text-foreground" /> : <Plus className="w-5 h-5 text-foreground" />}
                  </div>
                </div>

                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-8 pb-4 md:w-3/4 ml-auto">
                        <ul className="space-y-6">
                          {exp.details.map((detail, j) => (
                            <li key={j} className="text-lg text-foreground/80 leading-relaxed border-l border-accent-primary/30 pl-6">
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
