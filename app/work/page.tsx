"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, TrendingUp, Cpu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const PROJECTS = [
  {
    id: "bose",
    title: "Bose Systems Automation",
    category: "Custom Platform & Automation",
    image: "/images/frame-1171276202.jpg",
    stack: ["React", "Next.js", "Node.js", "Serverless API", "Supabase"],
    impact: "160 hours/mo saved",
    metrics: "99.8% System Uptime",
    problem: "Bose needed to onboard High-Net-Worth (HNW) enterprise clients manually. The process was fragmented across legacy spreadsheets, emails, and disconnected APIs, delaying deals by days and costing operations teams over 40 hours a week in data entry.",
    solution: "We engineered a secure, client-facing serverless onboarding workstation that automates business validation, document intake, and dynamic CRM syncing using real-time event routers.",
    results: "Onboarding times dropped from 5 days to 6 minutes. Over 160 operational hours saved per month, with zero data-entry issues reported since deployment."
  },
  {
    id: "sennheiser",
    title: "Sennheiser Intake Portal",
    category: "AI Integration & CRM",
    image: "/images/frame-1171276199.jpg",
    stack: ["TypeScript", "Next.js", "Gemini AI", "Tailwind CSS", "PostgreSQL"],
    impact: "+300% Booking Rate",
    metrics: "Self-healing pipeline",
    problem: "Sennheiser faced high drop-off rates on their inbound consultant request form. Prospective partners had to wait for human replies, and qualifying leads required manual evaluation by engineering managers.",
    solution: "We deployed an intelligent, custom-trained AI intake scheduling model. It processes incoming requests semantically, maps capabilities, qualifies prospects on the spot, and books slots directly into engineers' calendars.",
    results: "Form-to-booking conversions soared by 300% in the first quarter, eliminating 100% of the manual qualification step for engineering managers."
  },
  {
    id: "sonos",
    title: "Sonos Experience Hub",
    category: "High-Performance Ecommerce",
    image: "/images/frame-1171276201.jpg",
    stack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS", "GraphQL"],
    impact: "+45% Conversion Lift",
    metrics: "0.2s Faster LCP",
    problem: "Sonos wanted to allow web buyers to customize premium audio setup architectures in 3D. Traditional 3D renders were slow to load, causing high LCP and driving bounce rates up on mobile browsers.",
    solution: "We developed a highly optimized Three.js customizer engine. It features aggressive asset compression, progressive mesh rendering, and server-side cache shells for instant static loads.",
    results: "Improved Largest Contentful Paint (LCP) by 0.2 seconds. Product pages loaded instantly, generating a +45% conversion rate improvement for complex configurations."
  }
];

export default function WorkPage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Background Volumetric Fog Ring */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.06] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Intro */}
        <div className="max-w-3xl mb-24">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
            Case Studies
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            Engineered for high performance.
          </h1>
          <p className="text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            A selection of custom platforms, smart automated databases, and responsive client hubs built to optimize business velocity.
          </p>
        </div>

        {/* Portfolio List */}
        <div className="flex flex-col gap-20">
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
                className="group relative rounded-[32px] border border-white/8 bg-[#141B21] overflow-hidden flex flex-col lg:grid lg:grid-cols-12 gap-8 p-6 md:p-10 hover:border-cyan-accent/25 transition-colors duration-500 shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
              >
                {/* 1. Project Image (6 Columns on Large screen) */}
                <div className="lg:col-span-6 relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black/40 border border-white/5">
                  <div className="w-full h-full relative transform group-hover:scale-102 transition-transform duration-700 ease-out">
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

                {/* 2. Project Details (6 Columns on Large screen) */}
                <div className="lg:col-span-6 flex flex-col justify-between py-2 relative z-10">
                  <div className="flex flex-col gap-6">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/8 pb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#22E7D8] px-3.5 py-1.5 rounded-full border border-cyan-accent/15 bg-cyan-accent/[0.03]">
                        {project.category}
                      </span>
                      <span className="text-[10px] text-[#7D8B96] font-mono font-bold uppercase tracking-wider">
                        {project.metrics}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl font-black text-[#F8FAFC] group-hover:text-[#22E7D8] transition-colors duration-300 leading-tight">
                      {project.title}
                    </h3>

                    {/* Problem/Solution split */}
                    <div className="flex flex-col gap-4 text-sm leading-relaxed text-[#B9C6D2]">
                      <div>
                        <strong className="text-white font-extrabold uppercase text-[10px] tracking-widest block mb-1">The Challenge:</strong>
                        <p>{project.problem}</p>
                      </div>
                      <div>
                        <strong className="text-white font-extrabold uppercase text-[10px] tracking-widest block mb-1">Our Approach:</strong>
                        <p>{project.solution}</p>
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="text-[10px] font-bold text-[#D7E1E8] bg-white/5 px-2.5 py-1 rounded-full border border-white/8">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Business Impact Statistics Section */}
                  <div className="mt-8 pt-6 border-t border-white/8 flex items-end justify-between">
                    <div className="flex flex-col gap-1 max-w-[80%]">
                      <span className="text-[10px] text-[#7D8B96] font-extrabold uppercase tracking-wider">Business Outcome</span>
                      <div className="flex items-center gap-2 text-cyan-accent">
                        <TrendingUp className="w-5 h-5" />
                        <span className="text-xl font-black tracking-tight leading-none">
                          {project.impact}
                        </span>
                      </div>
                      <span className="text-xs text-[#B9C6D2] font-semibold leading-relaxed mt-1">
                        {project.results}
                      </span>
                    </div>

                    {/* Contact Page link to trigger sales */}
                    <Link
                      href="/contact"
                      className="w-12 h-12 rounded-full bg-white/5 hover:bg-cyan-accent hover:text-black flex items-center justify-center border border-white/8 hover:border-transparent transition-all duration-300 transform active:scale-95 shrink-0"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-32 rounded-3xl bg-[#10161B] border border-white/8 p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-white">Let&apos;s build your system.</h3>
            <p className="text-sm text-[#B9C6D2] max-w-xl leading-relaxed">
              We design custom platforms to solve specific operational issues and scale seamlessly. Reach out to discuss your requirements.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-1.5 font-bold">
              Start Your Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
