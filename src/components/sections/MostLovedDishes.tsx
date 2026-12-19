"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SelectedDish, SELECTED_DISHES, siteConfig } from "@/lib/config/site";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  EASE_LUXURY,
  EASE_SNAP,
  SPRING_PILL,
  SPRING_TACTILE,
  VIEWPORT_EAGER,
  VIEWPORT_ONCE,
  buttonTapSquash,
  fadeUpVariants,
  staggerContainer,
} from "@/lib/motion/presets";

interface MostLovedDishesProps {
  items?: SelectedDish[];
}

export function MostLovedDishes({ items }: MostLovedDishesProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);

  // Use the 10 selected dishes
  const dishes = items && items.length > 0 ? items : SELECTED_DISHES;

  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const cardWidth = carouselRef.current.firstElementChild
        ? (carouselRef.current.firstElementChild as HTMLElement).offsetWidth + 16
        : 320;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(Math.max(0, index), dishes.length - 1));
    }
  };

  const scrollToIndex = (index: number) => {
    if (carouselRef.current && carouselRef.current.children[index]) {
      const card = carouselRef.current.children[index] as HTMLElement;
      carouselRef.current.scrollTo({
        left: card.offsetLeft - 20,
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#100F0E] relative border-t border-white/5">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header: Editorial & Minimalist */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4">
          <motion.div
            variants={staggerContainer(0.08, 0.02)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-2"
          >
            {/* Eyebrow */}
            <motion.p
              variants={fadeUpVariants}
              className="text-[11px] font-semibold tracking-[0.2em] text-[#E7B847]/90 uppercase"
            >
              CHEF&apos;S SIGNATURE SELECTION
            </motion.p>

            {/* Headline */}
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-[32px] sm:text-4xl lg:text-5xl text-[#FFFFFF] font-normal leading-[1.15]"
            >
              Featured <span className="italic font-serif text-[#E7B847]">Dishes</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUpVariants}
              className="text-[#F3EEE5]/70 text-sm sm:text-base font-light max-w-md pt-1"
            >
              Our 10 signature recipes prepared fresh to order. Handcrafted Brazilian flavors with authentic ingredients.
            </motion.p>
          </motion.div>

          {/* Controls: "View Full Menu" CTA + Desktop Arrows */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex items-center gap-4"
          >
            <MagneticButton strength={0.16} maxOffset={5}>
              <a
                href={siteConfig.orderOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group inline-flex items-center gap-2 bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] font-semibold text-xs tracking-wider uppercase px-5 py-2.5 rounded-full shadow-md transition-colors duration-200"
              >
                <span>View Full Menu</span>
                <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </MagneticButton>

            {/* Desktop Navigation Arrows */}
            <div className="hidden md:flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={buttonTapSquash}
                transition={SPRING_TACTILE}
                onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-[#E7B847]/60 bg-white/[0.02] hover:bg-white/[0.06] flex items-center justify-center transition-colors text-[#F3EEE5] disabled:opacity-30 disabled:pointer-events-none"
                aria-label="Previous dish"
              >
                <div className="relative w-3.5 h-3.5">
                  <Image
                    src="/assets/dn/07_icons/white/icon-arrow-left-white.webp"
                    alt="Left"
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={buttonTapSquash}
                transition={SPRING_TACTILE}
                onClick={() => scrollToIndex(Math.min(dishes.length - 1, activeIndex + 1))}
                disabled={activeIndex >= dishes.length - 1}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-[#E7B847]/60 bg-white/[0.02] hover:bg-white/[0.06] flex items-center justify-center transition-colors text-[#F3EEE5] disabled:opacity-30 disabled:pointer-events-none"
                aria-label="Next dish"
              >
                <div className="relative w-3.5 h-3.5">
                  <Image
                    src="/assets/dn/07_icons/white/icon-arrow-right-white.webp"
                    alt="Right"
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="w-full max-w-[1320px] mx-auto md:px-6 lg:px-8">
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex gap-4 md:gap-6 overflow-x-auto px-5 md:px-0 py-2 pb-4 scroll-smooth snap-x snap-mandatory"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {dishes.map((dish, idx) => {
            const isSelected = selectedDishId === dish.id;
            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 22, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_EAGER}
                transition={{
                  duration: 0.6,
                  delay: Math.min(idx * 0.065, 0.35),
                  ease: EASE_LUXURY,
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.26, ease: EASE_SNAP },
                }}
                onClick={() => setSelectedDishId(dish.id)}
                className="w-[84vw] max-w-[340px] md:max-w-none md:w-[360px] lg:w-[380px] snap-start shrink-0 flex flex-col will-change-transform"
              >
                <motion.div
                  animate={isSelected ? { scale: [1, 0.988, 1] } : { scale: 1 }}
                  transition={{ duration: 0.28, ease: EASE_SNAP }}
                  className={`bg-[#161413] rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col h-full group cursor-pointer ${
                    isSelected
                      ? "border-[#E7B847]/70 shadow-[0_0_24px_rgba(231,184,71,0.14)]"
                      : "border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  {/* Gastronomic Photography: 4:3 Aspect Ratio */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1B1A]">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 360px, 380px"
                      className="object-cover img-luxury-zoom group-hover:scale-[1.05]"
                    />
                    {dish.badge && (
                      <span className="absolute top-3 left-3 bg-[#100F0E]/85 border border-white/10 text-[#E7B847] text-[10px] uppercase font-medium tracking-wider px-2 py-0.5 rounded-full backdrop-blur-sm">
                        {dish.badge}
                      </span>
                    )}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="bg-black/60 backdrop-blur-sm text-[#F3EEE5]/80 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">
                        {dish.categoryName || "D&N Specialty"}
                      </span>
                      {dish.photoDisclaimer && (
                        <span className="bg-black/60 backdrop-blur-sm text-[#F3EEE5]/60 text-[9px] px-1.5 py-0.5 rounded italic">
                          {dish.photoDisclaimer}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Editorial Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      {/* Dish Name */}
                      <h3 className="font-serif text-[19px] sm:text-xl text-[#FFFFFF] font-normal leading-snug line-clamp-1 group-hover:text-[#E7B847] transition-colors duration-200">
                        {dish.name}
                      </h3>

                      {/* Short Description */}
                      <p className="text-[13px] sm:text-[14px] text-[#F3EEE5]/70 line-clamp-2 leading-relaxed font-light">
                        {dish.description}
                      </p>
                    </div>

                    {/* Price & Commercial CTA -> Direct to Toast */}
                    <div className="pt-3 border-t border-white/[0.06] space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[11px] uppercase tracking-wider text-[#F3EEE5]/50">
                          Official Price
                        </span>
                        <span className="font-serif text-xl font-bold text-[#FFFFFF]">
                          {dish.pricePrefix || ""}${dish.price.toFixed(2)}
                        </span>
                      </div>

                      <motion.a
                        whileTap={buttonTapSquash}
                        href={dish.toastUrl || siteConfig.orderOnlineUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSelectedDishId(dish.id)}
                        className="group/btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#E7B847]/10 hover:bg-[#E7B847] text-[#E7B847] hover:text-[#100F0E] border border-[#E7B847]/30 hover:border-[#E7B847] text-xs font-semibold tracking-wider uppercase transition-all duration-200"
                      >
                        <span>Order Now</span>
                        <span className="text-xs transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                          ↗
                        </span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimalist carousel progress dots */}
        <div
          className="mt-4 flex items-center justify-center gap-2 px-5"
          aria-label="Carousel pagination"
        >
          {dishes.map((dish, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to ${dish.name}`}
                aria-current={isCurrent ? "true" : undefined}
                className="relative h-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E7B847]"
                style={{ width: isCurrent ? 24 : 8 }}
              >
                <span className="absolute inset-0 rounded-full bg-white/15 hover:bg-white/30 transition-colors" />
                {isCurrent && (
                  <motion.span
                    layoutId="featured-carousel-dot"
                    transition={SPRING_PILL}
                    className="absolute inset-0 rounded-full bg-[#E7B847]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
