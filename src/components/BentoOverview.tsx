"use client";

import { motion } from "framer-motion";
import { Mail, Target, Factory, FlaskConical, ShieldAlert, Leaf, ArrowUpRight } from "lucide-react";

export default function BentoOverview() {
  return (
    <section className="py-32 relative z-10 bg-background border-t border-foreground/10">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-sm font-mono text-accent-primary tracking-widest uppercase mb-4">Overview</h2>
          <h3 className="text-4xl md:text-6xl font-black text-foreground tracking-tighter uppercase max-w-4xl leading-[1.1]">
            Process engineer combining EPC depth with operational excellence
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">
          
          {/* Main Objective Card (Spans 8 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-industrial-900 border border-foreground/5 rounded-[24px] p-8 lg:p-12 flex flex-col justify-between group hover:border-foreground/20 transition-colors relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary opacity-5 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-accent-primary/10 flex items-center justify-center border border-accent-primary/20">
                  <Target className="w-6 h-6 text-accent-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground uppercase tracking-wider">Objective</h4>
                <span className="ml-auto px-4 py-1.5 bg-accent-primary text-black rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-black rounded-full animate-pulse" />
                  Available Immediately
                </span>
              </div>
              <p className="text-foreground/80 text-lg md:text-xl leading-relaxed font-light mb-6">
                <strong className="text-foreground font-medium">Chemical Engineer (Cornell M.Eng., May 2026)</strong> with 3+ years of process engineering experience across large-scale energy and refinery systems. Specialized in process engineering, system modeling, and commissioning. Available immediately for full-time, contract, or project-based roles.
              </p>
              <p className="text-foreground/60 text-base md:text-lg leading-relaxed font-light">
                My work spans large-scale gas compression facilities, cracker units, commissioning, reliability engineering, and process safety. I thrive at the intersection of engineering rigor and operational excellence, applying tools like HAZOP, FMEA, Six Sigma, and PSM frameworks to deliver safe, efficient, and optimized processes.
              </p>
            </div>
          </motion.div>

          {/* Social / Contact Links (Spans 4 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 flex flex-col gap-6"
          >
            <a href="#contact" className="flex-1 bg-gradient-to-br from-accent-primary to-accent-primary/80 rounded-[24px] p-8 flex flex-col justify-between group hover:scale-[1.02] transition-transform shadow-lg shadow-accent-primary/10">
              <div className="flex justify-between items-start text-black">
                <Mail className="w-10 h-10" />
                <ArrowUpRight className="w-8 h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <div className="mt-8 text-black text-3xl font-extrabold uppercase tracking-tight">Email Me</div>
            </a>
            <a href="https://linkedin.com/in/siddhant-dhende" target="_blank" rel="noreferrer" className="flex-1 bg-industrial-800 border border-foreground/5 rounded-[24px] p-8 flex flex-col justify-between group hover:border-[#0a66c2]/50 hover:bg-[#0a66c2]/10 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="flex justify-between items-start text-foreground">
                <svg className="w-10 h-10 text-[#0a66c2]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <ArrowUpRight className="w-8 h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <div className="mt-8 text-foreground text-3xl font-extrabold uppercase tracking-tight">LinkedIn Profile</div>
            </a>
          </motion.div>

          {/* Core Competencies (4 cards, span 3 cols each) */}
          {[
            { icon: Factory, title: "EPC Engineering", desc: "3+ years at L&T Energy Hydrocarbon on billion-dollar energy infrastructure projects globally." },
            { icon: FlaskConical, title: "Process Design", desc: "Expert in PFDs, P&IDs, equipment sizing, and heat & material balances for complex systems." },
            { icon: ShieldAlert, title: "Process Safety", desc: "Certified in HAZOP, FMEA, PSM (OSHA 29 CFR 1910.119), and risk assessment methodologies." },
            { icon: Leaf, title: "Sustainability", desc: "Focused on energy-efficient solutions, renewable energy systems, and sustainable engineering." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="md:col-span-3 bg-industrial-900 border border-foreground/5 rounded-[24px] p-8 flex flex-col gap-5 group hover:bg-industrial-800 hover:border-foreground/20 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center border border-foreground/10 group-hover:bg-accent-primary/10 group-hover:border-accent-primary/30 transition-colors">
                <item.icon className="w-7 h-7 text-foreground/40 group-hover:text-accent-primary transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-foreground tracking-tight">{item.title}</h4>
              <p className="text-sm text-foreground/50 leading-relaxed group-hover:text-foreground/75 transition-colors">{item.desc}</p>
            </motion.div>
          ))}

          {/* Quantified Outcomes / Engineering Impact (Spans 12 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-12 bg-industrial-900 border border-foreground/5 rounded-[24px] p-8 lg:p-12 relative overflow-hidden mt-2 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-accent-primary/50 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-primary/20 to-transparent" />
            
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative z-10">
              
              <div className="lg:w-1/3 flex flex-col justify-between">
                <div>
                  <h4 className="text-3xl font-black text-foreground uppercase tracking-wider mb-2">Engineering Impact</h4>
                  <div className="text-sm font-mono text-accent-primary uppercase tracking-widest mb-8 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-primary" />
                    Verified · L&T + NCL
                  </div>
                </div>
                <div className="bg-foreground/5 border border-foreground/10 p-6 rounded-2xl">
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    Aggregated across <strong className="text-foreground font-medium">$2.9B Aramco GCP</strong>, Dual-Feed Cracker commissioning & NCL VLE studies.
                  </p>
                </div>
              </div>

              <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
                {[
                  { val: "10+", label: "Unit Operations" },
                  { val: "20+", label: "Simulation Models" },
                  { val: "100+", label: "Pre-Startup Items" },
                  { val: "3", label: "EPC Teams Led" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-5xl lg:text-6xl font-extrabold font-mono text-foreground mb-3 tracking-tighter">{stat.val}</div>
                    <div className="text-xs font-mono text-foreground/40 uppercase tracking-widest leading-tight">{stat.label}</div>
                  </div>
                ))}

                {[
                  { val: "~10%", label: "Process Economics", sub: "Mass/energy balance refinements" },
                  { val: "~15%", label: "Rework Reduction", sub: "Lean / DMAIC methods" },
                  { val: "~12%", label: "Separation Efficiency", sub: "VLE-data optimization" },
                  { val: "~10%", label: "Performance Uplift", sub: "Mass-balance validation" },
                ].map((stat, i) => (
                  <div key={i} className="pt-8 border-t border-foreground/5">
                    <div className="text-4xl lg:text-5xl font-extrabold font-mono text-accent-primary mb-3 tracking-tighter">{stat.val}</div>
                    <div className="text-sm font-bold text-foreground mb-2 leading-tight pr-4">{stat.label}</div>
                    <div className="text-xs font-mono text-foreground/40 pr-4 leading-relaxed">{stat.sub}</div>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
