"use client";

import React from "react";
import { motion } from "framer-motion";

const PARTNERS = ["Acme Corp", "Stark Industries", "Wayne Enterprises", "Cyberdyne", "Tyrell Corp"];

const STATS = [
  { value: "50+", label: "Systems Integrated" },
  { value: "10,000+", label: "Hours Saved / Yr" },
  { value: "99.9%", label: "Uptime Guaranteed" },
  { value: "4.9★", label: "Client Rating" },
];

export default function TrustedBy() {
  return (
    <section className="py-20 border-y border-white/8 bg-[#0B1014] relative overflow-hidden">
      <div className="absolute inset-0 bg-radial from-cyan-accent/[0.01] via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-12 items-center justify-between">
        
        {/* Partner Logos Row */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 border-b border-white/8 pb-12">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#8A98A5]">
            Trusted by forward-thinking teams
          </span>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {PARTNERS.map((partner, idx) => (
              <span
                key={idx}
                className="text-[#C0CCD6] hover:text-[#22E7D8] font-bold tracking-wide text-xs md:text-sm transition-all duration-300 cursor-default hover:drop-shadow-[0_0_8px_rgba(34,231,216,0.4)]"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center md:items-start gap-2 p-5 rounded-2xl bg-[#11181D] border border-white/8 hover:border-cyan-accent/15 transition-colors shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
            >
              <span className="text-3xl md:text-4xl font-black text-white tracking-tight bg-gradient-to-r from-white to-[#DCE7EE] bg-clip-text text-transparent leading-none">
                {stat.value}
              </span>
              <span className="text-[10px] text-[#8A98A5] font-extrabold uppercase tracking-wider text-center md:text-left">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
