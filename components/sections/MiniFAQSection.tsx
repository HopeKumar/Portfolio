"use client";

import React from "react";
import { HelpCircle } from "lucide-react";

const MINI_FAQ = [
  {
    q: "How fast do you deliver systems?",
    a: "Core features are typically live within 3 to 6 weeks, built on clean Next.js serverless architectures."
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes. Every project includes 2 to 4 weeks of dedicated engineering optimization and Slack support."
  },
  {
    q: "Who owns the code?",
    a: "You do. 100% intellectual property ownership is transferred to your company upon project completion."
  }
];

export default function MiniFAQSection() {
  return (
    <section className="py-24 bg-[#0B1014] border-t border-white/5 scroll-reveal">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
            FAQ
          </span>
          <h2 className="text-3xl font-black text-white mt-3">Common Questions</h2>
        </div>

        <div className="flex flex-col gap-6">
          {MINI_FAQ.map((item, idx) => (
            <div 
              key={idx} 
              className={`bg-[#141B21] border border-white/8 rounded-2xl p-6 flex flex-col gap-2 scroll-reveal stagger-${idx + 1}`}
            >
              <div className="flex items-center gap-2.5 text-cyan-accent font-bold">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <h3 className="text-sm font-extrabold text-white">{item.q}</h3>
              </div>
              <p className="text-xs text-[#B9C6D2] leading-relaxed pl-6">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
