"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Cpu, Terminal, Compass, Eye, Server, Award, Wrench, Shield } from "lucide-react";

const STEPS = [
  {
    title: "Discover",
    desc: "Diagnostic analysis of operational bottlenecks, employee time allocation, and custom roadmap creation.",
    icon: Compass,
  },
  {
    title: "Research",
    desc: "Perform comprehensive audits on legacy APIs, databases, tool capabilities, and tech stack options.",
    icon: Eye,
  },
  {
    title: "Architecture",
    desc: "Outline blueprint diagrams mapping out serverless logic endpoints, security, and processing flows.",
    icon: Server,
  },
  {
    title: "Design",
    desc: "Establish design details, typography scales, layouts, dark theme elements, and mockups.",
    icon: Cpu,
  },
  {
    title: "Development",
    desc: "Implement high-fidelity responsive layouts using Next.js, Typescript, and robust styling systems.",
    icon: Terminal,
  },
  {
    title: "Automation",
    desc: "Construct autonomous event handlers, CRON schedules, and email/bookkeeping trigger systems.",
    icon: Wrench,
  },
  {
    title: "Deployment",
    desc: "Secure serverless launch, performance optimization checking, and dashboard logging setup.",
    icon: Shield,
  },
  {
    title: "Support",
    desc: "Continuous automated audits, 24/7 alert monitoring, and direct developer communication channels.",
    icon: Award,
  },
];

export default function HowWeWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the timeline container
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
    <section className="py-36 bg-[#10161B] border-y border-white/8 relative" id="process">
      {/* Background ambient radial glows */}
      <div className="absolute top-[10%] left-[-10%] w-[50%] h-[40%] bg-[#0fb7c4]/[0.015] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[40%] bg-[#21e6d8]/[0.015] blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-24 max-w-xl text-center md:text-left">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
            Our Method
          </span>
          <h2 className="text-[52px] md:text-[64px] font-black tracking-tight text-[#F8FAFC] leading-none">
            How We Work
          </h2>
          <p className="text-lg md:text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            A frictionless pipeline engineered to launch high-performance business applications in record time.
          </p>
        </div>

        {/* Vertical Timeline container */}
        <div ref={containerRef} className="relative pl-8 md:pl-16 overflow-visible">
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
                    {/* Pulsing inner dot for active node indicator */}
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
                        STEP 0{idx + 1}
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

      </div>
    </section>
  );
}
