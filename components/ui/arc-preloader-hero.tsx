"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/sections/Hero";

interface ArcPreloaderHeroProps {
  skipIntro?: boolean;
}

const INTRO_WORDS = ["Websites.", "AI.", "Automation.", "CRM.", "BusinessOS."];

export default function ArcPreloaderHero({ skipIntro = false }: ArcPreloaderHeroProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [introStep, setIntroStep] = useState<"logo" | "words" | "reveal" | "complete">("logo");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showSkipButton, setShowSkipButton] = useState(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setTimeout(() => setReducedMotion(mediaQuery.matches), 0);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  useEffect(() => {
    // Check sessionStorage
    const hasSeenIntro = sessionStorage.getItem("businessos_intro_seen");
    if (hasSeenIntro || skipIntro || reducedMotion) {
      setTimeout(() => setIntroStep("complete"), 0);
      return;
    }

    // Show skip button after 2 seconds
    const skipButtonTimeout = setTimeout(() => {
      setShowSkipButton(true);
    }, 2000);

    // Phase 1: Logo fade-in and hold (1.8 seconds)
    const logoTimeout = setTimeout(() => {
      setIntroStep("words");
    }, 1800);

    return () => {
      clearTimeout(logoTimeout);
      clearTimeout(skipButtonTimeout);
    };
  }, [skipIntro, reducedMotion]);

  const handleComplete = () => {
    setIntroStep("reveal");
    sessionStorage.setItem("businessos_intro_seen", "true");
    window.dispatchEvent(new CustomEvent("businessos-intro-complete"));
  };

  useEffect(() => {
    if (introStep !== "words") return;

    // Word rotation: hold each for 900ms.
    // Total: 5 * 900ms = 4500ms
    if (currentWordIndex < INTRO_WORDS.length - 1) {
      const wordTimeout = setTimeout(() => {
        setCurrentWordIndex((prev) => prev + 1);
      }, 900);
      return () => clearTimeout(wordTimeout);
    } else {
      // Last word finished, wait 900ms then transition to reveal
      const finishTimeout = setTimeout(() => {
        handleComplete();
      }, 900);
      return () => clearTimeout(finishTimeout);
    }
  }, [introStep, currentWordIndex]);


  // Handle immediate load if reduced motion or already complete
  if (introStep === "complete") {
    return <Hero showImmediately={true} />;
  }

  // Cinematic easing curve for mechanical shutter feel
  const shutterEase = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="relative min-h-screen bg-black overflow-hidden select-none">
      {/* Underlying Hero */}
      <div className={`w-full h-full transition-opacity duration-1000 ${introStep === "reveal" ? "opacity-100" : "opacity-0"}`}>
        <Hero showImmediately={introStep === "reveal"} />
      </div>

      <AnimatePresence mode="wait">
        {introStep !== "reveal" && (
          <motion.div
            key="preloader-overlay"
            className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 pointer-events-auto"
            exit={{
              y: "-100%",
              transition: {
                duration: 1.5, // Cinematic reveal shutter opening (1.5 seconds)
                ease: shutterEase,
              },
            }}
          >
            {/* Logo and Word Animation Container */}
            <div className="flex flex-col items-center justify-center gap-6">
              {introStep === "logo" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-accent to-emerald-500 flex items-center justify-center p-[1px] shadow-[0_0_30px_rgba(0,242,254,0.3)]">
                    <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                      <span className="text-white font-extrabold text-xl tracking-tighter">B</span>
                    </div>
                  </div>
                  <span className="text-white font-bold tracking-wider text-2xl">
                    BUSINESS<span className="text-cyan-accent">OS</span>
                  </span>
                </motion.div>
              )}

              {introStep === "words" && (
                <div className="h-20 flex items-center justify-center overflow-hidden">
                  <motion.span
                    key={currentWordIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className={`text-4xl md:text-6xl font-extrabold tracking-tight ${
                      INTRO_WORDS[currentWordIndex] === "BusinessOS."
                        ? "bg-gradient-to-r from-cyan-accent to-emerald-400 bg-clip-text text-transparent"
                        : "text-white"
                    }`}
                  >
                    {INTRO_WORDS[currentWordIndex]}
                  </motion.span>
                </div>
              )}
            </div>

            {/* Redesigned bottom-right glass pill skip button */}
            <AnimatePresence>
              {showSkipButton && (
                <motion.button
                  key="skip-btn"
                  onClick={handleComplete}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.7, y: 0 }}
                  whileHover={{ opacity: 1, scale: 1.02 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="fixed bottom-8 right-8 px-6 py-3 text-[10px] font-bold tracking-widest text-gray-300 hover:text-cyan-accent uppercase border border-white/10 hover:border-cyan-accent/30 rounded-full bg-[#050607]/40 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(34,231,216,0.2)] transition-all duration-300 z-50 cursor-pointer pointer-events-auto"
                >
                  Skip Intro &rarr;
                </motion.button>
              )}
            </AnimatePresence>

            {/* Glowing Curved Bottom Shutter Edge */}
            <div className="absolute bottom-0 left-0 w-full h-[15vh] pointer-events-none overflow-visible">
              <svg
                viewBox="0 0 1440 120"
                fill="none"
                preserveAspectRatio="none"
                className="absolute bottom-0 w-full h-full"
              >
                <path
                  d="M0,0 Q720,100 1440,0 L1440,120 L0,120 Z"
                  fill="black"
                />
                <path
                  d="M0,0 Q720,100 1440,0"
                  stroke="url(#arcGlowGrad)"
                  strokeWidth="4"
                  className="filter drop-shadow-[0_0_15px_rgba(0,242,254,0.95)]"
                />
                <defs>
                  <linearGradient id="arcGlowGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(0, 242, 254, 0.2)" />
                    <stop offset="30%" stopColor="#00F2FE" />
                    <stop offset="50%" stopColor="#00DFD8" />
                    <stop offset="70%" stopColor="#00F2FE" />
                    <stop offset="100%" stopColor="rgba(0, 242, 254, 0.2)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
