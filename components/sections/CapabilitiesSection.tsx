"use client";

import React from "react";
import Link from "next/link";
import { Code, Sparkles, Cpu } from "lucide-react";

const OVERVIEW_CAPABILITIES = [
  {
    icon: Code,
    title: "Custom Software",
    description: "Premium web platforms built with serverless architectures designed to handle complex logic rules.",
  },
  {
    icon: Sparkles,
    title: "AI Agents",
    description: "Custom-trained LLM models and retrieval routers that automate incoming leads and support pipelines.",
  },
  {
    icon: Cpu,
    title: "Business Automation",
    description: "Event-driven workflow engines that sync your CRM, bookkeeping, and team notifications seamlessly.",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="py-24 bg-[#0B1014] border-y border-white/5 scroll-reveal">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
              Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              What we can build.
            </h2>
          </div>
          <Link 
            href="/services" 
            className="btn-tactile group relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full"
          >
            View All Capabilities &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OVERVIEW_CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div 
                key={idx} 
                className={`bg-[#141B21] border border-white/8 rounded-2xl p-8 flex flex-col gap-5 hover:border-cyan-accent/20 transition-all duration-300 scroll-reveal stagger-${idx + 1}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-white tracking-tight">{cap.title}</h3>
                  <p className="text-sm text-[#B9C6D2] leading-relaxed mt-1">{cap.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
