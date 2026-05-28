"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// SCENE 3D ROTATING WIREFRAME (MODEL STAGE)
// ==========================================
function SceneModelCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let angleX = 0;
    let angleY = 0;

    const vertices = [
      { x: 0, y: -45, z: 0 },
      { x: 35, y: 0, z: 35 },
      { x: 35, y: 0, z: -35 },
      { x: -35, y: 0, z: -35 },
      { x: -35, y: 0, z: 35 },
      { x: 0, y: 45, z: 0 }
    ];

    const edges = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1]
    ];

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      angleX += 0.005;
      angleY += 0.007;

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projected: { x: number; y: number; z: number }[] = [];

      vertices.forEach(v => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;

        const fov = 140;
        const scale = fov / (fov + z2);
        projected.push({
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2
        });
      });

      ctx.lineWidth = 1;
      edges.forEach(edge => {
        const p1 = projected[edge[0]];
        const p2 = projected[edge[1]];
        const alpha = Math.max(0.1, 0.4 * (1 - (p1.z + p2.z) / 180));
        ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      projected.forEach(p => {
        const alpha = Math.max(0.2, 0.65 * (1 - p.z / 90));
        ctx.fillStyle = `rgba(16, 185, 129, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, []);

  return <canvas ref={canvasRef} width={140} height={140} className="w-[140px] h-[140px] block" />;
}

// ==========================================
// SCENE 4 OSCILLOSCOPE WAVES (SIMULATE STAGE)
// ==========================================
function OscilloscopeWaves() {
  const waveRef = useRef<SVGPathElement>(null);
  const waveRef2 = useRef<SVGPathElement>(null);

  useEffect(() => {
    let animId: number;
    let phase = 0;

    const render = () => {
      phase += 0.05;
      
      const getPoints = (amplitude: number, freq: number, phaseOffset: number) => {
        const pts = [];
        for (let x = 0; x <= 180; x += 5) {
          const y = 50 + Math.sin(x * freq + phase + phaseOffset) * Math.sin(x * 0.008) * amplitude;
          pts.push(`${x},${y}`);
        }
        return `M ${pts.join(" L ")}`;
      };

      if (waveRef.current) {
        waveRef.current.setAttribute("d", getPoints(15, 0.04, 0));
      }
      if (waveRef2.current) {
        waveRef2.current.setAttribute("d", getPoints(10, 0.06, Math.PI / 2));
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <svg className="w-[180px] h-[100px] opacity-60" viewBox="0 0 180 100">
      <path ref={waveRef} fill="none" stroke="rgba(6, 182, 212, 0.5)" strokeWidth="1.2" />
      <path ref={waveRef2} fill="none" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
    </svg>
  );
}

// ==========================================
// MAIN PROCESS BRAIN COMPONENT
// ==========================================
export default function ProcessBrain() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!trackRef.current || !sectionRef.current) return;

    const track = trackRef.current;
    const mm = gsap.matchMedia();

    // 1. Desktop media query (>=1024px): Pinned Horizontal Flow
    mm.add("(min-width: 1024px)", () => {
      const pinWidth = track.scrollWidth - window.innerWidth;

      // Single, Master GSAP Timeline to coordinate translation and staggered animation events
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: () => `+=${pinWidth * 1.6}`,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      // Animate horizontal translation of the track
      tl.to(track, {
        x: -pinWidth,
        ease: "none",
        duration: 0.95
      }, 0.05);

      // Global Floating Parallax for SVGs/Canvases (drifting horizontally at an offset speed)
      tl.to(".diagnose-nodes-svg", { x: 120, ease: "none", duration: 0.95 }, 0.05);
      tl.to(".model-canvas-container", { x: 140, ease: "none", duration: 0.95 }, 0.05);
      tl.to(".oscilloscope-waves-container", { x: 130, ease: "none", duration: 0.95 }, 0.05);
      tl.to(".execute-reticle-container", { x: 100, ease: "none", duration: 0.95 }, 0.05);

      // Stage 1 (Detect) is already fully visible on load and entry


      // Stage 2 (Diagnose) enters around 24% scroll
      tl.fromTo(".lead-diagnose", { scale: 0.85, y: 25, opacity: 0, rotation: 2 }, { scale: 1, y: 0, opacity: 1, rotation: 0, ease: "back.out(1.6)", duration: 0.04 }, 0.20)
        .fromTo(".capsule-diagnose", { scale: 0, rotation: 20, y: -40, opacity: 0 }, { scale: 1, rotation: 3, y: 0, opacity: 1, ease: "back.out(1.8)", duration: 0.04 }, 0.22)
        .fromTo(".desc-diagnose", { scale: 0.95, y: 20, opacity: 0 }, { scale: 1, y: 0, opacity: 1, ease: "back.out(1.4)", duration: 0.04 }, 0.24);

      // Stage 3 (Model) enters around 43% scroll
      tl.fromTo(".lead-model", { scale: 0.85, y: 25, opacity: 0, rotation: -2 }, { scale: 1, y: 0, opacity: 1, rotation: 0, ease: "back.out(1.6)", duration: 0.04 }, 0.39)
        .fromTo(".capsule-model", { scale: 0, rotation: -25, y: 40, opacity: 0 }, { scale: 1, rotation: -3, y: 0, opacity: 1, ease: "back.out(1.8)", duration: 0.04 }, 0.41)
        .fromTo(".desc-model", { scale: 0.95, y: 20, opacity: 0 }, { scale: 1, y: 0, opacity: 1, ease: "back.out(1.4)", duration: 0.04 }, 0.43);

      // Stage 4 (Simulate) enters around 62% scroll
      tl.fromTo(".lead-simulate", { scale: 0.85, y: 25, opacity: 0, rotation: 2 }, { scale: 1, y: 0, opacity: 1, rotation: 0, ease: "back.out(1.6)", duration: 0.04 }, 0.58)
        .fromTo(".capsule-simulate", { scale: 0, rotation: 15, y: -40, opacity: 0 }, { scale: 1, rotation: 1.5, y: 0, opacity: 1, ease: "back.out(1.8)", duration: 0.04 }, 0.60)
        .fromTo(".desc-simulate", { scale: 0.95, y: 20, opacity: 0 }, { scale: 1, y: 0, opacity: 1, ease: "back.out(1.4)", duration: 0.04 }, 0.62);

      // Stage 5 (Execute) enters around 81% scroll
      tl.fromTo(".lead-execute", { scale: 0.85, y: 25, opacity: 0, rotation: -2 }, { scale: 1, y: 0, opacity: 1, rotation: 0, ease: "back.out(1.6)", duration: 0.04 }, 0.77)
        .fromTo(".capsule-execute", { scale: 0, rotation: -20, y: 40, opacity: 0 }, { scale: 1, rotation: -2, y: 0, opacity: 1, ease: "back.out(1.8)", duration: 0.04 }, 0.79)
        .fromTo(".desc-execute", { scale: 0.95, y: 20, opacity: 0 }, { scale: 1, y: 0, opacity: 1, ease: "back.out(1.4)", duration: 0.04 }, 0.81);

      // Stage 6 (Validate) enters around 95% scroll (ends at 0.96)
      tl.fromTo(".lead-validate", { scale: 0.85, y: 25, opacity: 0, rotation: 2 }, { scale: 1, y: 0, opacity: 1, rotation: 0, ease: "back.out(1.6)", duration: 0.04 }, 0.92)
        .fromTo(".capsule-validate", { scale: 0, rotation: 20, y: -40, opacity: 0 }, { scale: 1, rotation: 2.5, y: 0, opacity: 1, ease: "back.out(1.8)", duration: 0.04 }, 0.94)
        .fromTo(".desc-validate", { scale: 0.95, y: 20, opacity: 0 }, { scale: 1, y: 0, opacity: 1, ease: "back.out(1.4)", duration: 0.04 }, 0.96);
    });

    // 2. Mobile media query (<1024px): Standard Vertical Reveal
    mm.add("(max-width: 1023px)", () => {
      const scenes = gsap.utils.toArray(".mobile-scene-card") as Element[];
      scenes.forEach((scene) => {
        gsap.fromTo(scene,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: scene,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-auto lg:h-screen bg-background text-foreground select-none overflow-visible border-t border-foreground/10"
    >
      {/* Cinematic Background Noise */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.012] z-50 bg-[url('data:image/svg+xml;utf8,<svg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22noiseFilter%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/></svg>')]"
      />

      {/* Horizontal Pinned Track Wrapper */}
      <div 
        ref={stickyRef} 
        className="relative lg:sticky lg:top-0 w-full h-auto lg:h-screen overflow-hidden flex flex-col lg:flex-row items-stretch bg-background"
      >
        
        {/* Continuous Horizontal Track (6 scenes at 80vw each + spacers = 500vw total) */}
        <div 
          ref={trackRef} 
          className="relative flex flex-col lg:flex-row lg:flex-nowrap w-full lg:w-[500vw] h-auto lg:h-full items-stretch z-10"
        >
          {/* Left spacer to center Stage 1 on load */}
          <div className="w-[10vw] shrink-0 hidden lg:block" />



          {/* ========================================================
              GLOBAL FLOATING PARALLAX WIDGETS
              (Placed absolute in between slide bounds, floating horizontally)
             ======================================================== */}
          {/* Diagnose tree floats from Scene 1 to Scene 2 */}
          <div className="diagnose-nodes-svg absolute top-[35%] left-[115vw] opacity-25 pointer-events-none hidden lg:block z-0">
            <svg className="w-[120px] h-[60px]" viewBox="0 0 120 60">
              <path d="M 10 50 Q 40 10, 60 50 T 110 20" fill="none" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="0.8" />
              <circle cx="10" cy="50" r="2" fill="#10b981" />
              <circle cx="60" cy="50" r="2" fill="#06b6d4" />
              <circle cx="110" cy="20" r="2" fill="#10b981" />
            </svg>
          </div>

          {/* Model wireframe drifts from Scene 2 to Scene 3 */}
          <div className="model-canvas-container absolute bottom-[20%] left-[195vw] opacity-35 pointer-events-none select-none z-0 hidden lg:block">
            <SceneModelCanvas />
          </div>

          {/* Simulate waves drift from Scene 3 to Scene 4 */}
          <div className="oscilloscope-waves-container absolute left-[275vw] top-[25%] opacity-20 pointer-events-none z-0 hidden lg:block">
            <OscilloscopeWaves />
          </div>

          {/* Execute reticle drifts from Scene 4 to Scene 5 */}
          <div className="execute-reticle-container absolute top-[35%] left-[355vw] flex items-center gap-3 pointer-events-none opacity-30 hidden lg:block z-0">
            <div className="w-5 h-5 rounded-full border border-pink-500/40 flex items-center justify-center">
              <div className="w-1 h-1 bg-pink-400 rounded-full" />
            </div>
          </div>

          {/* ========================================
              STAGE 1 — DETECT
             ======================================== */}
          <div className="mobile-scene-card stage-detect w-full lg:w-[80vw] h-[85vh] lg:h-full shrink-0 relative flex items-center justify-center px-12 lg:px-24">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-6 text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground uppercase max-w-4xl z-10">
              <span className="lead-detect inline-block">First, I</span>
              
              <span className="capsule-detect inline-block px-5 py-2.5 rounded-2xl bg-[#00df89] text-black font-black rotate-[-2deg] shadow-lg text-3xl md:text-5xl lg:text-6xl tracking-tight leading-none uppercase select-none">
                DETECT
              </span>
              
              <span className="desc-detect text-foreground/60 font-light inline-block">anomalies in complex telemetry streams.</span>
            </div>
            
            <div className="absolute right-1/4 top-1/4 w-32 h-32 bg-cyan-500/5 blur-3xl pointer-events-none rounded-full" />
          </div>

          {/* ========================================
              STAGE 2 — DIAGNOSE
             ======================================== */}
          <div className="mobile-scene-card stage-diagnose w-full lg:w-[80vw] h-[85vh] lg:h-full shrink-0 relative flex items-center justify-center px-12 lg:px-24">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-6 text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground uppercase max-w-4xl z-10">
              <span className="lead-diagnose inline-block">Next, I</span>
              
              <span className="capsule-diagnose inline-block px-5 py-2.5 rounded-2xl bg-[#ff5a36] text-black font-black rotate-[3deg] shadow-lg text-3xl md:text-5xl lg:text-6xl tracking-tight leading-none uppercase select-none">
                DIAGNOSE
              </span>
              
              <span className="desc-diagnose text-foreground/60 font-light inline-block">cascading variables to isolate the root cause.</span>
            </div>
          </div>

          {/* ========================================
              STAGE 3 — MODEL
             ======================================== */}
          <div className="mobile-scene-card stage-model w-full lg:w-[80vw] h-[85vh] lg:h-full shrink-0 relative flex items-center justify-center px-12 lg:px-24">
            {/* Inline model for mobile stacked viewport only */}
            <div className="absolute right-1/4 bottom-1/4 opacity-30 pointer-events-none select-none z-0 lg:hidden">
              <SceneModelCanvas />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-6 text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground uppercase max-w-4xl z-10">
              <span className="lead-model inline-block">Then, I</span>
              
              <span className="capsule-model inline-block px-5 py-2.5 rounded-2xl bg-[#8b5cf6] text-black font-black rotate-[-3deg] shadow-lg text-3xl md:text-5xl lg:text-6xl tracking-tight leading-none uppercase select-none">
                MODEL
              </span>
              
              <span className="desc-model text-foreground/60 font-light inline-block">a predictive physical digital twin.</span>
            </div>
          </div>

          {/* ========================================
              STAGE 4 — SIMULATE
             ======================================== */}
          <div className="mobile-scene-card stage-simulate w-full lg:w-[80vw] h-[85vh] lg:h-full shrink-0 relative flex items-center justify-center px-12 lg:px-24">
            {/* Inline waves for mobile stacked viewport only */}
            <div className="absolute left-1/3 top-1/4 opacity-20 pointer-events-none z-0 lg:hidden">
              <OscilloscopeWaves />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-6 text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground uppercase max-w-4xl z-10">
              <span className="lead-simulate inline-block">I then</span>
              
              <span className="capsule-simulate inline-block px-5 py-2.5 rounded-2xl bg-[#06b6d4] text-black font-black rotate-[1.5deg] shadow-lg text-3xl md:text-5xl lg:text-6xl tracking-tight leading-none uppercase select-none">
                SIMULATE
              </span>
              
              <span className="desc-simulate text-foreground/60 font-light inline-block">10,000 parallel stochastics to test safety margins.</span>
            </div>
          </div>

          {/* ========================================
              STAGE 5 — EXECUTE
             ======================================== */}
          <div className="mobile-scene-card stage-execute w-full lg:w-[80vw] h-[85vh] lg:h-full shrink-0 relative flex items-center justify-center px-12 lg:px-24">
            {/* Inline reticle for mobile stacked viewport only */}
            <div className="absolute right-1/3 top-1/3 flex items-center gap-3 pointer-events-none opacity-30 lg:hidden">
              <div className="w-5 h-5 rounded-full border border-pink-500/40 flex items-center justify-center">
                <div className="w-1 h-1 bg-pink-400 rounded-full animate-ping" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-6 text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground uppercase max-w-4xl z-10">
              <span className="lead-execute inline-block">Now, I</span>
              
              <span className="capsule-execute inline-block px-5 py-2.5 rounded-2xl bg-[#ec4899] text-black font-black rotate-[-2deg] shadow-lg text-3xl md:text-5xl lg:text-6xl tracking-tight leading-none uppercase select-none">
                EXECUTE
              </span>
              
              <span className="desc-execute text-foreground/60 font-light inline-block">precise tuning directly to process controllers.</span>
            </div>
          </div>

          {/* ========================================
              STAGE 6 — VALIDATE
             ======================================== */}
          <div className="mobile-scene-card stage-validate w-full lg:w-[80vw] h-[85vh] lg:h-full shrink-0 relative flex items-center justify-center px-12 lg:px-24">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-6 text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground uppercase max-w-4xl z-10">
              <span className="lead-validate inline-block">Finally, I</span>
              
              <span className="capsule-validate inline-block px-5 py-2.5 rounded-2xl bg-[#a3e635] text-black font-black rotate-[2.5deg] shadow-lg text-3xl md:text-5xl lg:text-6xl tracking-tight leading-none uppercase select-none">
                VALIDATE
              </span>
              
              <span className="desc-validate text-foreground/60 font-light inline-block">and confirm efficiency gains of</span>
              <span className="text-accent-primary font-bold tracking-tight">+37.42%.</span>
            </div>

            <div className="absolute w-[400px] h-[400px] rounded-full bg-emerald-500/[0.015] blur-[130px] pointer-events-none animate-pulse" />
          </div>

          {/* Right spacer to center Stage 6 at the end of translation */}
          <div className="w-[10vw] shrink-0 hidden lg:block" />

        </div>
      </div>
    </section>
  );
}
