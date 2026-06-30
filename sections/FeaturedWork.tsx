"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PROJECTS = [
  {
    id: "bose",
    title: "Bose Systems Automation",
    category: "Custom Platform & Automation",
    image: "/images/frame-1171276202.jpg",
    stack: ["React", "Next.js", "Node.js", "Serverless API"],
    impact: "160 hours/mo saved",
    impactDesc: "Automated onboarding pipeline for HNW clients",
    metrics: "99.8% System Uptime",
  },
  {
    id: "sennheiser",
    title: "Sennheiser Intake Portal",
    category: "AI Integration & CRM",
    image: "/images/frame-1171276199.jpg",
    stack: ["TypeScript", "Next.js", "Gemini AI", "Tailwind CSS"],
    impact: "+300% Booking Rate",
    impactDesc: "Custom-trained AI virtual booking scheduler",
    metrics: "Self-healing pipeline",
  },
  {
    id: "sonos",
    title: "Sonos Experience Hub",
    category: "High-Performance Ecommerce",
    image: "/images/frame-1171276201.jpg",
    stack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    impact: "+45% Conversion Lift",
    impactDesc: "Premium interactive sound customizer logic",
    metrics: "0.2s Faster LCP",
  },
];

export default function FeaturedWork() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-36 bg-[#050607] relative overflow-hidden" id="work">
      {/* Background ambient lighting */}
      <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-[#0fb7c4]/[0.015] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-[#21e6d8]/[0.015] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-24 max-w-2xl">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent">
            Featured Projects
          </span>
          <h2 className="text-[52px] md:text-[64px] font-black tracking-tight text-[#F8FAFC] leading-[1.05]">
            Clean code, exceptional outcomes.
          </h2>
        </div>

        {/* Large Widescreen Cards Stack */}
        <div className="flex flex-col gap-14">
          {PROJECTS.map((project) => {
            const isHovered = hoveredId === project.id;
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative rounded-[32px] border border-white/8 bg-[#141B21] overflow-hidden cursor-pointer flex flex-col lg:grid lg:grid-cols-12 gap-8 p-6 md:p-8 min-h-[460px] hover:border-cyan-accent/25 transition-colors duration-500 shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
              >
                {/* 1. Project Image (7 Columns on Large screen) */}
                <div className="lg:col-span-7 relative w-full aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden bg-black/40">
                  <div className="w-full h-full relative transform group-hover:scale-105 transition-transform duration-700 ease-out">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority
                      sizes="(max-w-768px) 100vw, 800px"
                      className="object-cover opacity-80 group-hover:opacity-95 transition-opacity duration-500"
                    />
                  </div>
                  
                  {/* Subtle corner highlight reflection */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.015] to-transparent pointer-events-none" />
                </div>

                {/* 2. Project Details (5 Columns on Large screen) */}
                <div className="lg:col-span-5 flex flex-col justify-between py-3 relative z-10">
                  <div className="flex flex-col gap-6">
                    {/* Header: Category & Metrics */}
                    <div className="flex items-center justify-between border-b border-white/8 pb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#22E7D8] px-3.5 py-1.5 rounded-full border border-cyan-accent/15 bg-cyan-accent/[0.03]">
                        {project.category}
                      </span>
                      <span className="text-[10px] text-[#7D8B96] font-mono font-bold uppercase tracking-wider">
                        {project.metrics}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[28px] md:text-[32px] font-black text-[#F8FAFC] group-hover:text-[#22E7D8] transition-colors duration-300 leading-tight">
                      {project.title}
                    </h3>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="text-[11px] font-bold text-[#D7E1E8] bg-white/5 px-3 py-1 rounded-full border border-white/8">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Business Impact Statistics Section */}
                  <div className="mt-8 pt-6 border-t border-white/8 flex items-end justify-between">
                    <div className="flex flex-col gap-2 max-w-[70%]">
                      <span className="text-[10px] text-[#7D8B96] font-extrabold uppercase tracking-wider">Business Impact</span>
                      <span className="text-2xl font-black text-[#F8FAFC] tracking-tight leading-none">
                        {project.impact}
                      </span>
                      <span className="text-[14px] text-[#B9C6D2] font-semibold leading-relaxed truncate">
                        {project.impactDesc}
                      </span>
                    </div>

                    {/* Premium Animated CTA Arrow */}
                    <Link
                      href="#contact"
                      className="w-12 h-12 rounded-full bg-white/5 hover:bg-cyan-accent hover:text-black flex items-center justify-center border border-white/8 hover:border-transparent transition-all duration-300 transform active:scale-95 group/link"
                    >
                      <motion.div
                        animate={{
                          x: isHovered ? 2 : 0,
                          y: isHovered ? -2 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </motion.div>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
