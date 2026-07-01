"use client";

import React from "react";
import Link from "next/link";

export default function FinalCTASection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 md:px-8 border-t border-white/5 text-center flex flex-col items-center scroll-reveal">
      <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4">
        Start Today
      </span>
      <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none mb-6 max-w-2xl">
        Get your custom system in weeks.
      </h2>
      <p className="text-sm text-[#B9C6D2] max-w-md leading-relaxed mb-8">
        Schedule a diagnostic strategy session to solve your operational bottlenecks today.
      </p>
      <Link 
        href="/contact" 
        className="btn-tactile group relative inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-black bg-gradient-to-r from-cyan-accent to-[#00DFC8] rounded-full"
      >
        Book a Free Consultation
      </Link>
    </section>
  );
}
