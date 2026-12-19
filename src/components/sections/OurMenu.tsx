"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MENU_CATEGORIES } from "@/lib/config/site";
import {
  EASE_SNAP,
  VIEWPORT_EAGER,
  VIEWPORT_ONCE,
  cardRevealVariants,
  fadeUpVariants,
  goldRuleVariants,
  staggerContainer,
} from "@/lib/motion/presets";

const FEATURED_CATEGORY_IDS = [
  "brazilian-plates",
  "sizzling-platters",
  "brazilian-burgers",
  "desserts",
] as const;

export function OurMenu() {
  // Display 4 distinct curated categories in a balanced 2x2 grid
  const primaryCategories = FEATURED_CATEGORY_IDS.map((id) =>
    MENU_CATEGORIES.find((cat) => cat.id === id)
  ).filter((cat): cat is (typeof MENU_CATEGORIES)[number] => Boolean(cat?.image));

  return (
    <section className="py-14 md:py-20 bg-[#100F0E] relative overflow-hidden border-t border-white/5">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
          {/* Left Editorial Header */}
          <motion.div
            variants={staggerContainer(0.08, 0.02)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-4 space-y-3 md:space-y-4"
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold tracking-[0.2em] text-[#E7B847]/90 uppercase"
            >
              EXPLORE BY CATEGORY
            </motion.p>

            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-[32px] sm:text-4xl lg:text-5xl text-[#FFFFFF] font-normal leading-[1.15]"
            >
              Our <span className="text-[#E7B847] italic">Menu</span>
            </motion.h2>

            <motion.div
              variants={goldRuleVariants}
              className="w-10 h-[1.5px] bg-[#E7B847]/70 origin-left"
            />

            <motion.p
              variants={fadeUpVariants}
              className="text-[#F3EEE5]/70 text-sm sm:text-base leading-relaxed max-w-sm font-light"
            >
              From sizzled Brazilian plates to handcrafted burgers, crispy wings, comforting soups and sweet desserts.
            </motion.p>

            <motion.div variants={fadeUpVariants} className="pt-2 hidden lg:block">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#E7B847] hover:text-[#F3CE70] group transition-colors"
              >
                <span>View Full Menu</span>
                <div className="relative w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1">
                  <Image
                    src="/assets/dn/07_icons/gold/icon-arrow-right-gold.webp"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Category Cards (Balanced 2x2 Grid) */}
          <motion.div
            variants={staggerContainer(0.065, 0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_EAGER}
            className="lg:col-span-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:gap-6"
          >
            {primaryCategories.map((cat) => (
              <motion.div
                key={cat.id}
                variants={cardRevealVariants}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25, ease: EASE_SNAP },
                }}
                whileTap={{ scale: 0.985 }}
                className="will-change-transform"
              >
                <Link
                  href={`/menu?category=${cat.id}`}
                  className="group block relative h-[185px] sm:h-[245px] md:h-[265px] lg:h-[275px] rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.08] hover:border-[#E7B847]/50 shadow-md hover:shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-all duration-300"
                >
                  {/* Category Photo */}
                  {cat.image && (
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 300px, 350px"
                      className="object-cover img-luxury-zoom group-hover:scale-[1.06]"
                    />
                  )}

                  {/* Clean Solid-feel Gradient Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100F0E] via-[#100F0E]/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80" />

                  {/* Card Content */}
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex items-end justify-between z-10">
                    <div className="space-y-0.5 sm:space-y-1">
                      {cat.iconGold && (
                        <div className="relative w-4 h-4 sm:w-5 sm:h-5 mb-1 opacity-90 transition-transform duration-300 group-hover:-translate-y-0.5">
                          <Image
                            src={cat.iconGold}
                            alt=""
                            fill
                            className="object-contain"
                          />
                        </div>
                      )}
                      <h3 className="font-serif text-[16px] sm:text-2xl text-[#FFFFFF] font-normal leading-tight group-hover:text-[#E7B847] transition-colors duration-200">
                        {cat.name}
                      </h3>
                      <p className="hidden sm:block text-xs text-[#F3EEE5]/70 line-clamp-1 font-light">
                        {cat.tagline}
                      </p>
                    </div>

                    {/* Minimalist Arrow Indicator */}
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-black/40 border border-white/20 flex items-center justify-center shrink-0 group-hover:border-[#E7B847] group-hover:bg-[#E7B847] group-hover:translate-x-0.5 transition-all duration-300">
                      <div className="relative w-2.5 h-2.5 sm:w-3 sm:h-3">
                        <Image
                          src="/assets/dn/07_icons/white/icon-arrow-right-white.webp"
                          alt=""
                          fill
                          className="object-contain group-hover:brightness-0 transition-all duration-200"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile & Tablet View Full Menu CTA */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 flex justify-center lg:hidden"
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 border border-[#E7B847]/40 hover:border-[#E7B847] bg-[#E7B847]/10 hover:bg-[#E7B847] text-[#E7B847] hover:text-[#100F0E] text-xs uppercase tracking-wider font-semibold px-6 py-3 rounded-full transition-all duration-200 group"
          >
            <span>View Full Menu</span>
            <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
