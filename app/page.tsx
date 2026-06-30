"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import ArcPreloaderHero from "@/components/ui/arc-preloader-hero";
import { ArrowRight, Code, Sparkles, Cpu, ShieldCheck, TrendingUp, HelpCircle } from "lucide-react";
import Link from "next/link";

const OVERVIEW_CAPABILITIES = [
  {
    icon: Code,
    title: "Custom Software",
    description: "Premium web platforms built with serverless architectures designed to handle complex logic rules.",
  },
  {
    icon: Sparkles,
    title: "AI Agents",
    description: "Custom-trained LLM models and retrieval routers that automate incoming leads and support pipelines.",
  },
  {
    icon: Cpu,
    title: "Business Automation",
    description: "Event-driven workflow engines that sync your CRM, bookkeeping, and team notifications seamlessly.",
  },
];

const PORTFOLIO_TEASER = [
  {
    title: "Bose Systems Automation",
    impact: "160 hours/mo saved",
    desc: "Automated HNW client intake portal",
  },
  {
    title: "Sennheiser Intake Portal",
    impact: "+300% Booking Rate",
    desc: "Self-healing AI routing scheduler",
  },
];

const MINI_FAQ = [
  {
    q: "How fast do you deliver systems?",
    a: "Core features are typically live within 3 to 6 weeks, built on clean Next.js serverless architectures."
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes. Every project includes 2 to 4 weeks of dedicated engineering optimization and Slack support."
  },
  {
    q: "Who owns the code?",
    a: "You do. 100% intellectual property ownership is transferred to your company upon project completion."
  }
];

function ScrollReveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const { scrollY } = useScroll();

  // Smooth scroll transformations for immersive transitions
  const opacity = useTransform(scrollY, [0, 450], [1, 0.4]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.94]);
  const y = useTransform(scrollY, [0, 600], [0, -40]);

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden">
      {/* Background Volumetric Fog Ring */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.06] blur-[120px] pointer-events-none z-0" />
      
      <Navbar />
      
      <main className="w-full relative z-10">
        <motion.div style={{ opacity, scale, y }} className="origin-top w-full">
          <ArcPreloaderHero />
        </motion.div>

        {/* 2. Capabilities Section */}
        <ScrollReveal>
          <section className="py-24 bg-[#0B1014] border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
                <div className="flex flex-col gap-3 max-w-xl">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
                    Capabilities
                  </span>
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                    What we can build.
                  </h2>
                </div>
                <Link 
                  href="/services" 
                  className="btn-tactile group relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full"
                >
                  View All Capabilities &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {OVERVIEW_CAPABILITIES.map((cap, idx) => {
                  const Icon = cap.icon;
                  return (
                    <div key={idx} className="bg-[#141B21] border border-white/8 rounded-2xl p-8 flex flex-col gap-5 hover:border-cyan-accent/20 transition-all duration-300">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-cyan-accent">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-white tracking-tight">{cap.title}</h3>
                        <p className="text-sm text-[#B9C6D2] leading-relaxed mt-1">{cap.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 3. Portfolio Showcase Section */}
        <ScrollReveal>
          <section className="py-24 max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
              <div className="flex flex-col gap-3 max-w-xl">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
                  Case Studies
                </span>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                  Selected client outcomes.
                </h2>
              </div>
              <Link 
                href="/work" 
                className="group flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-accent hover:text-white transition-colors"
              >
                Explore Our Portfolio
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PORTFOLIO_TEASER.map((proj, idx) => (
                <div key={idx} className="bg-[#141B21] border border-white/8 rounded-3xl p-8 flex flex-col justify-between min-h-[220px] hover:border-cyan-accent/20 transition-all duration-300">
                  <div className="flex flex-col gap-3">
                    <span className="text-[9px] font-extrabold text-cyan-accent uppercase tracking-widest bg-cyan-accent/15 px-3 py-1 rounded-full w-fit">
                      {proj.impact}
                    </span>
                    <h3 className="text-2xl font-black tracking-tight text-white mt-1">{proj.title}</h3>
                    <p className="text-sm text-[#B9C6D2] leading-relaxed">{proj.desc}</p>
                  </div>
                  <Link href="/work" className="text-xs font-bold text-white hover:text-cyan-accent mt-6 transition-colors flex items-center gap-1.5">
                    Read Case Study &rarr;
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* 4. Process Teaser */}
        <ScrollReveal>
          <section className="py-24 bg-[#0B1014] border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col gap-3 max-w-lg">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
                  Our Method
                </span>
                <h2 className="text-3xl font-black text-white tracking-tight leading-none">
                  Discover → Strategy → Deploy.
                </h2>
                <p className="text-sm text-[#B9C6D2] leading-relaxed mt-1">
                  We follow a rigorous, transparent workflow to ensure your platform is designed, programmed, automated, and launched successfully.
                </p>
              </div>
              <Link 
                href="/process" 
                className="btn-tactile group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full shrink-0"
              >
                See How We Work &rarr;
              </Link>
            </div>
          </section>
        </ScrollReveal>

        {/* 5. Pricing Teaser */}
        <ScrollReveal>
          <section className="py-24 max-w-7xl mx-auto px-6 md:px-8">
            <div className="bg-[#141B21] border border-white/8 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col gap-3 max-w-md">
                <h3 className="text-2xl font-black text-white">Transparent, fixed budgeting.</h3>
                <p className="text-xs text-[#B9C6D2] leading-relaxed">
                  We work with fixed scopes and flat budgets. Review our standard plans for business automation, platforms, or custom AI development.
                </p>
              </div>
              <Link 
                href="/pricing" 
                className="btn-tactile group relative inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black bg-cyan-accent hover:bg-white rounded-full shrink-0 font-bold"
              >
                Compare Packages
              </Link>
            </div>
          </section>
        </ScrollReveal>

        {/* 6. Mini FAQ */}
        <ScrollReveal>
          <section className="py-24 bg-[#0B1014] border-t border-white/5">
            <div className="max-w-4xl mx-auto px-6 md:px-8">
              <div className="text-center mb-16">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent">
                  FAQ
                </span>
                <h2 className="text-3xl font-black text-white mt-3">Common Questions</h2>
              </div>

              <div className="flex flex-col gap-6">
                {MINI_FAQ.map((item, idx) => (
                  <div key={idx} className="bg-[#141B21] border border-white/8 rounded-2xl p-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 text-cyan-accent font-bold">
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      <h3 className="text-sm font-extrabold text-white">{item.q}</h3>
                    </div>
                    <p className="text-xs text-[#B9C6D2] leading-relaxed pl-6">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 7. Final Call to Action */}
        <ScrollReveal>
          <section className="py-24 max-w-7xl mx-auto px-6 md:px-8 border-t border-white/5 text-center flex flex-col items-center">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-accent mb-4">
              Start Today
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none mb-6 max-w-2xl">
              Get your custom system in weeks.
            </h2>
            <p className="text-sm text-[#B9C6D2] max-w-md leading-relaxed mb-8">
              Schedule a diagnostic strategy session to solve your operational bottlenecks today.
            </p>
            <Link 
              href="/contact" 
              className="btn-tactile group relative inline-flex items-center justify-center px-8 py-4 text-xs font-bold uppercase tracking-widest text-black bg-gradient-to-r from-cyan-accent to-[#00DFC8] rounded-full"
            >
              Book a Free Consultation
            </Link>
          </section>
        </ScrollReveal>

        {/* Footer Quick Links & Info */}
        <footer className="bg-darkest border-t border-white/5 py-12 text-center text-[10px] text-gray-500 uppercase font-bold tracking-widest">
          <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <span>© {new Date().getFullYear()} BusinessOS LLC. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link href="/services" className="hover:text-cyan-accent">Services</Link>
              <span>•</span>
              <Link href="/work" className="hover:text-cyan-accent">Work</Link>
              <span>•</span>
              <Link href="/about" className="hover:text-cyan-accent">About</Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-cyan-accent">Contact</Link>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
