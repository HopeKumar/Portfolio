"use client";

import React, { useState, useEffect } from "react";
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

  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // Generate particles after hydration to prevent SSR hydration errors
    const generated = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      size: Math.random() * 1.5 + 0.8,
      duration: Math.random() * 6 + 10,
      delay: Math.random() * -10,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="relative w-full aspect-[3/2] max-w-4xl mx-auto flex items-center justify-center select-none overflow-visible">
      
      {/* ================= BACKGROUND PARTICLES ================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-cyan-accent/20"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [-8, -30, -8],
              x: [-4, 4, -4],
              opacity: [0.03, 0.15, 0.03],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ================= FLOOR GRID & OCCASIONAL PULSING GLOW ================= */}
      <div className="absolute bottom-0 w-[110%] h-[240px] pointer-events-none overflow-hidden [perspective:1000px] z-0">
        <div className="absolute inset-0 origin-bottom [transform:rotateX(30deg)_translateZ(0)]">
          {/* Faint perspective floor grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px]" />
          
          {/* Subtle Floor Glow: Occasional very soft cyan pulse */}
          <motion.div
            animate={{
              opacity: [0.02, 0.08, 0.02],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-radial-gradient from-cyan-accent/20 to-transparent blur-[40px]"
          />
        </div>
      </div>

      {/* ================= MAIN FLOATING & TILT COMPOSITION LAYER ================= */}
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          y: [-8, 8, -8],
          rotate: [-1, 1, -1],
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        transition={{
          y: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 18, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative w-full h-full z-20 flex items-center justify-center pointer-events-auto cursor-pointer"
      >
        {/* Shadow Breathing: Contact shadow underneath that pulses slightly out of phase */}
        <motion.div
          animate={{
            scale: [0.98, 1.02, 0.98],
            opacity: [0.55, 0.65, 0.55],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-[-15px] w-[88%] h-[25px] bg-black/85 rounded-full blur-[14px] z-10 pointer-events-none"
        />

        {/* Ambient Glow Pulse: Cyan emissive light spots behind elements */}
        <motion.div
          animate={{
            opacity: [0.04, 0.06, 0.04], // Subtle 2% pulse range
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_25%_75%,_#00f2fe_0%,_transparent_40%),radial-gradient(circle_at_82%_85%,_#00f2fe_0%,_transparent_30%),radial-gradient(circle_at_50%_40%,_rgba(0,242,254,0.3)_0%,_transparent_55%)] blur-[40px] pointer-events-none mix-blend-screen z-0"
        />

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

          {/* Ambient Light Sweep Overlay: Soft sweep across monitor edges/plaque */}
          <motion.div
            animate={{
              x: ["-150%", "200%"],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-accent/[0.022] to-transparent skew-x-12 pointer-events-none z-30 mix-blend-overlay"
          />
        </div>
      </motion.div>
    </div>
  );
}
