"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import ArcPreloaderHero from "@/components/ui/arc-preloader-hero";
import LazySection from "@/components/sections/LazySection";
import Link from "next/link";

// Dynamically import all sections below the fold
const CapabilitiesSection = dynamic(() => import("@/components/sections/CapabilitiesSection"), {
  ssr: false,
  loading: () => <div className="h-96 bg-darkest" />,
});

const WhyBusinessOS = dynamic(() => import("@/components/sections/WhyBusinessOS"), {
  ssr: false,
  loading: () => <div className="h-96 bg-darkest" />,
});

const PortfolioShowcaseSection = dynamic(() => import("@/components/sections/PortfolioShowcaseSection"), {
  ssr: false,
  loading: () => <div className="h-96 bg-darkest" />,
});

const ProcessTeaserSection = dynamic(() => import("@/components/sections/ProcessTeaserSection"), {
  ssr: false,
  loading: () => <div className="h-48 bg-darkest" />,
});

const PricingTeaserSection = dynamic(() => import("@/components/sections/PricingTeaserSection"), {
  ssr: false,
  loading: () => <div className="h-64 bg-darkest" />,
});

const MiniFAQSection = dynamic(() => import("@/components/sections/MiniFAQSection"), {
  ssr: false,
  loading: () => <div className="h-96 bg-darkest" />,
});

const FinalCTASection = dynamic(() => import("@/components/sections/FinalCTASection"), {
  ssr: false,
  loading: () => <div className="h-96 bg-darkest" />,
});

export default function Home() {
  useEffect(() => {
    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return;
    }

    // Set up high-performance global Intersection Observer for Scroll Reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
            observer.unobserve(entry.target); // Animate once only
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before element is fully in view
      }
    );

    // Watch all elements with scroll-reveal class
    const observeElements = () => {
      document.querySelectorAll(".scroll-reveal").forEach((el) => {
        observer.observe(el);
      });
    };

    observeElements();

    // Since sections are dynamically loaded, we re-observe when DOM might change
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-darkest text-white selection:bg-cyan-accent/20 overflow-x-hidden">
      {/* Background Volumetric Fog Ring (Static) */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_top,_var(--color-cyan-accent)_0.01%,_transparent_55%)] opacity-[0.05] blur-[120px] pointer-events-none z-0" />
      
      <Navbar />
      
      <main className="w-full relative z-10">
        <div className="origin-top w-full">
          <ArcPreloaderHero />
        </div>

        {/* 2. Capabilities Section */}
        <LazySection height="500px">
          <CapabilitiesSection />
        </LazySection>

        {/* Why BusinessOS Section */}
        <LazySection height="600px">
          <WhyBusinessOS />
        </LazySection>

        {/* 3. Portfolio Showcase Section */}
        <LazySection height="500px">
          <PortfolioShowcaseSection />
        </LazySection>

        {/* 4. Process Teaser */}
        <LazySection height="250px">
          <ProcessTeaserSection />
        </LazySection>

        {/* 5. Pricing Teaser */}
        <LazySection height="280px">
          <PricingTeaserSection />
        </LazySection>

        {/* 6. Mini FAQ */}
        <LazySection height="550px">
          <MiniFAQSection />
        </LazySection>

        {/* 7. Final Call to Action */}
        <LazySection height="450px">
          <FinalCTASection />
        </LazySection>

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
