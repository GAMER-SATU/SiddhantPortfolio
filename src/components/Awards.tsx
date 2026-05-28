"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { MoveUpRight as ArrowIcon } from "lucide-react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { KineticText } from "@/components/ui/kinetic-text";

const MotionImage = motion(Image);

interface VisualItem {
  key: number;
  url: string;
  label: string;
  context: string;
  year: string;
}

const visualData: VisualItem[] = [
  { key: 1, url: "/images/medspace%20ai.jpg", label: "MedSpace AI", context: "AI Hackathon", year: "2026" },
  { key: 2, url: "/images/hackathon-animal-health.jpg", label: "Shrubs", context: "AI Animal Health", year: "2026" },
  { key: 3, url: "/images/hackathon-agrimatch.jpg", label: "AgriMatch", context: "AI Agriculture", year: "2026" },
  { key: 4, url: "/images/hilton%20deloitte.jpg", label: "Hilton & Qualtrics", context: "1st Place", year: "2025" },
  { key: 5, url: "/images/hackathon-made4u.jpg", label: "PRE ICORP", context: "1st Place", year: "2025" },
];

export default function Awards() {
  const container = useRef<HTMLDivElement>(null);
  const [focusedItem, setFocusedItem] = useState<VisualItem | null>(null);
  const [isLargeScreen, setIsLargeScreen] = useState(true);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 300, damping: 40 });
  const smoothY = useSpring(cursorY, { stiffness: 300, damping: 40 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".award-row", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const updateScreen = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };
    updateScreen();
    window.addEventListener("resize", updateScreen);
    return () => window.removeEventListener("resize", updateScreen);
  }, []);

  const onMouseTrack = (e: React.MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  const onHoverActivate = (item: VisualItem) => {
    setFocusedItem(item);
  };

  const onHoverDeactivate = () => {
    setFocusedItem(null);
  };

  return (
    <section id="awards" ref={container} className="py-32 relative z-10 border-t border-foreground/10 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-20">
          <KineticText 
            text="Hackathons & Awards" 
            as="h2" 
            className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground uppercase max-w-2xl animate-pulse-slow" 
          />
          <div className="text-sm font-mono text-accent-primary uppercase tracking-widest mt-4">
            Academic & Extra-Curricular
          </div>
        </div>

        <div
          className="relative z-20 mx-auto w-full min-h-fit bg-transparent rounded-md border-t border-foreground/10 overflow-visible"
          onPointerMove={onMouseTrack}
          onPointerLeave={onHoverDeactivate}
        >
          {visualData.map((item) => (
            <div
              key={item.key}
              className="award-row p-6 cursor-pointer relative sm:flex items-center justify-between border-b border-foreground/10 group"
              onPointerEnter={() => onHoverActivate(item)}
              onClick={() => {
                window.open(
                  `https://www.google.com/search?q=${encodeURIComponent(item.label + " " + item.context)}`,
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
            >
              {!isLargeScreen && (
                <Image
                  src={item.url}
                  width={128}
                  height={80}
                  sizes="(max-width: 640px) 100vw, 128px"
                  className="sm:w-32 sm:h-20 w-full h-52 object-cover rounded-md mb-4 border border-foreground/10"
                  alt={item.label}
                />
              )}
              
              <div className="flex-1 flex flex-col md:flex-row md:items-center gap-2 md:gap-16 relative z-20">
                <div className={`font-mono text-xl transition-colors duration-300 ${focusedItem?.key === item.key ? "text-accent-primary" : "text-foreground/40"}`}>
                  [ {item.year} ]
                </div>
                <h3
                  className={`uppercase md:text-5xl sm:text-3xl text-2xl font-black tracking-tighter sm:py-6 py-2 leading-[100%] relative transition-colors duration-300 ${
                    focusedItem?.key === item.key
                      ? "text-accent-primary"
                      : "text-foreground/70"
                  }`}
                >
                  {item.label}
                </h3>
              </div>

              <div className="flex items-center gap-6 relative z-20 mt-4 sm:mt-0">
                <span className={`font-mono text-sm uppercase tracking-widest transition-colors duration-300 ${focusedItem?.key === item.key ? "text-accent-primary" : "text-foreground/40"}`}>
                  {item.context}
                </span>
                <button
                  aria-label={`View ${item.label}`}
                  className={`sm:block hidden p-4 rounded-full transition-all duration-300 ease-out border ${
                    focusedItem?.key === item.key
                      ? "bg-accent-primary text-background border-accent-primary"
                      : "text-foreground/60 border-foreground/10"
                  }`}
                >
                  <ArrowIcon className="w-8 h-8" />
                </button>
              </div>
              
              <div
                className={`h-[2px] bg-accent-primary absolute bottom-0 left-0 transition-all duration-300 ease-linear ${
                  focusedItem?.key === item.key ? "w-full" : "w-0"
                }`}
              />
            </div>
          ))}

          {typeof document !== "undefined" && createPortal(
            <AnimatePresence>
              {isLargeScreen && focusedItem && (
                <MotionImage
                  src={focusedItem.url}
                  alt={focusedItem.label}
                  width={400}
                  height={300}
                  className="fixed z-[9999] object-cover w-[400px] h-[300px] rounded-lg pointer-events-none shadow-2xl bg-background border-2 border-foreground/20"
                  style={{
                    left: smoothX,
                    top: smoothY,
                    x: "-50%",
                    y: "-50%",
                  }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </AnimatePresence>,
            document.body
          )}
        </div>
      </div>
    </section>
  );
}
