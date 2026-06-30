"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { 
  Compass, Lightbulb, Palette, Code, Wrench, Rocket, ShieldCheck 
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

const STEPS = [
  {
    title: "Discover",
    desc: "We perform a thorough analysis of your operational workflows, identify key bottlenecks, and map out where manual labor is draining company productivity.",
    icon: Compass,
  },
  {
    title: "Strategy",
    desc: "We formulate a comprehensive execution plan detailing the software architecture, selected databases, third-party APIs, and AI models needed to achieve maximum efficiency.",
    icon: Lightbulb,
  },
  {
    title: "Design",
    desc: "We create premium, highly polished user interfaces and architectural blueprints, establishing typographical hierarchy, layouts, and responsive flow patterns.",
    icon: Palette,
  },
  {
    title: "Development",
    desc: "Our lead engineers write clean, typed code using modern Next.js and serverless cloud systems, building extremely fast, responsive software environments.",
    icon: Code,
  },
  {
    title: "Automation",
    desc: "We set up autonomous agent rules, vector index lookups, API webhooks, automated bookkeeping systems, and scheduled handlers to eliminate manual tasks entirely.",
    icon: Wrench,
  },
  {
    title: "Launch",
    desc: "We execute a secure launch with rigorous testing, edge caching setup, performance audit checks (CWV), and developer monitoring configurations.",
    icon: Rocket,
  },
  {
    title: "Support",
    desc: "We provide 24/7 serverless infrastructure health checks, direct channels to lead developers for rapid bug-fixes, and routine feature updates.",
    icon: ShieldCheck,
  },
];

export default function ProcessPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Background radial glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.06] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Intro */}
        <div className="max-w-3xl mb-24">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
            Our Blueprint
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            Engineered step by step.
          </h1>
          <p className="text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            A logical, collaborative engineering pipeline structured to deliver premium, functional digital platforms without traditional agency delays.
          </p>
        </div>

        {/* Vertical Timeline container */}
        <div ref={containerRef} className="relative pl-8 md:pl-16 overflow-visible mb-20">
          {/* Base Connection line track */}
          <div className="absolute left-[15px] md:left-[31px] top-4 bottom-4 w-[2px] bg-white/5 pointer-events-none" />

          {/* Active Connection Line representing scroll progress */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-[15px] md:left-[31px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#22E7D8] via-[#0FC6D2] to-[#86FFF3] pointer-events-none z-10 origin-top shadow-[0_0_10px_rgba(34,231,216,0.5)]"
          />

          {/* Steps */}
          <div className="flex flex-col gap-20">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0.15, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, margin: "-120px" }}
                  transition={{ duration: 0.6 }}
                  className="flex gap-6 items-start relative group"
                >
                  {/* Glowing Node Marker inside the line */}
                  <div className="absolute left-[-25px] md:left-[-41px] top-1.5 w-4 h-4 rounded-full bg-black border-2 border-white/8 group-hover:border-cyan-accent z-20 flex items-center justify-center transition-colors duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/15 group-hover:bg-[#22E7D8] transition-colors duration-300" />
                  </div>

                  {/* Icon Panel */}
                  <div className="w-12 h-12 rounded-xl bg-[#141B21] border border-white/8 text-[#7D8B96] group-hover:text-cyan-accent group-hover:border-[#22E7D8]/20 transition-all duration-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Step copy content */}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-extrabold text-[#7D8B96] font-mono tracking-wider">
                        PHASE 0{idx + 1}
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-cyan-accent transition-colors duration-300 leading-tight">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-[15px] md:text-[16px] text-[#B9C6D2] leading-relaxed font-semibold max-w-2xl">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-32 rounded-3xl bg-[#10161B] border border-white/8 p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-white">Ready to streamline your systems?</h3>
            <p className="text-sm text-[#B9C6D2] max-w-xl leading-relaxed">
              We translate custom business needs into performant systems. Book a call to walk through how we can solve your specific constraints.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-1.5 font-bold">
              Let&apos;s Get Started
              <Rocket className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

      </main>
    </div>
  );
}
