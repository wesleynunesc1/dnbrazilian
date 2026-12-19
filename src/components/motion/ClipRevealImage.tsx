"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { EASE_CLIP, VIEWPORT_ONCE } from "@/lib/motion/presets";
import { useDesktopMotion } from "./useDesktopMotion";

interface ClipRevealImageProps {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
  parallaxRange?: number;
}

/**
 * Revelação progressiva por clip-path combinada com parallax suave em desktop.
 * Preserva exatamente o aspect-ratio do container para zero layout shift (CLS = 0).
 */
export function ClipRevealImage({
  children,
  className = "",
  parallax = true,
  parallaxRange = 22,
}: ClipRevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isDesktopMotion = useDesktopMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [-parallaxRange, parallaxRange]
  );

  const enableParallax = parallax && isDesktopMotion;

  return (
    <motion.div
      ref={containerRef}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : {
              clipPath: "inset(8% 0% 8% 0% round 16px)",
              opacity: 0.85,
            }
      }
      whileInView={
        prefersReduced
          ? { opacity: 1 }
          : {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              opacity: 1,
            }
      }
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, ease: EASE_CLIP }}
      className={className}
    >
      <motion.div
        style={enableParallax ? { y: parallaxY } : undefined}
        initial={prefersReduced ? false : { scale: enableParallax ? 1.12 : 1.07 }}
        whileInView={{ scale: enableParallax ? 1.08 : 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 1.05, ease: EASE_CLIP }}
        className="relative w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
