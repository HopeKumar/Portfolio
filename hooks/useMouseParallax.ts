"use client";

import { useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function useMouseParallax(strengthX = 15, strengthY = 15) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 90, damping: 22, mass: 0.4 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Normalise mouse position between -0.5 and 0.5
      const mouseX = (e.clientX / innerWidth) - 0.5;
      const mouseY = (e.clientY / innerHeight) - 0.5;
      
      x.set(mouseX * strengthX);
      y.set(mouseY * strengthY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y, strengthX, strengthY]);

  return { x: smoothX, y: smoothY };
}
