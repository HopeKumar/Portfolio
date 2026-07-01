"use client";

import React from "react";
import { Check, X } from "lucide-react";

const COMPARISON = [
  {
    feature: "Delivery Speed",
    agency: "3 - 6 Months",
    bos: "3 - 6 Weeks",
  },
  {
    feature: "Pricing Model",
    agency: "Hourly rates & scope-creep costs",
    bos: "One transparent flat fee",
  },
  {
    feature: "AI Integration",
    agency: "Rarely supported or outsourced",
    bos: "Native, custom-trained LLM pipelines",
  },
  {
    feature: "Communication",
    agency: "Slow account managers & email chains",
    bos: "Direct access to lead software engineers",
  },
  {
    feature: "Code Quality",
    agency: "Outdated templates & legacy spaghetti",
    bos: "Modern Next.js serverless architecture",
  },
];

export default function WhyBusinessOS() {
  return (
    <section className="py-36 bg-[#0B1014] relative overflow-hidden scroll-reveal" id="about">
      {/* Background ambient lighting (Static) */}
      <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-[#0fb7c4]/[0.01] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-24 max-w-2xl">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
            The Difference
          </span>
          <h2 className="text-[52px] md:text-[64px] font-black tracking-tight text-[#F8FAFC] leading-none">
            Why BusinessOS
          </h2>
          <p className="text-lg md:text-xl text-[#B9C6D2] font-semibold leading-relaxed mt-4">
            We are not an agency. We are software engineers building high-efficiency architectures designed to replace manual overhead.
          </p>
        </div>

        {/* Interactive Grid Table */}
        <div className="w-full rounded-[24px] border border-white/8 bg-[#141B21] overflow-hidden p-2 shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
          <div className="min-w-[620px] overflow-x-auto">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 border-b border-white/8 bg-[#10161B]/50 p-5 text-[11px] font-extrabold uppercase tracking-widest text-[#7D8B96]">
              <div className="col-span-4">Criteria</div>
              <div className="col-span-4 text-red-400">Traditional Agency</div>
              <div className="col-span-4 text-[#22E7D8]">BusinessOS</div>
            </div>

            {/* Table Body Rows */}
            <div className="flex flex-col">
              {COMPARISON.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-4 p-5 items-center border-b border-white/8 last:border-0 hover:bg-[#10161B]/60 transition-all duration-300 relative group cursor-pointer"
                >
                  {/* Criteria label */}
                  <div className="col-span-4 text-[14px] font-extrabold text-[#F8FAFC] leading-relaxed group-hover:text-[#22E7D8] transition-colors duration-300">
                    {row.feature}
                  </div>

                  {/* Agency column */}
                  <div className="col-span-4 flex items-center gap-3.5 text-[14px] text-[#B9C6D2] leading-relaxed font-semibold">
                    <div className="shrink-0 p-0.5 rounded bg-red-500/10 border border-red-500/15 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                      <X className="w-3.5 h-3.5 text-red-500" />
                    </div>
                    <span>{row.agency}</span>
                  </div>

                  {/* BusinessOS column */}
                  <div className="col-span-4 flex items-center gap-3.5 text-[14px] text-[#B9C6D2] leading-relaxed">
                    <div className="shrink-0 p-0.5 rounded bg-[#22E7D8]/15 border border-[#22E7D8]/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 group-hover:shadow-[0_0_10px_rgba(34,231,216,0.35)]">
                      <Check className="w-3.5 h-3.5 text-[#22E7D8]" />
                    </div>
                    <span className="font-extrabold text-white">{row.bos}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
