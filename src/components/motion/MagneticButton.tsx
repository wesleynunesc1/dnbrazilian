"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  SPRING_MAGNETIC,
  buttonHoverLift,
  buttonTapSquash,
} from "@/lib/motion/presets";
import { useDesktopMotion } from "./useDesktopMotion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

/**
 * Botão magnético sutil (Fitts's Law: área externa permanece estável,
 * apenas o elemento visual acompanha levemente o cursor em desktop).
 * Combina Rubber Banding no retorno, Anticipation no hover e Squash & Stretch no clique.
 */
export function MagneticButton({
  children,
  className = "inline-block",
  strength = 0.18,
  maxOffset = 6,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktopMotion = useDesktopMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, SPRING_MAGNETIC);
  const springY = useSpring(rawY, SPRING_MAGNETIC);

  const maxY = maxOffset * 0.7;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktopMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (event.clientX - centerX) * strength;
    const deltaY = (event.clientY - centerY) * strength;

    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, deltaX)));
    rawY.set(Math.max(-maxY, Math.min(maxY, deltaY)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <motion.div
        style={isDesktopMotion ? { x: springX, y: springY } : undefined}
        whileHover={buttonHoverLift}
        whileTap={buttonTapSquash}
        className="w-full h-full flex items-center justify-center will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
