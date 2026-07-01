"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, Sparkles, Cpu, Code, Database } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Custom Software",
    description: "Premium, high-performance web applications built on serverless architectures, designed to solve complex data challenges and run flawlessly at scale.",
  },
  {
    icon: Sparkles,
    title: "AI Systems",
    description: "Custom-trained LLM models and retrieval-augmented pipelines tailored to automate customer interactions, qualify leads, and analyze operations.",
  },
  {
    icon: Cpu,
    title: "Business Automation",
    description: "Deep API integrations and event-driven workflows that sync your CRM, billing, and productivity suites to eliminate manual operational friction.",
  },
];

// Word-by-word scroll reveal helper
function ScrollWord({ children, progress, range }: { children: string; progress: import("framer-motion").MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-3.5 inline-block text-[#F8FAFC] font-black tracking-tight">
      {children}
    </motion.span>
  );
}

function ScrollRevealParagraph({ text, className = "" }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start center"],
  });

  const words = text.split(" ");
  return (
    <p ref={containerRef} className={`flex flex-wrap leading-[1.08] ${className}`}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = (index + 1) / words.length;
        return (
          <ScrollWord key={index} progress={scrollYProgress} range={[start, end]}>
            {word}
          </ScrollWord>
        );
      })}
    </p>
  );
}

export default function WhatWeDo() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-36 bg-[#0B1014] relative overflow-hidden" id="services">
      {/* Volumetric background lights */}
      <div className="absolute top-[30%] right-[-10%] w-[60%] h-[60%] bg-[#0fb7c4]/[0.02] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-15%] w-[50%] h-[50%] bg-[#21e6d8]/[0.015] blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* ================= MISSION SECTION: TEXT REVEALS ================= */}
        <div className="mb-28 max-w-4xl">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-6 block">
            Our Mission
          </span>
          <ScrollRevealParagraph 
            text="Custom software solutions for the audacious and discerning."
            className="text-[52px] sm:text-[64px] md:text-[76px]"
          />
        </div>

        <div className="mb-32 max-w-4xl">
          <ScrollRevealParagraph 
            text="We are more than just developers; we are architects, innovators, and product engineers. We specialize in transforming complex business challenges into extraordinary digital tools and automated systems that scale your operations."
            className="text-[20px] sm:text-[24px] md:text-[28px] text-[#B9C6D2] font-semibold leading-relaxed"
          />
        </div>

        {/* ================= ARCHITECTURE BLUEPRINT GRAPH ================= */}
        <div className="mb-32 w-full rounded-3xl border border-white/8 bg-[#141B21]/60 backdrop-blur-md p-8 md:p-12 relative overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 relative z-10">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#22E7D8]">Architecture Blueprint</span>
              <h3 className="text-2xl font-black text-[#F8FAFC] tracking-tight">Engineered System Workflows</h3>
            </div>
            <span className="text-[10px] text-gray-400 font-mono bg-white/5 border border-white/8 px-4 py-1.5 rounded-full uppercase tracking-wider">
              Autonomous Pipeline v1.0
            </span>
          </div>

          {/* SVG Connection Blueprint Flow */}
          <div className="w-full relative z-10 py-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {/* SVG connection lines for desktop view */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] hidden md:block z-0 overflow-visible pointer-events-none">
                <svg className="w-full h-4 overflow-visible" fill="none">
                  {/* Base connection path */}
                  <path d="M 50,2 L 950,2" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" />
                  
                  {/* Glowing moving dot */}
                  <motion.circle
                    r="4"
                    fill="#22E7D8"
                    className="shadow-[0_0_12px_#22E7D8]"
                    animate={{
                      cx: ["50", "950"],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </svg>
              </div>

              {[
                { title: "User Interaction", desc: "API Gateway captures requests", icon: Globe },
                { title: "AI Router", desc: "Analyzes semantic context", icon: Sparkles },
                { title: "Core Processor", desc: "Executes custom workflows", icon: Code },
                { title: "Database Layer", desc: "Stores secure transactions", icon: Database },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left gap-4 bg-[#141B21]/90 border border-white/8 p-5 rounded-2xl relative z-10 hover:border-[#22E7D8]/30 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent relative">
                    <step.icon className="w-5 h-5" />
                    {/* Pulsing glow node at the top right of each icon box */}
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-accent shadow-[0_0_8px_#22E7D8] animate-ping" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-extrabold text-[#F8FAFC] tracking-tight">{step.title}</span>
                    <span className="text-[11px] text-[#B9C6D2] leading-normal">{step.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= CORE SERVICES GRID ================= */}
        <div className="border-t border-white/8 pt-24">
          <div className="flex flex-col items-start gap-4 mb-20 max-w-xl">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
              Capabilities
            </span>
            <h2 className="text-[42px] md:text-[54px] font-black tracking-tight text-[#F8FAFC] leading-[1.05]">
              We build infrastructure for modern growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              const isHovered = hoveredCard === index;
              
              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group relative rounded-[28px] border border-white/8 bg-[#141B21] p-8 flex flex-col gap-8 transition-all duration-500 overflow-hidden cursor-pointer shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
                >
                  {/* Hover Lift & Custom Glow Backdrop */}
                  <motion.div
                    animate={{
                      y: isHovered ? -5 : 0,
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute inset-0 z-0 pointer-events-none"
                  >
                    <div className="absolute inset-0 bg-[#141B21] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[28px]" />
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-gradient opacity-0 group-hover:opacity-100 transition-all duration-500 blur-3xl pointer-events-none" />
                  </motion.div>

                  {/* Border Highlight Overlay */}
                  <div className={`absolute inset-0 rounded-[28px] border transition-colors duration-500 pointer-events-none z-10 ${
                    isHovered ? "border-cyan-accent/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" : "border-transparent"
                  }`} />

                  {/* Service Icon with Micro Rotation */}
                  <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/8 text-white group-hover:text-cyan-accent group-hover:border-cyan-accent/20 transition-all duration-500 shrink-0">
                    <motion.div
                      animate={{
                        rotate: isHovered ? 15 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                  </div>

                  {/* Content details */}
                  <div className="relative z-10 flex flex-col gap-4">
                    <h3 className="text-[22px] md:text-[26px] font-black text-[#F8FAFC] group-hover:text-cyan-accent transition-colors leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-[15px] md:text-[16px] text-[#B9C6D2] leading-relaxed font-semibold">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
