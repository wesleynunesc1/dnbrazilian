"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config/site";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  EASE_SNAP,
  SPRING_FOLLOW_THROUGH,
  VIEWPORT_ONCE,
  cardRevealVariants,
  fadeUpVariants,
  staggerContainer,
} from "@/lib/motion/presets";

export function OrderSteps() {
  const steps = [
    {
      number: "01",
      title: "Choose Your Dishes",
      description: "Explore our authentic Brazilian menu online.",
      icon: "/assets/dn/07_icons/ink/icon-cloche-ink.webp",
    },
    {
      number: "02",
      title: "Customize Your Order",
      description: "Select meat temperature, sides and toppings online.",
      icon: "/assets/dn/07_icons/ink/icon-sliders-ink.webp",
    },
    {
      number: "03",
      title: "Pickup or Delivery",
      description: "Convenient carryout (ASAP) or delivery right to your door.",
      icon: "/assets/dn/07_icons/ink/icon-delivery-truck-ink.webp",
    },
    {
      number: "04",
      title: "Check Out Securely",
      description: "Pay fast and safely through our secure online checkout.",
      icon: "/assets/dn/07_icons/ink/icon-credit-card-ink.webp",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#F3EEE5] text-[#100F0E] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={staggerContainer(0.08, 0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-xl mx-auto md:text-center mb-10 md:mb-16 space-y-2"
        >
          <motion.p
            variants={fadeUpVariants}
            className="text-[11px] font-bold tracking-[0.2em] text-[#302016]/80 uppercase"
          >
            SEAMLESS ORDERING
          </motion.p>

          <motion.h2
            variants={fadeUpVariants}
            className="font-serif text-[30px] sm:text-4xl lg:text-5xl text-[#100F0E] font-normal leading-[1.15]"
          >
            Order Online in <span className="italic font-serif">Just a Few Steps</span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-[#302016]/75 text-sm sm:text-base font-light"
          >
            Your favorite Brazilian meals, ready for pickup or delivery.
          </motion.p>
        </motion.div>

        {/* 4 Steps Row */}
        <motion.div
          variants={staggerContainer(0.1, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6"
        >
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              variants={cardRevealVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.22, ease: EASE_SNAP },
              }}
              className="group relative flex items-start md:flex-col md:items-center md:text-center p-4 sm:p-5 md:p-6 rounded-xl md:rounded-2xl bg-white/80 hover:bg-white border border-[#302016]/10 hover:border-[#E7B847]/60 shadow-sm hover:shadow-md transition-colors duration-200 gap-4 md:gap-3 will-change-transform"
            >
              {/* Step Number */}
              <div className="flex md:flex-col items-center gap-2 shrink-0">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#E7B847]">
                  {step.number}
                </span>
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    ...SPRING_FOLLOW_THROUGH,
                    delay: 0.14 + idx * 0.08,
                  }}
                  className="w-8 h-8 rounded-lg bg-[#E7B847]/15 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                >
                  <div className="relative w-4 h-4">
                    <Image
                      src={step.icon}
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Title & Description */}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-[16px] sm:text-lg font-semibold text-[#100F0E] mb-0.5 md:mb-1">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#302016]/70 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Connecting arrow indicator on desktop */}
              {idx < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 0.35, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: 0.25 + idx * 0.1 }}
                  className="pointer-events-none hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10"
                >
                  <div className="relative w-4 h-4">
                    <Image
                      src="/assets/dn/07_icons/ink/icon-arrow-right-ink.webp"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 text-center flex justify-center"
        >
          <MagneticButton>
            <a
              href={siteConfig.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group inline-flex items-center justify-center gap-2 bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] font-semibold text-xs sm:text-sm tracking-wider uppercase px-8 py-3.5 rounded-full shadow-md hover:shadow-[0_10px_24px_rgba(231,184,71,0.3)] transition-all duration-200"
            >
              <span>Order Online</span>
              <span className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
