"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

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

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="py-36 bg-[#10161B] border-y border-white/8 relative" id="testimonials">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div className="flex flex-col gap-4 max-w-xl">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
              Testimonials
            </span>
            <h2 className="text-[52px] md:text-[64px] font-black tracking-tight text-[#F8FAFC] leading-none">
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

        {/* Testimonials Slider Card with Glassmorphism */}
        <div className="relative min-h-[380px] md:min-h-[320px] rounded-[32px] border border-white/8 bg-[#141B21] p-8 md:p-12 overflow-hidden flex flex-col justify-between shadow-[0_25px_50px_rgba(0,0,0,0.85)]">
          {/* Faint Grid and Quote icon background */}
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
              {/* Stars & Quote */}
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

              {/* Author and Result outcome block */}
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
    </section>
  );
}
