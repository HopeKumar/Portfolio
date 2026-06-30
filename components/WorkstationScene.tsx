"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, Cpu, Laptop, Layers, Radio, Sparkles } from "lucide-react";

export default function WorkstationScene() {
  const [chartPath, setChartPath] = useState("M 0 60 Q 40 40 80 70 T 160 30 T 240 50 T 320 20 T 400 40");
  const [pulseCount, setPulseCount] = useState(0);

  // Generate slightly dynamic charts for dashboard screen movement
  useEffect(() => {
    const interval = setInterval(() => {
      const p1 = Math.floor(Math.random() * 30) + 30;
      const p2 = Math.floor(Math.random() * 40) + 15;
      const p3 = Math.floor(Math.random() * 30) + 40;
      const p4 = Math.floor(Math.random() * 40) + 10;
      setChartPath(`M 0 60 Q 40 ${p1} 80 70 T 160 ${p2} T 240 ${p3} T 320 ${p4} T 400 35`);
      setPulseCount((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden rounded-3xl bg-radial from-dark/80 to-darkest border border-white/5 shadow-2xl">
      {/* Ambient background glows */}
      <div className="absolute top-[20%] right-[10%] w-72 h-72 rounded-full bg-cyan-accent/5 blur-[120px] animate-soft-glow" />
      <div className="absolute bottom-[10%] left-[20%] w-96 h-96 rounded-full bg-cyan-accent/5 blur-[130px]" />

      {/* Perspective grid floor */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(600px)_rotateX(60deg)_translateY(-100px)] pointer-events-none" />

      {/* Floating particles representing dust */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-accent/30 rounded-full"
            style={{
              top: `${20 + i * 12}%`,
              left: `${15 + i * 15}%`,
            }}
            animate={{
              y: [-15, -45, -15],
              x: [-10, 10, -10],
              opacity: [0.1, 0.7, 0.1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* 3D Scene Container */}
      <div className="relative w-full max-w-2xl px-6 flex flex-col items-center justify-center scale-90 md:scale-100">
        
        {/* ================= MONITOR ================= */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full aspect-[16/10] max-w-xl glass-panel rounded-2xl p-1.5 shadow-[0_30px_70px_rgba(0,0,0,0.8)] border-white/10 group"
        >
          {/* Sub-pixel border highlight */}
          <div className="absolute inset-0 rounded-2xl premium-border" />
          
          {/* Screen Light Sweep */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-10">
            <div className="absolute top-0 -inset-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 animate-light-sweep" />
          </div>

          {/* Screen Body */}
          <div className="w-full h-full rounded-[10px] bg-darkest/90 overflow-hidden p-3.5 flex flex-col relative text-[10px] text-gray-400 font-sans select-none border border-white/5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-white tracking-wide">System Overview</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded text-gray-500">Live Engine v2.0</span>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
              {/* Metrics (Left 2 cols) */}
              <div className="col-span-2 flex flex-col gap-3">
                {/* Stats row */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white/3 border border-white/5 rounded-lg p-2 flex flex-col justify-between">
                    <span className="text-gray-500 text-[8px] uppercase tracking-wider">Active Apps</span>
                    <span className="text-white text-base font-bold tracking-tight">12</span>
                  </div>
                  <div className="bg-white/3 border border-white/5 rounded-lg p-2 flex flex-col justify-between">
                    <span className="text-gray-500 text-[8px] uppercase tracking-wider">Automations</span>
                    <span className="text-white text-base font-bold tracking-tight">28</span>
                  </div>
                </div>

                {/* Live Activity Chart */}
                <div className="flex-1 bg-white/3 border border-white/5 rounded-lg p-2 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-gray-500 text-[8px] uppercase tracking-wider">System Activity</span>
                    <span className="text-cyan-accent text-[9px] font-mono">99.8% uptime</span>
                  </div>
                  <div className="flex-1 w-full relative">
                    <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                      {/* Gradient Fill */}
                      <defs>
                        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00F2FE" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#00F2FE" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Path Line */}
                      <motion.path
                        d={chartPath}
                        fill="none"
                        stroke="#00F2FE"
                        strokeWidth="2"
                        animate={{ d: chartPath }}
                        transition={{ duration: 3.5, ease: "easeInOut" }}
                      />
                      {/* Area Fill */}
                      <motion.path
                        d={`${chartPath} L 400 100 L 0 100 Z`}
                        fill="url(#chartGlow)"
                        animate={{ d: `${chartPath} L 400 100 L 0 100 Z` }}
                        transition={{ duration: 3.5, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Recents list (Right col) */}
              <div className="col-span-1 bg-white/3 border border-white/5 rounded-lg p-2 flex flex-col justify-between">
                <span className="text-gray-500 text-[8px] uppercase tracking-wider mb-2 block">Recent Tasks</span>
                <div className="flex-1 flex flex-col gap-2 overflow-hidden justify-around">
                  {[
                    { label: "CRM Sync", status: "Active", time: "Just now" },
                    { label: "AI Agent Dispatch", status: "Done", time: "2m ago" },
                    { label: "Database Backup", status: "Done", time: "5m ago" },
                  ].map((task, i) => (
                    <div key={i} className="flex flex-col gap-0.5 border-b border-white/3 pb-1 last:border-b-0">
                      <div className="flex items-center justify-between text-[8px]">
                        <span className="text-white font-medium truncate">{task.label}</span>
                        <span className={`w-1 h-1 rounded-full ${task.status === "Active" ? "bg-cyan-accent animate-ping" : "bg-emerald-500"}`} />
                      </div>
                      <span className="text-[7px] text-gray-600 font-mono">{task.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Monitor Stand */}
        <div className="w-16 h-12 bg-gradient-to-b from-white/10 to-transparent border-x border-white/5 mx-auto relative -mt-[1px]">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/20 rounded-full" />
        </div>

        {/* ================= DESK SURFACE OBJECTS ================= */}
        <div className="w-full flex items-end justify-between mt-4 px-4">
          
          {/* BusinessOS Engine hardware cube */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-24 h-24 relative group"
          >
            {/* Soft cyan pool glow underneath */}
            <div className="absolute -bottom-2 -left-2 w-28 h-28 bg-cyan-accent/20 rounded-full blur-xl group-hover:bg-cyan-accent/30 transition-all duration-300" />
            
            {/* Outer Box structure (pseudo-3D glass box) */}
            <div className="w-full h-full glass-panel rounded-xl flex items-center justify-center border-white/10 relative overflow-hidden group-hover:border-cyan-accent/30 transition-colors">
              <div className="absolute inset-0 bg-radial from-cyan-accent/5 to-transparent opacity-50" />
              
              {/* Compute heart */}
              <div className="w-10 h-10 rounded-lg bg-darkest border border-white/15 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,254,0.1)] relative">
                <Cpu className="w-5 h-5 text-gray-400 group-hover:text-cyan-accent transition-colors duration-300" />
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-cyan-accent animate-blinking-led" />
              </div>
              
              {/* Glowing middle band representing computational device line */}
              <div className="absolute bottom-4 left-0 right-0 h-[2px] bg-cyan-accent/40 shadow-[0_0_10px_rgba(0,242,254,0.5)] animate-pulse" />
            </div>
          </motion.div>

          {/* Standing Glass Engine Plate */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="relative w-44 h-28 glass-panel rounded-xl p-3 border-white/15 flex flex-col justify-between overflow-hidden shadow-2xl backdrop-blur-md"
          >
            {/* Ambient led strip glow */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-accent via-emerald-500 to-cyan-accent shadow-[0_-2px_15px_rgba(0,242,254,0.5)]" />
            
            <div className="flex items-center gap-1.5 text-[8px] tracking-wider text-gray-500 uppercase font-semibold">
              <Layers className="w-3 h-3 text-cyan-accent" />
              <span>BusinessOS Engine</span>
            </div>

            <div className="text-[10px] text-white font-mono leading-relaxed mt-2">
              <div className="flex items-center justify-between text-gray-400">
                <span>BUILD</span>
                <span className="text-cyan-accent">●</span>
              </div>
              <div className="flex items-center justify-between text-gray-400">
                <span>AUTOMATE</span>
                <span className="text-cyan-accent">●</span>
              </div>
              <div className="flex items-center justify-between text-gray-400">
                <span>SCALE</span>
                <span className="text-cyan-accent">●</span>
              </div>
            </div>
          </motion.div>

          {/* Keyboard & Mouse assembly */}
          <div className="flex items-end gap-3 opacity-60 hover:opacity-80 transition-opacity duration-300">
            {/* Keyboard */}
            <div className="w-32 h-8 glass-panel rounded-md p-1 border-white/5 flex flex-col justify-between">
              <div className="grid grid-cols-6 gap-[2px] h-full">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 rounded-[2px]" />
                ))}
              </div>
            </div>
            
            {/* Mouse */}
            <div className="w-6 h-10 glass-panel rounded-full border-white/10 relative">
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-[1px] h-3 bg-white/20" />
            </div>
          </div>

        </div>

      </div>

      {/* Accent Light Lamp (Right Side Cylinder) */}
      <div className="absolute bottom-[10%] right-[10%] w-8 h-40 flex flex-col justify-end items-center pointer-events-none opacity-80">
        <div className="w-5 h-36 bg-gradient-to-t from-cyan-accent/20 to-transparent border border-white/5 rounded-full relative flex items-center justify-center overflow-hidden">
          {/* Inner Light Core */}
          <div className="absolute bottom-0 w-1 bg-cyan-accent h-3/4 rounded-full shadow-[0_0_20px_rgba(0,242,254,0.6)] animate-pulse" />
        </div>
        <div className="w-8 h-2 bg-white/15 border border-white/10 rounded-sm" />
      </div>
    </div>
  );
}
