"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeroBadgeProps {
  variants?: import("framer-motion").Variants;
}

export default function HeroBadge({ variants }: HeroBadgeProps) {
  return (
    <motion.div
      variants={variants}
      className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full border border-cyan-accent/20 bg-cyan-accent/[0.03] mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(0,242,254,0.04)]"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse" />
      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
        SOFTWARE. AI. AUTOMATION.
      </span>
    </motion.div>
  );
}
