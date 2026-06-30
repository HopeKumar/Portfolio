"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import InteractiveWorkstation from "@/components/InteractiveWorkstation";

const STATS = [
  { value: "20+", label: "Projects Delivered" },
  { value: "10+", label: "Automation Systems" },
  { value: "5★", label: "Client Rating" },
  { value: "24/7", label: "Support & Maintenance" },
];

interface HeroProps {
  showImmediately?: boolean;
}

export default function Hero({ showImmediately = false }: HeroProps) {
  // Setup references for magnetic buttons
  const cta1Ref = useRef<HTMLAnchorElement>(null);
  const cta2Ref = useRef<HTMLAnchorElement>(null);

  const cta1X = useMotionValue(0);
  const cta1Y = useMotionValue(0);
  const cta2X = useMotionValue(0);
  const cta2Y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15, mass: 0.6 };
  const smoothCta1X = useSpring(cta1X, springConfig);
  const smoothCta1Y = useSpring(cta1Y, springConfig);
  const smoothCta2X = useSpring(cta2X, springConfig);
  const smoothCta2Y = useSpring(cta2Y, springConfig);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLAnchorElement>,
    ref: React.RefObject<HTMLAnchorElement | null>,
    mvX: any,
    mvY: any
  ) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Pull strength factor
    mvX.set(distanceX * 0.35);
    mvY.set(distanceY * 0.35);
  };

  const handleMouseLeave = (mvX: any, mvY: any) => {
    mvX.set(0);
    mvY.set(0);
  };

  // Stagger Container Variants for Apple-quality reveal timeline
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.7,
      },
    },
  };

  // Line-by-line reveal animation variants
  const lineVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any, // Shutter curve
      },
    },
  };

  // Delayed fade-in variants for paragraph and CTA
  const textFadeVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as any,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-16 overflow-hidden bg-[#050607]">
      {/* ================= PREMIUM BACKGROUND ENVIRONMENT ================= */}
      {/* 1. Large ambient radial glow (Quiet Confidence) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="absolute top-[-10%] left-[10%] w-[90%] h-[80%] bg-[radial-gradient(circle_at_center,_rgba(33,230,216,0.035)_0%,_transparent_60%)] blur-[120px] pointer-events-none z-0" 
      />
      
      {/* 2. Volumetric background aurora/gradients (Slow moving) */}
      <motion.div 
        animate={{
          opacity: [0.12, 0.18, 0.12],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(15,183,196,0.08)_0%,_transparent_65%)] blur-[100px] pointer-events-none z-0 mix-blend-screen"
      />

      {/* 3. Subtle background perspective lines */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(1000px)_rotateX(60deg)_translateY(-120px)] pointer-events-none z-0" 
      />

      {/* Main layout container */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Side (4 cols) */}
        <motion.div 
          variants={containerVariants}
          initial={showImmediately ? "visible" : "hidden"}
          animate="visible"
          className="lg:col-span-4 flex flex-col items-start text-left"
        >
          {/* Small badge */}
          <motion.div
            variants={lineVariants}
            className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full border border-cyan-accent/20 bg-cyan-accent/[0.03] mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(0,242,254,0.04)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
              SOFTWARE. AI. AUTOMATION.
            </span>
          </motion.div>

          {/* Headline - Reveal line by line */}
          <h1 className="text-[54px] sm:text-[72px] lg:text-[88px] font-black tracking-tight text-[#FFFFFF] leading-[1.02] mb-8 font-sans flex flex-col">
            <motion.span variants={lineVariants} className="block">Software that</motion.span>
            <motion.span variants={lineVariants} className="block bg-gradient-to-r from-cyan-accent via-[#0FC6D2] to-[#8EFFF7] bg-clip-text text-transparent py-1">
              works while
            </motion.span>
            <motion.span variants={lineVariants} className="block">
              you work<span className="text-cyan-accent">.</span>
            </motion.span>
          </h1>

          {/* Supporting Paragraph - Fades after headline */}
          <motion.p
            variants={textFadeVariants}
            className="text-[#C0CCD6] text-lg lg:text-xl leading-relaxed max-w-[480px] mb-10 font-medium"
          >
            We build custom websites, AI assistants and automation systems that save time, reduce manual work and help your business grow.
          </motion.p>

          {/* CTAs - Appear last */}
          <motion.div
            variants={textFadeVariants}
            className="flex flex-row items-center gap-6 w-full sm:w-auto mb-16"
          >
            {/* Primary CTA */}
            <motion.div 
              style={{ x: smoothCta1X, y: smoothCta1Y }}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <Link
                ref={cta1Ref}
                onMouseMove={(e) => handleMouseMove(e, cta1Ref, cta1X, cta1Y)}
                onMouseLeave={() => handleMouseLeave(cta1X, cta1Y)}
                href="/contact"
                className="btn-tactile group relative inline-flex items-center justify-center px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-black bg-gradient-to-r from-cyan-accent to-[#00DFC8] rounded-full"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book a Free Consultation
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
            
            {/* Secondary CTA */}
            <motion.div 
              style={{ x: smoothCta2X, y: smoothCta2Y }}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <Link
                ref={cta2Ref}
                onMouseMove={(e) => handleMouseMove(e, cta2Ref, cta2X, cta2Y)}
                onMouseLeave={() => handleMouseLeave(cta2X, cta2Y)}
                href="/work"
                className="group inline-flex items-center justify-center text-xs font-bold uppercase tracking-widest text-white hover:text-cyan-accent transition-colors duration-300 gap-2 border-b border-transparent hover:border-cyan-accent/20 pb-0.5"
              >
                View Our Work
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Statistics - Fades upward on load */}
          <motion.div
            variants={textFadeVariants}
            className="grid grid-cols-4 gap-4 md:gap-6 pt-8 border-t border-white/5 w-full max-w-[480px]"
          >
            {STATS.map((stat, i) => (
              <div key={i} className="flex flex-col gap-1.5 border-r border-white/5 last:border-0 pr-2">
                <span className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-none">{stat.value}</span>
                <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </motion.div>

        {/* Right Side (8 cols) - Interactive 2.5D Workstation */}
        <motion.div 
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8 w-full flex items-center justify-center relative"
        >
          <InteractiveWorkstation />
        </motion.div>

      </div>
    </section>
  );
}
