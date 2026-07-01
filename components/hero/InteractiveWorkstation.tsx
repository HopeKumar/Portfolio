"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useMouseTilt } from "@/hooks/useMouseTilt";

export default function InteractiveWorkstation() {
  const {
    ref,
    rotateX,
    rotateY,
    glowX,
    glowY,
    glowOpacity,
    handleMouseMove,
    handleMouseLeave,
  } = useMouseTilt(1.2); // 1.2 degrees premium tilt limit

  return (
    <div className="relative w-full aspect-[3/2] max-w-4xl mx-auto flex items-center justify-center select-none overflow-visible">
      
      {/* ================= FLOOR GRID ================= */}
      <div className="absolute bottom-0 w-[110%] h-[240px] pointer-events-none overflow-hidden [perspective:1000px] z-0">
        <div className="absolute inset-0 origin-bottom [transform:rotateX(30deg)_translateZ(0)]">
          {/* Faint perspective floor grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px]" />
          
          {/* Subtle Floor Glow: Static very soft cyan */}
          <div className="absolute inset-0 bg-radial-gradient from-cyan-accent/8 to-transparent blur-[40px] opacity-[0.05]" />
        </div>
      </div>

      {/* ================= MAIN FLOATING & TILT COMPOSITION LAYER ================= */}
      {/* Note: Continuous floating (rocking) removed to prioritize performance and keep the page calm */}
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full z-20 flex items-center justify-center pointer-events-auto cursor-pointer"
      >
        {/* Contact shadow underneath (Static) */}
        <div className="absolute bottom-[-15px] w-[88%] h-[25px] bg-black/85 rounded-full blur-[14px] z-10 pointer-events-none opacity-[0.6]" />

        {/* Ambient Glow: Static cyan emissive light spots behind elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_75%,_#00f2fe_0%,_transparent_40%),radial-gradient(circle_at_82%_85%,_#00f2fe_0%,_transparent_30%),radial-gradient(circle_at_50%_40%,_rgba(0,242,254,0.3)_0%,_transparent_55%)] blur-[40px] pointer-events-none mix-blend-screen z-0 opacity-[0.05]" />

        {/* ================= HIGH-RESOLUTION HERO WORKSTATION IMAGE ================= */}
        <div className="relative w-full h-full overflow-visible rounded-[24px] [transform:translateZ(10px)]">
          <Image
            src="/images/hero-workstation.png"
            alt="BusinessOS Engine Workspace"
            fill
            priority
            quality={100}
            sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 800px"
            className="object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)]"
          />

          {/* Follow-mouse Glow Overlay (Linear/Raycast style) */}
          <motion.div
            style={{
              left: glowX,
              top: glowY,
              opacity: glowOpacity,
              background: "radial-gradient(circle, rgba(33,230,216,0.14) 0%, transparent 60%)",
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none z-30 mix-blend-screen"
          />
        </div>
      </motion.div>
    </div>
  );
}
