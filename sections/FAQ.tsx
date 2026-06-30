"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "How fast can you deliver my website or system?",
    a: "Our typical delivery timeline is 3 to 6 weeks depending on scale. Since we use pre-engineered premium layout components, we eliminate typical agency delays and launch rapidly.",
  },
  {
    q: "Do we get direct developer communication?",
    a: "Yes. We operate as software engineers, not account managers. You will have direct access to the engineers writing your code for immediate loops and updates.",
  },
  {
    q: "Is there a monthly recurring support fee?",
    a: "No. We quote a single, transparent flat fee for the build. Post-launch support packages are optional and billed transparently based on your maintenance needs.",
  },
  {
    q: "How do your AI assistants integrate into our workflow?",
    a: "We train models using your data, then connect them directly into your database or CRM via secure API layers. They work out of the box with zero system conflicts.",
  },
];

function FAQItem({ faq, idx, isOpen, onToggle }: { faq: typeof FAQS[0]; idx: number; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-[#141B21] ${
        isOpen ? "border-[#22E7D8]/20 shadow-[0_0_30px_rgba(34,231,216,0.03)]" : "border-white/8 hover:border-white/12"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
      >
        <span className="text-base font-extrabold text-[#F8FAFC] pr-4 transition-colors duration-300">
          {faq.q}
        </span>
        <motion.div
          animate={{
            rotate: isOpen ? 180 : 0,
            color: isOpen ? "#22E7D8" : "#7D8B96",
          }}
          transition={{ duration: 0.3 }}
          className="shrink-0"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6 text-[15px] md:text-[16px] text-[#B9C6D2] leading-relaxed border-t border-white/[0.03] pt-4 font-semibold">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-36 bg-[#0B1014] border-y border-white/8 relative" id="faq">
      <div className="absolute inset-0 bg-radial from-cyan-accent/[0.01] via-transparent to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-20 text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
            FAQ
          </span>
          <h2 className="text-[52px] md:text-[64px] font-black tracking-tight text-[#F8FAFC] leading-none">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-5">
          {FAQS.map((faq, idx) => (
            <FAQItem
              key={idx}
              faq={faq}
              idx={idx}
              isOpen={openIndex === idx}
              onToggle={() => toggleFAQ(idx)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
