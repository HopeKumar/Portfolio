"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PORTFOLIO_TEASER = [
  {
    title: "Bose Systems Automation",
    impact: "160 hours/mo saved",
    desc: "Automated HNW client intake portal",
  },
  {
    title: "Sennheiser Intake Portal",
    impact: "+300% Booking Rate",
    desc: "Self-healing AI routing scheduler",
  },
];

export default function PortfolioShowcaseSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 md:px-8 scroll-reveal">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="flex flex-col gap-3 max-w-xl">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
            Case Studies
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
            Selected client outcomes.
          </h2>
        </div>
        <Link 
          href="/work" 
          className="group flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-accent hover:text-white transition-colors"
        >
          Explore Our Portfolio
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PORTFOLIO_TEASER.map((proj, idx) => (
          <div 
            key={idx} 
            className={`bg-[#141B21] border border-white/8 rounded-3xl p-8 flex flex-col justify-between min-h-[220px] hover:border-cyan-accent/20 transition-all duration-300 scroll-reveal stagger-${idx + 1}`}
          >
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-extrabold text-cyan-accent uppercase tracking-widest bg-cyan-accent/15 px-3 py-1 rounded-full w-fit">
                {proj.impact}
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white mt-1">{proj.title}</h3>
              <p className="text-sm text-[#B9C6D2] leading-relaxed">{proj.desc}</p>
            </div>
            <Link href="/work" className="text-xs font-bold text-white hover:text-cyan-accent mt-6 transition-colors flex items-center gap-1.5">
              Read Case Study &rarr;
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
