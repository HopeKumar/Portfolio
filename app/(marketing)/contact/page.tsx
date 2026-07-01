"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, Phone, ArrowUpRight, Check, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";

const FAQS = [
  {
    q: "What is your typical project timeline?",
    a: "Automations and single integrations take 3-5 weeks. Custom software platforms and AI systems range from 6-10 weeks."
  },
  {
    q: "Do we sign a non-disclosure agreement (NDA)?",
    a: "Yes, we sign NDAs prior to discussing proprietary workflows or system databases. Your IP is 100% yours."
  },
  {
    q: "How do we collaborate during development?",
    a: "We set up a dedicated Slack workspace and provide weekly loom updates + staging environment checkins."
  }
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "Custom Software",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setIsSubmitted(true);
      setFormState({ name: "", email: "", projectType: "Custom Software", message: "" });
    }, 800);
  };

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden pt-32 pb-24">
      {/* Background radial glow (Static) */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.05] blur-[120px] pointer-events-none z-0" />
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Intro */}
        <div className="max-w-3xl mb-20">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4 block">
            Engagement Portal
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            Let&apos;s build your next system.
          </h1>
          <p className="text-xl text-[#B9C6D2] font-semibold leading-relaxed">
            Schedule a diagnostic call to discover how custom websites, AI integration, and serverless automation workflows can optimize your overhead.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Side - 7 Columns */}
          <div className="lg:col-span-7 bg-[#141B21] border border-white/8 rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-white">Send a Message</h2>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold uppercase tracking-wider bg-white/5 px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-cyan-accent" />
                <span>Response: Under 2 Hours</span>
              </div>
            </div>
            
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-cyan-accent/15 border border-cyan-accent/20 flex items-center justify-center text-cyan-accent mb-6">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Sent Successfully</h3>
                <p className="text-sm text-[#B9C6D2] max-w-sm leading-relaxed">
                  Thank you for reaching out. A lead software engineer will review your project details and respond within 2 hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-xs font-bold uppercase tracking-wider text-cyan-accent hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Name</label>
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="rounded-xl border border-white/8 bg-[#10161B] px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-accent/50 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="rounded-xl border border-white/8 bg-[#10161B] px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-accent/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Project Type</label>
                  <select 
                    value={formState.projectType}
                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                    className="rounded-xl border border-white/8 bg-[#10161B] px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-accent/50 transition-colors cursor-pointer"
                  >
                    <option>Custom Software</option>
                    <option>AI Agents</option>
                    <option>Business Automation</option>
                    <option>Dashboards / CRM</option>
                    <option>Other System Refactor</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-gray-400">Message / Requirements</label>
                  <textarea 
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Describe your current bottleneck or what system you want to construct..."
                    className="rounded-xl border border-white/8 bg-[#10161B] px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-accent/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full transition-all duration-300 cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-1.5 font-bold">
                    Submit Proposal
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </form>
            )}

            {/* In-page Professional FAQ */}
            <div className="mt-12 pt-8 border-t border-white/5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-400 mb-6">Frequently Asked Questions</h3>
              <div className="flex flex-col gap-5">
                {FAQS.map((faq, id) => (
                  <div key={id} className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-white">{faq.q}</span>
                    <p className="text-xs text-gray-500 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Schedule Side - 5 Columns */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-[#10161B] border border-white/8 rounded-3xl p-8 flex flex-col gap-6">
              <h2 className="text-xl font-bold tracking-tight text-white">Book a Consultation</h2>
              <p className="text-sm text-[#B9C6D2] leading-relaxed">
                Connect directly with a lead developer to review your systems architecture and identify automation triggers.
              </p>
              
              <Link
                href="https://cal.com/businessos"
                target="_blank"
                className="group relative w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-white/5 border border-white/10 hover:border-cyan-accent/40 rounded-full transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-1.5 font-bold">
                  Open Calendar Scheduler
                  <ArrowUpRight className="w-3.5 h-3.5 text-cyan-accent" />
                </span>
              </Link>
            </div>

            {/* Direct contact hubs */}
            <div className="bg-[#10161B] border border-white/8 rounded-3xl p-8 flex flex-col gap-6">
              <h2 className="text-xl font-bold tracking-tight text-white">Direct Channels</h2>
              
              <div className="flex flex-col gap-4 text-sm text-[#B9C6D2] font-semibold">
                <Link href="mailto:hello@businessos.com" className="flex items-center gap-3.5 hover:text-cyan-accent transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>hello@businessos.com</span>
                </Link>
                <Link href="https://wa.me/15550192831" target="_blank" className="flex items-center gap-3.5 hover:text-cyan-accent transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <span>Message on WhatsApp</span>
                </Link>
                <Link href="tel:+15550192831" className="flex items-center gap-3.5 hover:text-cyan-accent transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+1 (555) 019-2831</span>
                </Link>
              </div>

              {/* Business Hours & Support tier */}
              <div className="border-t border-white/5 pt-5 text-xs text-gray-500 flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Operating Hours:</span>
                  <span className="font-bold text-white">9:00 AM - 6:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span>Development Hub:</span>
                  <span className="font-bold text-white flex items-center gap-1"><MapPin className="w-3 h-3 text-cyan-accent" /> New York, NY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
