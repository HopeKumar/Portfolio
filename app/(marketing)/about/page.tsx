"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, Check, X, Shield, Award, Users, Cpu, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";

const STATS = [
  { value: "48+", label: "Projects Completed", icon: Award },
  { value: "1,200+", label: "Hours Saved / Mo", icon: Cpu },
  { value: "14+", label: "AI Systems Deployed", icon: Shield },
  { value: "8+", label: "Industries Served", icon: Users },
];

const COMPARISON = [
  {
    feature: "Delivery Speed",
    agency: "3 - 6 Months",
    bos: "3 - 6 Weeks",
    bosBetter: true,
  },
  {
    feature: "Pricing Model",
    agency: "Hourly rates & scope-creep costs",
    bos: "One transparent flat fee",
    bosBetter: true,
  },
  {
    feature: "AI Integration",
    agency: "Rarely supported or outsourced",
    bos: "Native, custom-trained LLM pipelines",
    bosBetter: true,
  },
  {
    feature: "Communication",
    agency: "Slow account managers & email chains",
    bos: "Direct access to lead software engineers",
    bosBetter: true,
  },
  {
    feature: "Code Quality",
    agency: "Outdated templates & legacy spaghetti",
    bos: "Modern Next.js serverless architecture",
    bosBetter: true,
  },
];

const TESTIMONIALS = [
  {
    quote: "BusinessOS delivered our investor CRM portal in just 4 weeks. The automated document tracking saved our team 40 hours in the first month alone.",
    author: "Elena Rostova",
    role: "Partner, Rostova Capital",
    impact: "40 hours/mo saved",
    company: "Rostova Capital",
    rating: 5,
  },
  {
    quote: "The HIPAA-compliant intake page they designed has completely streamlined patient bookings. Our operations have never been this smooth.",
    author: "Dr. Julian Vance",
    role: "Founder, Vance Medical Group",
    impact: "+300% booking rate",
    company: "Vance Medical Group",
    rating: 5,
  },
  {
    quote: "We needed a bespoke AI router to qualify our legal pipeline. BusinessOS shipped a self-healing pipeline in 3 weeks. Phenomenal execution.",
    author: "Marcus Aurelius",
    role: "Chief Operating Officer, Aurelius Law LLC",
    impact: "94% lead qualification rate",
    company: "Aurelius Law LLC",
    rating: 5,
  },
];

export default function AboutPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Background radial glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.06] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Intro */}
        <div className="max-w-3xl mb-24">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
            Why Choose Us
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            We are engineering architects.
          </h1>
          <p className="text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            We are not a traditional marketing agency. We are product engineers and automation architects who build high-performance systems designed to save time and remove overhead.
          </p>
        </div>

        {/* Stats Grid (Trust Credibility) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx} 
                className="rounded-3xl border border-white/8 bg-[#141B21] p-6 md:p-8 flex flex-col gap-4 hover:border-cyan-accent/20 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl md:text-4xl font-black text-white tracking-tight">{stat.value}</span>
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">{stat.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Comparison Table */}
        <div className="mb-32">
          <div className="max-w-2xl mb-16">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent mb-3 block">
              The Difference
            </span>
            <h2 className="text-3xl font-black text-white tracking-tight">How we outperform normal agencies.</h2>
          </div>

          <div className="w-full rounded-[24px] border border-white/8 bg-[#141B21] overflow-hidden p-2 shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
            <div className="min-w-[620px] overflow-x-auto">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 border-b border-white/8 bg-[#10161B]/50 p-5 text-[11px] font-extrabold uppercase tracking-widest text-[#7D8B96]">
                <div className="col-span-4">Criteria</div>
                <div className="col-span-4 text-red-400">Traditional Agency</div>
                <div className="col-span-4 text-cyan-accent">BusinessOS</div>
              </div>

              {/* Table Body Rows */}
              <div className="flex flex-col">
                {COMPARISON.map((row, idx) => {
                  const isHovered = hoveredRow === idx;
                  
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredRow(idx)}
                      onMouseLeave={() => setHoveredRow(null)}
                      className="grid grid-cols-12 gap-4 p-5 items-center border-b border-white/8 last:border-0 hover:bg-[#10161B]/60 transition-all duration-300 relative group cursor-pointer"
                    >
                      {/* Criteria label */}
                      <div className="col-span-4 text-[14px] font-extrabold text-[#F8FAFC] leading-relaxed group-hover:text-cyan-accent transition-colors duration-300">
                        {row.feature}
                      </div>

                      {/* Agency column */}
                      <div className="col-span-4 flex items-center gap-3.5 text-[14px] text-[#B9C6D2] leading-relaxed font-semibold">
                        <div className="shrink-0 p-0.5 rounded bg-red-500/10 border border-red-500/15">
                          <X className="w-3.5 h-3.5 text-red-500" />
                        </div>
                        <span>{row.agency}</span>
                      </div>

                      {/* BusinessOS column */}
                      <div className="col-span-4 flex items-center gap-3.5 text-[14px] text-[#B9C6D2] leading-relaxed">
                        <div className="shrink-0 p-0.5 rounded bg-cyan-accent/15 border border-cyan-accent/20">
                          <Check className="w-3.5 h-3.5 text-cyan-accent" />
                        </div>
                        <span className="font-extrabold text-white">{row.bos}</span>
                      </div>

                      {/* Subtle border highlight for hovered row */}
                      {isHovered && (
                        <div className="absolute inset-0 border-y border-cyan-accent/10 pointer-events-none" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials section */}
        <div className="border-t border-white/8 pt-32 mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
            <div className="flex flex-col gap-4 max-w-xl">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-none">
                Client Outcomes
              </h2>
            </div>

            {/* Slider controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/8 hover:border-cyan-accent/30 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/8 hover:border-cyan-accent/30 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Testimonials Slider Card */}
          <div className="relative min-h-[380px] md:min-h-[320px] rounded-[32px] border border-white/8 bg-[#141B21] p-8 md:p-12 overflow-hidden flex flex-col justify-between shadow-[0_25px_50px_rgba(0,0,0,0.85)]">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:25px_25px] opacity-40 pointer-events-none" />
            <Quote className="absolute right-8 top-8 w-24 h-24 text-white/[0.015] pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="flex-1 flex flex-col justify-between gap-8 relative z-10"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-1 text-cyan-accent">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-cyan-accent shrink-0" />
                    ))}
                  </div>

                  <p className="text-xl md:text-2xl text-[#D7E1E8] font-bold leading-relaxed italic">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/8 pt-6 mt-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-extrabold text-white">{current.author}</span>
                    <span className="text-[11px] text-[#7D8B96] font-bold uppercase tracking-wider">{current.role}</span>
                  </div>

                  <div className="flex flex-col gap-1 items-start md:items-end">
                    <span className="text-[10px] text-[#7D8B96] font-bold uppercase tracking-wider">Outcome</span>
                    <span className="text-xl font-black text-cyan-accent tracking-tight">
                      {current.impact}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-32 rounded-3xl bg-[#141B21] border border-white/8 p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-white">Confidently hand over your project.</h3>
            <p className="text-sm text-[#B9C6D2] max-w-xl leading-relaxed">
              Partner with engineers who care about clear outcomes, high performance, and rapid, error-free deployment.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-1.5 font-bold">
              Let&apos;s Build Together
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
