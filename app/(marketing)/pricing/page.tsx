"use client";

import React from "react";
import { Check, ArrowRight, Shield, Calendar, Code, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";

const PACKAGES = [
  {
    name: "Business Automation",
    tagline: "Best for workflow optimization",
    timeline: "3 - 5 Weeks",
    support: "2 weeks post-launch support",
    tech: "Zapier, Make, n8n, Stripe API, Supabase",
    icon: Code,
    deliverables: [
      "Process flow architecture mapping",
      "Event-driven workflow triggers",
      "Stripe and bookkeeping sync",
      "Internal notification dispatchers",
      "Database schema synchronization",
      "Live operational checkboard logs"
    ],
    cta: "Optimize Workflows"
  },
  {
    name: "Custom Software Suite",
    tagline: "Best for custom portals & dashboards",
    timeline: "6 - 10 Weeks",
    support: "4 weeks post-launch support",
    tech: "Next.js, TypeScript, PostgreSQL, Tailwind, Node.js",
    icon: Shield,
    deliverables: [
      "Dynamic interactive client portals",
      "Role-based administrative dashboards",
      "Secure custom database structures",
      "Stripe invoice/subscription billing",
      "Fully responsive mobile interface",
      "Comprehensive API documentation"
    ],
    cta: "Build Custom Platform"
  },
  {
    name: "Autonomous AI System",
    tagline: "Best for support automation & agent routing",
    timeline: "4 - 8 Weeks",
    support: "30 days optimization & support",
    tech: "LangChain, Gemini API, Python, Next.js, Vector DBs",
    icon: Sparkles,
    deliverables: [
      "Retrieval-Augmented Generation (RAG)",
      "Autonomous agent task routing",
      "Semantic leads qualification engines",
      "LLM integrations with CRMs/Slack",
      "AI analytics dashboard playgrounds",
      "Custom vector database indexing"
    ],
    cta: "Deploy AI Agents"
  }
];

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Background radial glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.06] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Intro */}
        <div className="max-w-3xl mb-24">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
            Pricing & Engagement
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            Simple, value-driven pricing.
          </h1>
          <p className="text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            No hourly tracking. No surprise billing. We work on transparent, fixed-scope budgets with clear milestones, delivering high-performance products.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          {PACKAGES.map((pkg, idx) => {
            const Icon = pkg.icon;
            return (
              <div 
                key={idx}
                className="rounded-3xl border border-white/8 bg-[#141B21] p-8 md:p-10 flex flex-col justify-between hover:border-cyan-accent/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-all duration-400"
              >
                <div>
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] text-cyan-accent font-extrabold uppercase tracking-widest bg-cyan-accent/15 px-3 py-1 rounded-full w-fit">
                        {pkg.tagline}
                      </span>
                      <h3 className="text-2xl font-black tracking-tight text-white mt-3">{pkg.name}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Pricing Info */}
                  <div className="flex flex-col gap-4 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-white uppercase tracking-wider">Project Budget</span>
                      <span className="text-2xl font-black text-cyan-accent">Custom Quote</span>
                    </div>
                    <p className="text-xs text-gray-400">
                      Based on specific operational complexity, integrations, and compliance requirements.
                    </p>
                  </div>

                  {/* Core Metrics */}
                  <div className="flex flex-col gap-4 py-6 my-6 border-y border-white/5 text-xs text-gray-400">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-cyan-accent" />
                        <span>Timeline</span>
                      </div>
                      <span className="font-bold text-white">{pkg.timeline}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Shield className="w-3.5 h-3.5 text-cyan-accent" />
                        <span>Support Tier</span>
                      </div>
                      <span className="font-bold text-white text-right max-w-[150px] truncate" title={pkg.support}>
                        {pkg.support}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5 pt-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#7D8B96]">Primary Stack:</span>
                      <span className="font-semibold text-[#D7E1E8] font-mono text-[11px] leading-relaxed">
                        {pkg.tech}
                      </span>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="mb-10">
                    <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent mb-5">
                      Deliverables Included:
                    </h4>
                    <ul className="flex flex-col gap-3.5">
                      {pkg.deliverables.map((item, id) => (
                        <li key={id} className="flex items-start gap-3 text-sm text-[#B9C6D2] leading-relaxed">
                          <Check className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="group relative w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-1.5 font-bold">
                    Request Details
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* FAQ redirection banner */}
        <div className="rounded-3xl border border-white/8 bg-[#10161B] p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left relative overflow-hidden">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-black text-white">Have questions about our models?</h3>
            <p className="text-sm text-[#B9C6D2] max-w-xl leading-relaxed">
              We describe how intellectual property ownership works, payment terms, and platform handover procedures in detail.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-white/5 border border-white/10 hover:border-cyan-accent/40 rounded-full transition-all duration-300 overflow-hidden shrink-0"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Contact Sales
              <ArrowRight className="w-3.5 h-3.5 text-cyan-accent transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
