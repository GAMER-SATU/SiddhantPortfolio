"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { KineticText } from "@/components/ui/kinetic-text";

// ==========================================
// HIGH-TECH INTERACTIVE PROJECTS DATA
// ==========================================
const projectsData = [
  {
    title: "Tesla BESS",
    category: "SYSTEMS DESIGN",
    index: "01",
    tagline: "250MW / 1.0GWh Energy Utility",
    image: "/images/project-tesla-bess.jpg",
    stats: [
      { label: "Power Output", val: "250", unit: "MW" },
      { label: "Storage Cap.", val: "1.0", unit: "GWh" }
    ],
    overview: "Designing a utility-scale 250 MW / 1,000 MWh Battery Energy Storage System (BESS) framework to stabilize grid parameters across the U.S. power grid.",
    tabs: [
      {
        title: "01 / SIZING",
        label: "System Sizing",
        text: "Developing utility-scale battery sizing models, optimizing chemical layout arrays, configuring voltage grids, and designing thermal control enclosures for maximum battery cell reliability and lifecycle length."
      },
      {
        title: "02 / CAPITAL",
        label: "Financial Models",
        text: "Building complete CAPEX/OPEX, Net Present Value (NPV), Internal Rate of Return (IRR), and Levelized Cost of Storage (LCOS) parameter models to evaluate viability and revenue potential across arbitrage and ancillary markets."
      },
      {
        title: "03 / INTEGRATION",
        label: "Grid Feasibility",
        text: "Standardizing interconnect protocols, studying environmental constraints, managing physical footprints, and establishing regulatory compliance guidelines for U.S. power grid integration."
      }
    ]
  },
  {
    title: "OptiSafe",
    category: "PROCESS OPTIMIZATION",
    index: "02",
    tagline: "OSHA PSM & Lean Refinement",
    image: "/images/project-optisafe.png",
    stats: [
      { label: "Throughput Gain", val: "+18.4", unit: "%" },
      { label: "Hazard Mitigation", val: "92", unit: "%" }
    ],
    overview: "Applying Lean Six Sigma and OSHA Process Safety Management (PSM) principles to eliminate process bottlenecks and isolate cascading variable risks.",
    tabs: [
      {
        title: "01 / LEAN",
        label: "DMAIC & Capacity",
        text: "Applying structured DMAIC and PDCA cycles to assess capacity limits, execute mass balance reviews, trace cascading variables, and resolve operational bottlenecks across multidisciplinary unit operations."
      },
      {
        title: "02 / HAZOP",
        label: "OSHA PSM",
        text: "Structuring Hazard and Operability (HAZOP) assessments, evaluating instrumentation safeguards, and implementing OSHA 29 CFR 1910.119 Process Safety Management (PSM) standards to ensure maximum safety margins."
      },
      {
        title: "03 / OPERATIONS",
        label: "SOP & Alignment",
        text: "Authoring clear standard operating procedures (SOPs), aligning operator transition modules, and defining change management strategies balancing throughput gains with strict chemical safety thresholds."
      }
    ]
  }
];

