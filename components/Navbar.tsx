"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Volume2, VolumeX } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Process", href: "/process" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync initial mute status from localStorage (but do not play yet)
  useEffect(() => {
    const isMuted = localStorage.getItem("businessos_audio_muted") === "true";
    setIsPlaying(!isMuted);
  }, []);

  // Custom audio fade helper for clean in/out volume curves and to handle fast clicking
  const fadeAudio = (targetVolume: number, duration = 2000) => {
    if (!audioRef.current) return;
    const audio = audioRef.current;

    if ((audio as any).fadeInterval) {
      clearInterval((audio as any).fadeInterval);
    }

    const steps = 30;
    const stepTime = duration / steps;
    const volumeDelta = (targetVolume - audio.volume) / steps;

    (audio as any).fadeInterval = setInterval(() => {
      let nextVolume = audio.volume + volumeDelta;
      if (volumeDelta > 0) {
        if (nextVolume >= targetVolume) {
          nextVolume = targetVolume;
          clearInterval((audio as any).fadeInterval);
        }
      } else {
        if (nextVolume <= targetVolume) {
          nextVolume = targetVolume;
          clearInterval((audio as any).fadeInterval);
          if (targetVolume === 0) {
            audio.pause();
          }
        }
      }
      audio.volume = nextVolume;
    }, stepTime);
  };

  const startAudio = () => {
    const isMuted = localStorage.getItem("businessos_audio_muted") === "true";
    if (isMuted) {
      setIsPlaying(false);
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/audio-placeholder.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0;
    }

    audioRef.current.play()
      .then(() => {
        setIsPlaying(true);
        fadeAudio(0.25, 2000); // 2 seconds fade in
      })
      .catch((e) => {
        console.log("Audio autoplay blocked by browser policy.", e);
        setIsPlaying(false);
      });
  };

  useEffect(() => {
    const handleIntroComplete = () => {
      startAudio();
    };

    window.addEventListener("businessos-intro-complete", handleIntroComplete);

    // If page is refreshed and intro was already completed, autoplay immediately after a short mount delay
    const hasSeenIntro = sessionStorage.getItem("businessos_intro_seen") === "true";
    if (hasSeenIntro) {
      const timer = setTimeout(() => {
        startAudio();
      }, 500);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("businessos-intro-complete", handleIntroComplete);
      };
    }

    return () => {
      window.removeEventListener("businessos-intro-complete", handleIntroComplete);
      if (audioRef.current) {
        if ((audioRef.current as any).fadeInterval) {
          clearInterval((audioRef.current as any).fadeInterval);
        }
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/audio-placeholder.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0;
    }

    if (isPlaying) {
      fadeAudio(0, 1000); // fade out over 1s
      setIsPlaying(false);
      localStorage.setItem("businessos_audio_muted", "true");
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          fadeAudio(0.25, 1000); // fade in over 1s
          localStorage.setItem("businessos_audio_muted", "false");
        })
        .catch(e => console.log("Audio playback blocked by browser.", e));
    }
  };

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50">
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={`rounded-full px-6 md:px-8 flex items-center justify-between border transition-all duration-350 ease-out ${
          isScrolled 
            ? "py-2 bg-[#050607]/85 border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.8),0_0_20px_rgba(33,230,216,0.02)] backdrop-blur-2xl" 
            : "py-3.5 bg-[#050607]/40 border-white/[0.04] backdrop-blur-md"
        }`}
      >
        {/* Logo with Cyan Glow */}
        <Link href="/" className={`flex items-center gap-2.5 group transition-transform duration-350 ${isScrolled ? "scale-95" : "scale-100"}`}>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-accent to-emerald-500 flex items-center justify-center p-[1px] shadow-[0_0_15px_rgba(33,230,216,0.15)] group-hover:shadow-[0_0_25px_rgba(33,230,216,0.35)] transition-shadow duration-300">
            <div className="w-full h-full bg-darkest rounded-[10px] flex items-center justify-center">
              <span className="text-white font-extrabold text-sm tracking-tighter">B</span>
            </div>
          </div>
          <span className="text-white font-bold tracking-wider text-sm md:text-base transition-colors group-hover:text-cyan-accent">
            BUSINESS<span className="text-cyan-accent">OS</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-xs font-bold uppercase tracking-wider py-1.5 transition-colors duration-300 group/nav ${
                  isActive ? "text-cyan-accent" : "text-gray-400 hover:text-white"
                }`}
              >
                <span>{link.name}</span>
                <span className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-cyan-accent origin-left transition-transform duration-300 ease-out ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
                }`} />
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA & Audio Controller */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={togglePlay}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-cyan-accent/40 text-gray-400 hover:text-cyan-accent transition-all duration-300 active:scale-95 cursor-pointer"
            title={isPlaying ? "Mute Ambient Sound" : "Play Ambient Sound"}
          >
            {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          
          <Link
            href="/contact"
            className="btn-tactile group relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-white/5 border border-white/10 rounded-full hover:border-cyan-accent/40 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Book a Call
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-cyan-accent" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </Link>
        </div>

        {/* Mobile Buttons */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-cyan-accent transition-colors cursor-pointer"
          >
            {isPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-20 left-0 right-0 glass-panel bg-[#050607]/95 rounded-3xl p-6 flex flex-col gap-5 border border-white/5 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-medium tracking-wide py-2 transition-colors border-b border-white/5 ${
                      isActive ? "text-cyan-accent font-bold" : "text-gray-300 hover:text-cyan-accent"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="btn-tactile w-full justify-center text-center group relative inline-flex items-center px-6 py-3 text-sm font-semibold uppercase tracking-wider text-black bg-cyan-accent rounded-full hover:bg-white"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Book a Call
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
