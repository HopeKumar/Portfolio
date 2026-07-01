"use client";

import React from "react";
import Link from "next/link";

export default function PricingTeaserSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 md:px-8 scroll-reveal">
      <div className="bg-[#141B21] border border-white/8 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-md">
          <h3 className="text-2xl font-black text-white">Transparent, fixed budgeting.</h3>
          <p className="text-xs text-[#B9C6D2] leading-relaxed">
            We work with fixed scopes and flat budgets. Review our standard plans for business automation, platforms, or custom AI development.
          </p>
        </div>
        <Link 
          href="/pricing" 
          className="btn-tactile group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full shrink-0 font-bold"
        >
          Compare Packages
        </Link>
      </div>
    </section>
  );
}
