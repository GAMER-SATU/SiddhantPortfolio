"use client";

export default function Loading() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden bg-background text-foreground select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-20 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center gap-6">
        {/* Status Stamp */}
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-accent-primary/20 bg-accent-primary/[0.02] rounded-full">
          <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-accent-primary">
            Initializing Telemetry Channels
          </span>
        </div>

        {/* Minimal Premium Spinner */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          {/* Animated concentric rings */}
          <div className="absolute inset-0 rounded-full border border-foreground/5 border-t-accent-primary animate-spin" style={{ animationDuration: "1.2s" }} />
          <div className="absolute inset-2 rounded-full border border-foreground/5 border-b-accent-primary animate-spin" style={{ animationDuration: "2s", animationDirection: "reverse" }} />
          <div className="w-2 h-2 rounded-full bg-accent-primary animate-ping" />
        </div>

        {/* Micro-text */}
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-foreground/40 animate-pulse">
          Synchronizing State
        </span>
      </div>
    </div>
  );
}