export default function Projects() {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const activeProject = projectsData[activeProjectIdx];

  const handleProjectSwitch = (idx: number) => {
    setActiveProjectIdx(idx);
    setActiveTabIdx(0); // Reset sub-tab on project change
  };

  return (
    <section 
      id="projects" 
      className="relative w-full bg-background text-foreground py-24 md:py-32 overflow-hidden border-t border-foreground/10"
    >
      {/* Background Ambience */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-accent-primary/2 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/2 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Cinematic Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-[10px] font-mono text-accent-primary uppercase tracking-[0.35em] mb-3 block">
              SELECTED WORK
            </span>
            <KineticText 
              text="Selected Work" 
              as="h2" 
              className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tighter uppercase leading-[0.9] font-sans" 
            />
          </div>
          <p className="text-sm md:text-base text-foreground/40 font-light leading-relaxed max-w-sm font-sans tracking-wide">
            Interactive system consoles for utility-scale storage, process optimization, and risk modeling.
          </p>
        </div>

        {/* Dynamic Project Deck Console */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-stretch w-full min-h-[560px]">
          
          {/* LEFT SIDE: Adaptive Visual Canvas Frame */}
          <div className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[300px] lg:min-h-0">
            {/* Tech Dots Accent */}
            <div className="absolute inset-0 bg-dot-pattern opacity-30 z-0 pointer-events-none rounded-[32px]" />
            
            <div className="relative w-full aspect-[16/10] max-w-[620px] rounded-[32px] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.2)] border border-foreground/5 bg-industrial-900 z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProjectIdx}
                  initial={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.95, filter: "blur(12px)" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full relative"
                >
                  <Image 
                    src={activeProject.image} 
                    alt={activeProject.title} 
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 620px"
                    className="object-cover w-full h-full filter grayscale brightness-[0.9] dark:brightness-[0.8] hover:grayscale-0 hover:scale-102 transition-all duration-700 ease-out"
                  />
                  {/* Subtle Diagonal Tech Grid Spotlight */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent-primary/10 via-transparent to-transparent pointer-events-none mix-blend-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT SIDE: High-Tech Editorial System Console */}
          <div className="w-full lg:w-1/2 flex flex-col justify-between text-left relative z-10 py-2">
            
            {/* Project Summary Header */}
            <div>
              <div className="flex items-center gap-3 mb-4 select-none">
                <span className="text-[10px] font-mono bg-foreground/5 px-2.5 py-1 rounded-md text-foreground/50 border border-foreground/5 uppercase tracking-widest">
                  Category: {activeProject.category}
                </span>
                <span className="text-xs font-mono text-accent-primary font-bold">
                  {activeProject.index} / 02
                </span>
              </div>

              {/* Title & Tagline Swap */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProjectIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <h3 className="text-4xl md:text-5xl font-bold font-sans tracking-tight text-foreground uppercase mb-2">
                    {activeProject.title}
                  </h3>
                  <div className="text-sm font-mono text-accent-primary uppercase tracking-widest mb-6">
                    {activeProject.tagline}
                  </div>
                  <p className="text-base text-foreground/60 leading-relaxed font-light font-sans max-w-xl mb-8">
                    {activeProject.overview}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Sub-Tab Specs Console */}
              <div className="w-full glass-panel border-foreground/10 rounded-[20px] p-6 bg-background/30 backdrop-blur-md mb-8">
                {/* Specs Sub-Tabs */}
                <div className="flex border-b border-foreground/10 pb-3 gap-6 overflow-x-auto no-scrollbar">
                  {activeProject.tabs.map((tab, idx) => {
                    const isTabActive = activeTabIdx === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveTabIdx(idx)}
                        className={`text-[10px] font-mono uppercase tracking-widest pb-1 transition-all duration-300 relative border-b-2 shrink-0 cursor-pointer ${
                          isTabActive 
                            ? "text-accent-primary border-accent-primary font-bold" 
                            : "text-foreground/40 border-transparent hover:text-foreground"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Sub-Tab Content Reveal */}
                <div className="h-28 overflow-y-auto no-scrollbar mt-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeProjectIdx}-${activeTabIdx}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <span className="text-[9px] font-mono text-accent-primary uppercase tracking-wider block mb-2 font-bold">
                        {activeProject.tabs[activeTabIdx].title}
                      </span>
                      <p className="text-xs text-foreground/75 leading-relaxed font-light font-sans">
                        {activeProject.tabs[activeTabIdx].text}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Bottom Section: Project Selector & Stats Symmetrically Nested */}
            <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-6 border-t border-foreground/5 pt-6 w-full mt-auto">
              
              {/* Project Swapping Tabs ( Sliding Highlight Pill ) */}
              <div className="flex items-center gap-1.5 p-1 bg-foreground/[0.03] border border-foreground/5 rounded-full relative z-20 select-none">
                {projectsData.map((proj, idx) => {
                  const isProjActive = activeProjectIdx === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleProjectSwitch(idx)}
                      className={`relative px-5 py-2 text-[10px] font-mono uppercase tracking-widest transition-colors duration-300 rounded-full cursor-pointer z-10 ${
                        isProjActive ? "text-background font-bold" : "text-foreground/50 hover:text-foreground"
                      }`}
                    >
                      {isProjActive && (
                        <motion.div
                          layoutId="activeTabPill"
                          className="absolute inset-0 bg-foreground rounded-full z-[-1]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      {proj.title}
                    </button>
                  );
                })}
              </div>

              {/* Symmetrical Stats Grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProjectIdx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-8 font-mono select-none"
                >
                  {activeProject.stats.map((stat, idx) => (
                    <div key={idx} className="text-left sm:text-right">
                      <div className="text-2xl font-black tracking-tight text-foreground">
                        {stat.val}
                        <span className="text-accent-primary text-xs font-semibold ml-0.5">
                          {stat.unit}
                        </span>
                      </div>
                      <div className="text-[8px] text-foreground/40 uppercase tracking-widest mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
