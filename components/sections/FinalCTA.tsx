"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Link from "next/link";

const SOCIALS = [
  {
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    ),
    href: "https://twitter.com",
    label: "Twitter",
  },
  {
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
    href: "https://github.com",
    label: "GitHub",
  },
  {
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
];

const QUICK_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Process", href: "/process" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function FinalCTA() {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);

  const smoothX = useSpring(btnX, { stiffness: 150, damping: 15, mass: 0.6 });
  const smoothY = useSpring(btnY, { stiffness: 150, damping: 15, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!btnRef.current) return;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    btnX.set((e.clientX - centerX) * 0.35);
    btnY.set((e.clientY - centerY) * 0.35);
  };

  const handleMouseLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  return (
    <footer className="relative bg-[#050607] border-t border-white/8 pt-36 pb-16 overflow-hidden" id="contact">
      {/* Background radial glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[450px] h-[450px] rounded-full bg-cyan-accent/[0.02] blur-[120px] pointer-events-none" />

      {/* Subtle perspective floor grid in the background */}
      <div className="absolute inset-x-0 bottom-0 h-[280px] bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:35px_35px] [transform:perspective(500px)_rotateX(45deg)] opacity-30 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Main Grid: CTA Block & Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 pb-20 border-b border-white/8">
          
          {/* Left Block (7 columns): CTA Header & Contact Info */}
          <div className="lg:col-span-7 flex flex-col items-start gap-10">
            <div className="flex flex-col gap-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#22E7D8]">
                Get In Touch
              </span>
              <h2 className="text-[52px] sm:text-[68px] lg:text-[80px] font-black tracking-tight text-[#F8FAFC] leading-[1.02] max-w-2xl">
                Let&apos;s build your next system.
              </h2>
              <p className="text-lg lg:text-xl text-[#B9C6D2] max-w-xl leading-relaxed font-semibold">
                Schedule a diagnostic call to discover how custom websites, AI integration, and serverless automation workflows can optimize your overhead.
              </p>
            </div>

            {/* Magnetic CTA Button */}
            <motion.div style={{ x: smoothX, y: smoothY }}>
              <Link
                ref={btnRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                href="/contact"
                className="btn-tactile group relative inline-flex items-center justify-center px-8 py-5 text-xs font-bold uppercase tracking-widest text-black bg-gradient-to-r from-cyan-accent to-[#00DFC8] rounded-full cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book a Free Call
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>

            {/* Direct Contact info */}
            <div className="flex flex-col sm:flex-row gap-6 text-sm text-[#B9C6D2] font-semibold mt-4">
              <Link href="mailto:hello@businessos.com" className="flex items-center gap-2.5 hover:text-cyan-accent transition-colors">
                <Mail className="w-4 h-4 text-cyan-accent" />
                <span>hello@businessos.com</span>
              </Link>
              <Link href="tel:+15550192831" className="flex items-center gap-2.5 hover:text-cyan-accent transition-colors">
                <Phone className="w-4 h-4 text-cyan-accent" />
                <span>+1 (555) 019-2831</span>
              </Link>
            </div>
          </div>

          {/* Right Block (5 columns): Navigation Links & Social Connect */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8 lg:pl-12">
            
            {/* Quick Links Column */}
            <div className="flex flex-col gap-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#7D8B96] font-mono">Navigation</span>
              <div className="flex flex-col gap-3.5 text-xs font-bold text-[#B9C6D2]">
                {QUICK_LINKS.map((link) => (
                  <Link key={link.name} href={link.href} className="hover:text-cyan-accent transition-colors py-0.5 w-fit">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Socials Column */}
            <div className="flex flex-col gap-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#7D8B96] font-mono">Connect</span>
              <div className="flex flex-col gap-4">
                {SOCIALS.map((soc) => (
                  <Link key={soc.label} href={soc.href} target="_blank" className="flex items-center gap-3 text-xs font-bold text-[#B9C6D2] hover:text-cyan-accent transition-colors py-0.5 w-fit">
                    <soc.icon className="w-4 h-4 text-[#7D8B96] group-hover:text-cyan-accent" />
                    <span>{soc.label}</span>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Footer Bottom Metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 text-[10px] text-[#7D8B96] font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} BUSINESSOS LLC.</span>
            <span className="text-gray-700">|</span>
            <span>All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="#privacy" className="hover:text-cyan-accent transition-colors">Privacy Policy</Link>
            <span className="text-gray-700">●</span>
            <Link href="#terms" className="hover:text-cyan-accent transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
