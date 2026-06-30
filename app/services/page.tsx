"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Code, Sparkles, Cpu, Layout, Users, Smartphone, 
  Layers, Link2, BarChart3, Database, Check, ArrowRight, ShieldCheck 
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

const CAPABILITIES = [
  {
    icon: Code,
    title: "Custom Software",
    description: "Premium, high-performance web systems tailored to your business rules. Designed with serverless architectures to handle complex operations and scale dynamically."
  },
  {
    icon: Sparkles,
    title: "AI Agents",
    description: "Autonomous agents that orchestrate customer support, qualify leads, parse documents, and execute reasoning-based operations directly within your business tools."
  },
  {
    icon: Layers,
    title: "Internal Business Platforms",
    description: "Centrally managed, bespoke administrative workstations that optimize internal tooling, employee collaboration, and day-to-day workflow management."
  },
  {
    icon: Cpu,
    title: "Business Automation",
    description: "Eliminate manual inputs by chaining your sales pipeline, billing cycles, messaging, and operational workflows into error-free event-driven systems."
  },
  {
    icon: BarChart3,
    title: "Dashboards",
    description: "Interactive data visualization hubs that pull real-time analytics from databases and APIs to provide immediate operational and financial insights."
  },
  {
    icon: Database,
    title: "CRM Systems",
    description: "Sales pipelines engineered around your specific lead qualification criteria, featuring automated tracking, reminders, and historical communication logging."
  },
  {
    icon: Users,
    title: "Client Portals",
    description: "Highly secure, client-facing workspaces where your customers can sign agreements, view project statuses, manage bills, and upload critical assets."
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native-quality cross-platform applications (iOS & Android) that keep your field workers, clients, or internal teams connected on the move."
  },
  {
    icon: Link2,
    title: "Integrations",
    description: "Clean, robust integrations linking your legacy databases with Stripe, HubSpot, Salesforce, Slack, QuickBooks, and any third-party APIs."
  },
  {
    icon: ShieldCheck,
    title: "APIs",
    description: "Fast, secure, and fully documented REST and GraphQL endpoints designed to share your business intelligence with clients, partners, or internal nodes safely."
  }
];

const PACKAGES = [
  {
    name: "Business Automation",
    tagline: "Best for workflow optimization",
    price: "Custom",
    timeline: "3 - 5 weeks",
    deliverables: [
      "No-code/low-code API connections",
      "Process flow architecture mapping",
      "Database schema synchronization",
      "Automated reporting integrations",
      "2 weeks post-launch support"
    ],
    tech: "Zapier, Make, n8n, Supabase, Stripe",
    cta: "Optimize Workflows"
  },
  {
    name: "Custom Software Suite",
    tagline: "Best for modern internal platforms & portals",
    price: "Custom",
    timeline: "6 - 10 weeks",
    deliverables: [
      "Bespoke database and API architecture",
      "Interactive multi-user web app",
      "Admin control center & dashboards",
      "Stripe or custom billing integration",
      "4 weeks post-launch support"
    ],
    tech: "Next.js, TypeScript, PostgreSQL, Tailwind",
    cta: "Build Custom Platform"
  },
  {
    name: "Autonomous AI System",
    tagline: "Best for customer & support automation",
    price: "Custom",
    timeline: "4 - 8 weeks",
    deliverables: [
      "Custom vector databases (RAG setups)",
      "Multi-agent reasoning workflow models",
      "LLM integration with business tools",
      "Visual playground & debugging dashboard",
      "30 days optimization & support"
    ],
    tech: "LangChain, Gemini API, Python, Next.js",
    cta: "Deploy AI Agents"
  }
];

export default function ServicesPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Glow Effect */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.06] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Intro */}
        <div className="max-w-3xl mb-24">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
            Capabilities & Deliverables
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            We build modern digital products.
          </h1>
          <p className="text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            From autonomous AI agents that handle operations to premium internal management software, we design and build architectures that drive high business efficiency.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="mb-32">
          <div className="border-b border-white/8 pb-6 mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-[#F8FAFC]">
              Core Engineering Areas
            </h2>
            <p className="text-sm text-gray-400 max-w-sm">
              We specialize in custom systems that solve specific operational overhead issues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              const isHovered = hoveredIndex === idx;

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="group relative rounded-3xl border border-white/8 bg-[#141B21] p-8 flex flex-col gap-6 transition-all duration-400 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                  {/* Subtle Background Hover Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />
                  <div className={`absolute inset-0 rounded-3xl border transition-colors duration-400 pointer-events-none ${
                    isHovered ? "border-cyan-accent/30" : "border-transparent"
                  }`} />

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent group-hover:bg-cyan-accent/10 transition-colors duration-400">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-[#F8FAFC] tracking-tight group-hover:text-cyan-accent transition-colors duration-300">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#B9C6D2] leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pricing / Packages */}
        <div className="border-t border-white/8 pt-32 mb-20">
          <div className="max-w-3xl mb-20">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
              Flexible Packages
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-6">
              Solutions aligned with your goals.
            </h2>
            <p className="text-[#B9C6D2] font-semibold">
              All plans feature transparent fixed-cost deliverables, modern engineering stacks, direct developer collaboration, and reliable launch frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, idx) => (
              <div 
                key={idx}
                className="rounded-3xl border border-white/8 bg-[#10161B] p-8 flex flex-col justify-between hover:border-cyan-accent/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-all duration-400 relative"
              >
                <div>
                  <div className="mb-6">
                    <span className="text-[10px] text-cyan-accent font-extrabold uppercase tracking-widest bg-cyan-accent/10 px-3 py-1 rounded-full">
                      {pkg.tagline}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-white mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-2 mb-8 border-b border-white/5 pb-6">
                    <span className="text-3xl font-black text-white">{pkg.price}</span>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">/ Project-based</span>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col gap-6 mb-8">
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>TIMELINE</span>
                      <span className="font-bold text-white uppercase">{pkg.timeline}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>PRIMARY STACK</span>
                      <span className="font-bold text-white uppercase text-right max-w-[180px] truncate" title={pkg.tech}>
                        {pkg.tech}
                      </span>
                    </div>
                  </div>

                  {/* Deliverables List */}
                  <ul className="flex flex-col gap-3.5 mb-10">
                    {pkg.deliverables.map((item, id) => (
                      <li key={id} className="flex items-start gap-3 text-sm text-[#B9C6D2] leading-relaxed">
                        <Check className="w-4 h-4 text-cyan-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="group relative w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-1.5 font-bold">
                    {pkg.cta}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA Portal */}
        <div className="mt-32 rounded-3xl bg-[#141B21] border border-white/8 p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-accent/[0.03] blur-3xl pointer-events-none" />
          <div className="flex flex-col gap-3 max-w-lg text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">Need a custom feature set?</h3>
            <p className="text-sm text-[#B9C6D2] leading-relaxed">
              We design and construct tailor-made software architectures from scratch to fulfill any specific operational process.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-wider text-white bg-white/5 border border-white/10 rounded-full hover:border-cyan-accent/40 hover:shadow-[0_0_20px_rgba(33,230,216,0.12)] transition-all duration-300 overflow-hidden shrink-0"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Book a Free Consultation
              <ArrowRight className="w-3.5 h-3.5 text-cyan-accent transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
