"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ClipRevealImage } from "@/components/motion/ClipRevealImage";
import { useDesktopMotion } from "@/components/motion/useDesktopMotion";
import {
  VIEWPORT_ONCE,
  fadeUpVariants,
  followThroughBadgeVariants,
  goldRuleVariants,
  staggerContainer,
} from "@/lib/motion/presets";

export function BrazilianStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktopMotion = useDesktopMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Opposite-layer depth for subtle editorial follow-through
  const badgeParallaxY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-24 py-16 md:py-24 bg-[#100F0E] relative border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Left Photographic Asset: Brazilian Flag & Feijoada */}
          <div className="w-full lg:w-1/2 shrink-0 relative">
            <ClipRevealImage
              parallax
              parallaxRange={22}
              className="relative aspect-[16/10] sm:aspect-[16/9] lg:h-[460px] w-full rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.08] shadow-xl"
            >
              <Image
                src="/assets/dn/05_brazilian_story/brazilian-flag-feijoada-wide.webp"
                alt="Brazilian culinary heritage with feijoada"
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 600px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </ClipRevealImage>

            {/* Subtle editorial badge with follow-through & independent parallax layer */}
            <motion.div
              style={isDesktopMotion ? { y: badgeParallaxY } : undefined}
              className="hidden sm:block absolute -bottom-4 right-4 will-change-transform"
            >
              <motion.div
                variants={followThroughBadgeVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="flex bg-[#161413] border border-white/10 rounded-xl p-3 shadow-lg items-center gap-3"
              >
                <div className="relative w-5 h-5 shrink-0">
                  <Image
                    src="/assets/dn/07_icons/gold/icon-chef-hat-gold.webp"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#E7B847] font-semibold">
                    Heritage & Passion
                  </span>
                  <span className="text-[11px] text-[#F3EEE5]/70">
                    Buzzards Bay, MA
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Editorial Story Text */}
          <motion.div
            variants={staggerContainer(0.09, 0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="w-full lg:w-1/2 space-y-4 md:space-y-6"
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold tracking-[0.2em] text-[#E7B847]/90 uppercase"
            >
              OUR BRAZILIAN STORY
            </motion.p>

            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-[30px] sm:text-4xl lg:text-5xl text-[#FFFFFF] font-normal leading-[1.18]"
            >
              More Than Food, <br />
              It&apos;s <span className="text-[#E7B847] italic">Our Culture.</span>
            </motion.h2>

            <motion.div
              variants={goldRuleVariants}
              className="w-12 h-[1.5px] bg-[#E7B847]/70 origin-left"
            />

            <motion.p
              variants={fadeUpVariants}
              className="text-[#F3EEE5]/85 text-sm sm:text-base font-light leading-relaxed"
            >
              D&N Brazilian Cuisine celebrates the rich flavors and warm hospitality of Brazil, bringing authentic culinary experiences to Buzzards Bay.
            </motion.p>

            <motion.p
              variants={fadeUpVariants}
              className="text-[#F3EEE5]/65 text-xs sm:text-sm leading-relaxed font-light"
            >
              Every recipe is prepared with care, honoring Brazilian gastronomic traditions — from signature cuts of grilled picanha to comforting feijoada, handcrafted street snacks, and homemade desserts.
            </motion.p>

            <motion.div
              variants={staggerContainer(0.1, 0.05)}
              className="pt-2 grid grid-cols-2 gap-4 border-t border-white/[0.08] text-left"
            >
              <motion.div variants={fadeUpVariants}>
                <span className="block font-serif text-xl sm:text-2xl text-[#E7B847] font-bold">
                  100%
                </span>
                <span className="text-[11px] text-[#F3EEE5]/70 uppercase tracking-wider">
                  Authentic Recipes
                </span>
              </motion.div>
              <motion.div variants={fadeUpVariants}>
                <span className="block font-serif text-xl sm:text-2xl text-[#E7B847] font-bold">
                  Fresh
                </span>
                <span className="text-[11px] text-[#F3EEE5]/70 uppercase tracking-wider">
                  Quality Ingredients
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
