"use client";

import Link from "next/link";
import { MoveLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden bg-background text-foreground select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-md w-full text-center flex flex-col items-center justify-center gap-6">
        {/* Error Code Stamp */}
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-rose-500/20 bg-rose-500/[0.02] rounded-full">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-rose-500">
            System State: 404 - Node Not Found
          </span>
        </div>

        {/* 404 Typography */}
        <h1 className="font-serif text-[10rem] md:text-[12rem] uppercase tracking-tighter leading-none text-foreground opacity-90">
          404
        </h1>

        <div className="flex flex-col gap-2 -mt-4">
          <h2 className="text-xl md:text-2xl font-medium tracking-tight text-foreground">
            Digital Path Broken
          </h2>
          <p className="text-sm font-light text-foreground/50 leading-relaxed font-mono max-w-sm">
            The telemetry parameters you requested do not map to any active process nodes.
          </p>
        </div>

        {/* Action Button */}
        <Link 
          href="/" 
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-accent-primary text-black font-bold text-xs uppercase tracking-wider rounded-full hover:bg-foreground hover:text-background transition-all duration-300 shadow-lg shadow-accent-primary/20 hover:shadow-xl hover:shadow-foreground/10"
        >
          <MoveLeft className="w-4 h-4" />
          Telemetry Reset
        </Link>
      </div>

      {/* Bottom telemetry detail */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-[8px] font-mono text-foreground/20 uppercase tracking-[0.2em]">
        PROCESS MONITOR • SYSTEM RECOVERY STATUS: OK
      </div>
    </div>
  );
}
