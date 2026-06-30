"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const FRUSTRATIONS = [
  "Slow agencies taking months to ship basic landing pages.",
  "Complex integrations breaking without regular developer support.",
  "Drowning in manual admin tasks instead of scaling key business sales.",
  "Opaque agency pricing models that constantly trigger scope-creep costs.",
];

const SOLUTIONS = [
  "We design, build, and deploy custom landing pages and platforms in weeks.",
  "Production systems are hardened, real-time monitored, and self-healing.",
  "Bespoke AI workflows run repetitive tasks automatically in the background.",
  "One flat, predictable fee. Zero hourly rate tracking or hidden pricing.",
];

export default function ProblemsWeSolve() {
  return (
    <section className="py-36 bg-[#10161B] border-y border-white/8 relative" id="problems">
      <div className="absolute inset-0 bg-radial from-cyan-accent/[0.015] via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side: Frustrations */}
        <div className="lg:col-span-6 flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-red-500">
              The Reality
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
              Traditional development processes are broken.
            </h2>
            <p className="text-base text-[#C0CCD6] font-semibold leading-relaxed max-w-md">
              Most businesses waste tens of thousands of dollars dealing with typical agency latency, miscommunication, and fragile codebases.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {FRUSTRATIONS.map((frustration, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#11181D] border border-white/8 hover:border-red-500/20 transition-colors shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
              >
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-[15px] text-[#C0CCD6] leading-relaxed font-semibold">{frustration}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Solutions */}
        <div className="lg:col-span-6 flex flex-col gap-10 lg:mt-0">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
              The Solution
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
              Engineered for efficiency and autonomy.
            </h2>
            <p className="text-base text-[#C0CCD6] font-semibold leading-relaxed max-w-md">
              We design custom platforms built using robust next-gen components, removing human intervention to optimize overhead costs.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {SOLUTIONS.map((solution, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#11181D] border border-white/8 hover:border-[#22E7D8]/20 transition-colors shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#22E7D8] shrink-0 mt-0.5" />
                <span className="text-[15px] text-[#C0CCD6] leading-relaxed font-semibold">{solution}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
