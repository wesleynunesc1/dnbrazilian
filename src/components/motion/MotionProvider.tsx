"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { EASE_LUXURY } from "@/lib/motion/presets";

interface MotionProviderProps {
  children: React.ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ ease: EASE_LUXURY, duration: 0.55 }}
    >
      {children}
    </MotionConfig>
  );
}
