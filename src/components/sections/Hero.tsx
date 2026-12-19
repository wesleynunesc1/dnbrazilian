"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/lib/config/site";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useDesktopMotion } from "@/components/motion/useDesktopMotion";
import {
  EASE_CLIP,
  EASE_LUXURY,
  goldRuleVariants,
} from "@/lib/motion/presets";

const heroLineVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: EASE_LUXURY,
    },
  }),
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isDesktopMotion = useDesktopMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[540px] sm:min-h-[560px] md:min-h-[540px] lg:min-h-[560px] xl:min-h-[580px] flex items-center justify-center overflow-hidden bg-[#100F0E]"
    >
      {/* Background Image Container — LCP-safe: always starts at opacity: 1 */}
      <div className="absolute inset-0 md:inset-y-0 md:right-0 md:left-auto md:w-[64%] lg:w-[62%] xl:w-[60%] z-0 overflow-hidden">
        <motion.div
          style={
            isDesktopMotion
              ? { y: parallaxY, scale: parallaxScale }
              : undefined
          }
          className="relative w-full h-full will-change-transform"
        >
          <motion.div
            initial={prefersReduced ? false : { scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: EASE_CLIP }}
            className="relative w-full h-full will-change-transform"
          >
            <Image
              src="/assets/dn/02_hero/hero-picanha-desktop-1920x760.webp"
              alt="Authentic Brazilian Picanha"
              fill
              priority
              quality={90}
              sizes="(max-width: 767px) 100vw, 64vw"
              className="object-cover object-[76%_center] sm:object-[72%_center] md:object-[64%_55%] lg:object-[60%_55%]"
            />
          </motion.div>
        </motion.div>

        {/* Subtle unveiling sheen (does not hide LCP image) */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: EASE_CLIP }}
            className="pointer-events-none absolute inset-0 bg-[#100F0E]"
          />
        )}

        {/* Mobile Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100F0E] via-[#100F0E]/82 to-[#100F0E]/45 md:hidden" />

        {/* Desktop Feather Overlays: left seam blend, top navbar clarity, bottom transition */}
        <div className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-r from-[#100F0E] via-[#100F0E]/70 via-35% to-transparent" />
        <div className="pointer-events-none hidden md:block absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#100F0E]/85 via-[#100F0E]/15 to-transparent" />
        <div className="pointer-events-none hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#100F0E] via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-6 lg:px-8 pt-28 pb-14 md:pt-32 md:pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-lg lg:max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <motion.span
              variants={goldRuleVariants}
              initial={prefersReduced ? "visible" : "hidden"}
              animate="visible"
              transition={{ delay: 0.05, duration: 0.65, ease: EASE_CLIP }}
              className="h-[1px] w-6 bg-[#E7B847] origin-left"
            />
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_LUXURY }}
              className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#E7B847] uppercase"
            >
              AUTHENTIC BRAZILIAN FLAVORS
            </motion.span>
          </div>

          {/* Headline — sequential line stagger */}
          <h1 className="font-serif text-[34px] sm:text-5xl lg:text-6xl text-[#FFFFFF] font-normal leading-[1.12] mb-4 md:mb-6">
            <motion.span
              custom={0.14}
              variants={heroLineVariants}
              initial={prefersReduced ? "visible" : "hidden"}
              animate="visible"
              className="inline-block will-change-transform"
            >
              A Taste of Brazil,
            </motion.span>{" "}
            <br />
            <motion.span
              custom={0.22}
              variants={heroLineVariants}
              initial={prefersReduced ? "visible" : "hidden"}
              animate="visible"
              className="inline-block will-change-transform"
            >
              Right Here in
            </motion.span>{" "}
            <br />
            <motion.span
              custom={0.3}
              variants={heroLineVariants}
              initial={prefersReduced ? "visible" : "hidden"}
              animate="visible"
              className="inline-block text-[#E7B847] italic font-serif will-change-transform"
            >
              Buzzards Bay.
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.38, ease: EASE_LUXURY }}
            className="text-[14px] sm:text-base md:text-lg text-[#F3EEE5]/85 font-light leading-relaxed mb-6 md:mb-8 max-w-md"
          >
            Flavorful dishes, fresh ingredients and the warm hospitality of Brazilian cuisine.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46, ease: EASE_LUXURY }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            {/* Primary Order Online CTA -> Toast Online Ordering */}
            <MagneticButton className="w-full sm:w-auto">
              <a
                href={siteConfig.orderOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] font-semibold text-xs sm:text-sm tracking-wider uppercase px-7 py-3.5 sm:py-4 rounded-xl sm:rounded-full shadow-md hover:shadow-[0_10px_28px_rgba(231,184,71,0.25)] transition-all duration-200"
              >
                <div className="relative w-4 h-4 shrink-0">
                  <Image
                    src="/assets/dn/07_icons/ink/icon-fork-spoon-ink.webp"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
                <span>Order Online</span>
              </a>
            </MagneticButton>

            {/* Secondary Explore Menu CTA */}
            <MagneticButton className="w-full sm:w-auto">
              <Link
                href="/menu"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#E7B847] hover:bg-white/5 text-[#F3EEE5] hover:text-[#E7B847] font-medium text-xs sm:text-sm tracking-wider uppercase px-6 py-3.5 sm:py-4 rounded-xl sm:rounded-full transition-all duration-200"
              >
                <span>Explore Menu</span>
                <div className="relative w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                  <Image
                    src="/assets/dn/07_icons/white/icon-arrow-right-white.webp"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
