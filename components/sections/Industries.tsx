"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Building2, Scale, GraduationCap, Briefcase, Zap } from "lucide-react";
import { useMouseTilt } from "@/hooks/useMouseTilt";

const INDUSTRIES = [
  { icon: Heart, label: "Healthcare", desc: "HIPAA portals & booking automation." },
  { icon: Building2, label: "Real Estate", desc: "Investor CRM & automated listings." },
  { icon: Scale, label: "Law", desc: "Intake forms & automated document filing." },
  { icon: GraduationCap, label: "Education", desc: "Student onboarding & custom LMS." },
  { icon: Briefcase, label: "Professional Services", desc: "Client workspaces & billing automations." },
  { icon: Zap, label: "Startups", desc: "Rapid prototype builds & marketing assets." },
];

function IndustryCard({ ind, idx }: { ind: typeof INDUSTRIES[0]; idx: number }) {
  const {
    ref,
    rotateX,
    rotateY,
    glowX,
    glowY,
    glowOpacity,
    handleMouseMove,
    handleMouseLeave,
  } = useMouseTilt(2); // 2 degrees tilt maximum

  const Icon = ind.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: idx * 0.08 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative p-6 rounded-2xl border border-white/8 bg-white/[0.04] backdrop-blur-md flex flex-col justify-between min-h-[190px] hover:border-cyan-accent/25 transition-colors duration-300 overflow-hidden cursor-pointer"
    >
      {/* 3D follow-mouse glow overlay */}
      <motion.div
        style={{
          left: glowX,
          top: glowY,
          opacity: glowOpacity,
          background: "radial-gradient(circle, rgba(34,231,216,0.12) 0%, transparent 60%)",
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full pointer-events-none z-30 mix-blend-screen"
      />

      {/* Floating illustration blueprint lines in background */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none z-0" />

      {/* Content wrapper with translateZ to separate from card face */}
      <div className="relative z-10 flex flex-col justify-between h-full [transform:translateZ(5px)]">
        <div className="w-10 h-10 rounded-xl bg-[#141B21] flex items-center justify-center border border-white/8 text-gray-400 group-hover:text-cyan-accent group-hover:border-[#22E7D8]/20 transition-all duration-300">
          <Icon className="w-4 h-4" />
        </div>
        
        <div className="flex flex-col gap-1.5 mt-8">
          <span className="text-xs font-bold text-white group-hover:text-cyan-accent transition-colors">
            {ind.label}
          </span>
          <span className="text-[10px] text-[#B9C6D2] leading-normal font-semibold">
            {ind.desc}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Industries() {
  return (
    <section className="py-36 bg-[#050607] border-y border-white/8 relative" id="industries">
      <div className="absolute inset-0 bg-radial from-cyan-accent/[0.01] via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-20 max-w-xl">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
            Target Focus
          </span>
          <h2 className="text-[52px] md:text-[64px] font-black tracking-tight text-[#F8FAFC] leading-none">
            Built for diverse sectors.
          </h2>
          <p className="text-lg md:text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            Tailored digital blueprints designed to solve operational friction in your specific field.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {INDUSTRIES.map((ind, idx) => (
            <IndustryCard key={idx} ind={ind} idx={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}
