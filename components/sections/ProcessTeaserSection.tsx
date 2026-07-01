"use client";

import React from "react";
import Link from "next/link";

export default function ProcessTeaserSection() {
  return (
    <section className="py-24 bg-[#0B1014] border-y border-white/5 scroll-reveal">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-lg">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
            Our Method
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight leading-none">
            Discover → Strategy → Deploy.
          </h2>
          <p className="text-sm text-[#B9C6D2] leading-relaxed mt-1">
            We follow a rigorous, transparent workflow to ensure your platform is designed, programmed, automated, and launched successfully.
          </p>
        </div>
        <Link 
          href="/process" 
          className="btn-tactile group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full shrink-0"
        >
          See How We Work &rarr;
        </Link>
      </div>
    </section>
  );
}
