"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig, getTelHref } from "@/lib/config/site";
import { ClipRevealImage } from "@/components/motion/ClipRevealImage";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  VIEWPORT_ONCE,
  fadeUpVariants,
  staggerContainer,
} from "@/lib/motion/presets";

export function VisitUs() {
  return (
    <section
      id="visit"
      className="scroll-mt-24 py-16 md:py-24 bg-[#100F0E] relative border-t border-white/5 overflow-hidden"
    >
      {/* Anchor target for Header's /#contact link */}
      <span id="contact" className="absolute -top-24 left-0 w-0 h-0 pointer-events-none" aria-hidden="true" />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Left Photographic Interior Asset */}
          <div className="w-full lg:w-1/2 shrink-0">
            <ClipRevealImage
              parallax
              parallaxRange={20}
              className="relative aspect-[16/10] sm:aspect-[16/9] lg:h-[460px] w-full rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.08] shadow-xl"
            >
              <Image
                src="/assets/dn/06_visit_us/restaurant-interior.webp"
                alt="D&N Brazilian Cuisine Restaurant Ambiance"
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 600px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </ClipRevealImage>
          </div>

          {/* Right Visit Info */}
          <motion.div
            variants={staggerContainer(0.085, 0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="w-full lg:w-1/2 space-y-6 md:space-y-8"
          >
            <div className="space-y-2">
              <motion.p
                variants={fadeUpVariants}
                className="text-[11px] font-semibold tracking-[0.2em] text-[#E7B847]/90 uppercase"
              >
                VISIT US
              </motion.p>

              <motion.h2
                variants={fadeUpVariants}
                className="font-serif text-[30px] sm:text-4xl lg:text-5xl text-[#FFFFFF] font-normal leading-[1.18]"
              >
                Come and Experience <br />
                Brazilian <span className="text-[#E7B847] italic">Hospitality</span>
              </motion.h2>
            </div>

            {/* Info Cards: Clean solid cards, consistent small icons */}
            <motion.div
              variants={staggerContainer(0.08, 0.04)}
              className="space-y-3 sm:space-y-4"
            >
              {/* Location */}
              <motion.div
                variants={fadeUpVariants}
                className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#E7B847]/30 transition-colors duration-200"
              >
                <div className="relative w-4 h-4 mt-0.5 shrink-0 opacity-80">
                  <Image
                    src="/assets/dn/07_icons/white/icon-map-pin-white.webp"
                    alt="Address"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-[11px] uppercase font-semibold tracking-wider text-[#E7B847] mb-0.5">
                    Address
                  </h4>
                  <a
                    href={siteConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-[#F3EEE5] hover:text-[#E7B847] font-normal transition-colors"
                  >
                    {siteConfig.location.fullAddress}
                  </a>
                  <p className="text-xs text-[#F3EEE5]/60">
                    {siteConfig.location.city}, {siteConfig.location.state},{" "}
                    {siteConfig.location.country}
                  </p>
                </div>
              </motion.div>

              {/* Operating Hours */}
              <motion.div
                variants={fadeUpVariants}
                className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#E7B847]/30 transition-colors duration-200"
              >
                <div className="relative w-4 h-4 mt-0.5 shrink-0 opacity-80">
                  <Image
                    src="/assets/dn/07_icons/white/icon-clock-white.webp"
                    alt="Hours"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-[11px] uppercase font-semibold tracking-wider text-[#E7B847] mb-1">
                    Operating Hours
                  </h4>
                  <div className="space-y-0.5">
                    {siteConfig.hours?.map((h, i) => (
                      <p key={i} className="text-xs sm:text-sm text-[#F3EEE5]/80">
                        <span className="font-medium text-[#F3EEE5]">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Contact */}
              {siteConfig.contact.phone && (
                <motion.div
                  variants={fadeUpVariants}
                  className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#E7B847]/30 transition-colors duration-200"
                >
                  <div className="relative w-4 h-4 mt-0.5 shrink-0 opacity-80">
                    <Image
                      src="/assets/dn/07_icons/white/icon-phone-white.webp"
                      alt="Phone"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase font-semibold tracking-wider text-[#E7B847] mb-0.5">
                      Phone Number
                    </h4>
                    <a
                      href={getTelHref(siteConfig.contact.phone)}
                      className="text-sm text-[#F3EEE5] hover:text-[#E7B847] font-normal transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Google Maps CTA */}
            <motion.div variants={fadeUpVariants}>
              <MagneticButton className="w-full sm:w-auto inline-block">
                <a
                  href={siteConfig.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] font-semibold text-xs tracking-wider uppercase px-7 py-3.5 sm:py-4 rounded-xl sm:rounded-full shadow-md hover:shadow-[0_10px_28px_rgba(231,184,71,0.25)] transition-all duration-200"
                >
                  <div className="relative w-3.5 h-3.5 shrink-0">
                    <Image
                      src="/assets/dn/07_icons/ink/icon-map-pin-ink.webp"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span>Get Directions</span>
                </a>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
