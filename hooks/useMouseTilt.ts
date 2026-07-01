"use client";

import { useMotionValue, useSpring } from "framer-motion";
import React, { useRef } from "react";

export function useMouseTilt(maxTilt = 2) {
  const ref = useRef<HTMLDivElement>(null);
  
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glowOpacity = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);
  const smoothGlowX = useSpring(glowX, springConfig);
  const smoothGlowY = useSpring(glowY, springConfig);
  const smoothGlowOpacity = useSpring(glowOpacity, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Position relative to card center (-0.5 to 0.5)
    const relX = (e.clientX - rect.left) / width - 0.5;
    const relY = (e.clientY - rect.top) / height - 0.5;
    
    // Calculate rotation angles
    rotateX.set(-relY * maxTilt);
    rotateY.set(relX * maxTilt);
    
    // Calculate glow position
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
    glowOpacity.set(0.12); // subtle glow opacity
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glowOpacity.set(0);
  };

  return {
    ref,
    rotateX: smoothRotateX,
    rotateY: smoothRotateY,
    glowX: smoothGlowX,
    glowY: smoothGlowY,
    glowOpacity: smoothGlowOpacity,
    handleMouseMove,
    handleMouseLeave,
  };
}
