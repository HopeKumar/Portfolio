"use client";
import { motion } from "framer-motion";
import React from "react";
import { HERO_STATS } from "@/lib/constants";
import { AnimationProps } from "@/types";

export default function HeroStats({ variants }: AnimationProps) {
  return (
    <motion.div
      variants={variants}
      className="grid grid-cols-4 gap-4 md:gap-6 pt-8 border-t border-white/5 w-full max-w-[480px]"
    >
      {HERO_STATS.map((stat, i) => (
        <div key={i} className="flex flex-col gap-1.5 border-r border-white/5 last:border-0 pr-2">
          <span className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-none">{stat.value}</span>
          <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider leading-tight">
            {stat.label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}
