"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { SELECTED_DISHES, siteConfig } from "@/lib/config/site";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  EASE_LUXURY,
  EASE_SNAP,
  SPRING_PILL,
  VIEWPORT_ONCE,
  buttonTapSquash,
  fadeUpVariants,
  goldRuleVariants,
  staggerContainer,
} from "@/lib/motion/presets";

export function MenuContent() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const list = Array.from(new Set(SELECTED_DISHES.map((d) => d.categoryName)));
    return ["all", ...list];
  }, []);

  const filteredDishes = useMemo(() => {
    return SELECTED_DISHES.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.categoryName === activeCategory;
      const matchesQuery =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <motion.div
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        animate="visible"
        className="text-center max-w-2xl mx-auto mb-12 space-y-4"
      >
        <div className="flex items-center justify-center gap-2">
          <motion.span
            variants={goldRuleVariants}
            className="h-[1px] w-6 bg-[#E7B847] origin-right"
          />
          <motion.span
            variants={fadeUpVariants}
            className="text-xs font-semibold tracking-[0.2em] text-[#E7B847] uppercase"
          >
            SIGNATURE SELECTION
          </motion.span>
          <motion.span
            variants={goldRuleVariants}
            className="h-[1px] w-6 bg-[#E7B847] origin-left"
          />
        </div>

        <motion.h1
          variants={fadeUpVariants}
          className="font-serif text-4xl sm:text-5xl text-white font-normal"
        >
          Our 10 <span className="text-[#E7B847] italic">Signature Dishes</span>
        </motion.h1>

        <motion.p
          variants={fadeUpVariants}
          className="text-[#F3EEE5]/75 text-sm sm:text-base leading-relaxed"
        >
          Explore our top 10 handcrafted Brazilian dishes. For our complete kitchen catalog, modifiers, daily soups and custom bowls, order directly on Toast.
        </motion.p>

        {/* Highlighted "View Full Menu" Button */}
        <motion.div variants={fadeUpVariants} className="pt-2 flex justify-center">
          <MagneticButton>
            <a
              href={siteConfig.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group inline-flex items-center justify-center gap-2.5 bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] font-semibold text-xs tracking-wider uppercase px-8 py-3.5 rounded-full shadow-lg hover:shadow-[0_10px_28px_rgba(231,184,71,0.28)] transition-all duration-200"
            >
              <span className="relative w-4 h-4 shrink-0">
                <Image
                  src="/assets/dn/07_icons/ink/icon-fork-spoon-ink.webp"
                  alt=""
                  fill
                  className="object-contain"
                />
              </span>
              <span>View Full Menu on Toast</span>
              <span className="text-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Filter Controls: Category Buttons & Search */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25, ease: EASE_LUXURY }}
        className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10"
      >
        {/* Category Pills with gliding active pill */}
        <LayoutGroup id="menu-categories">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileTap={buttonTapSquash}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors duration-200 shrink-0 isolate ${
                    isActive
                      ? "text-[#100F0E]"
                      : "bg-white/[0.04] text-[#F3EEE5]/70 hover:text-white hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 rounded-full bg-[#E7B847] shadow-md -z-10"
                    />
                  )}
                  <span className="relative z-10">
                    {cat === "all" ? "All 10 Dishes" : cat}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our dishes..."
            className="w-full bg-white/[0.04] border border-white/10 focus:border-[#E7B847] focus:ring-2 focus:ring-[#E7B847]/25 rounded-full px-4 py-2.5 pl-10 text-xs text-[#F3EEE5] placeholder-[#F3EEE5]/40 outline-none transition-all duration-200"
          />
          <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50">
            <Image
              src="/assets/dn/07_icons/gold/icon-search-gold.webp"
              alt="Search"
              fill
              className="object-contain"
            />
          </div>
          <AnimatePresence>
            {searchQuery && (
              <motion.button
                type="button"
                key="clear-search"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15 }}
                whileTap={{ scale: 0.85 }}
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#F3EEE5]/50 hover:text-white transition-colors"
                aria-label="Clear search"
              >
                ✕
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* 10 Signature Dishes Editorial Grid */}
      <AnimatePresence mode="wait">
        {filteredDishes.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_LUXURY }}
            className="text-center py-20 text-[#F3EEE5]/60"
          >
            <p className="text-base font-serif mb-2">No dishes match your search.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="text-xs text-[#E7B847] underline hover:text-[#F3CE70] transition-colors"
            >
              Reset filter
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="dishes-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredDishes.map((dish, idx) => {
                const isSelected = selectedDishId === dish.id;
                return (
                  <motion.article
                    key={dish.id}
                    layout="position"
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.48,
                        delay: Math.min(idx * 0.045, 0.3),
                        ease: EASE_LUXURY,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.96,
                      transition: { duration: 0.16, ease: EASE_SNAP },
                    }}
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.25, ease: EASE_SNAP },
                    }}
                    onClick={() => setSelectedDishId(dish.id)}
                    className={`bg-[#161413] rounded-2xl overflow-hidden border shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer will-change-transform ${
                      isSelected
                        ? "border-[#E7B847]/70 ring-1 ring-[#E7B847]/30 shadow-[0_0_26px_rgba(231,184,71,0.14)]"
                        : "border-white/[0.08] hover:border-white/20"
                    }`}
                  >
                    {/* Gastronomic Photography: 4:3 Aspect Ratio */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1B1A]">
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover img-luxury-zoom group-hover:scale-[1.05]"
                      />
                      {dish.badge && (
                        <span className="absolute top-3 left-3 bg-[#100F0E]/85 border border-white/10 text-[#E7B847] text-[10px] uppercase font-medium tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
                          {dish.badge}
                        </span>
                      )}
                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <span className="bg-black/70 backdrop-blur-sm text-[#F3EEE5]/80 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded">
                          {dish.categoryName}
                        </span>
                        {dish.photoDisclaimer && (
                          <span className="bg-black/60 backdrop-blur-sm text-[#F3EEE5]/60 text-[9px] px-1.5 py-0.5 rounded italic">
                            {dish.photoDisclaimer}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Editorial Info */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug group-hover:text-[#E7B847] transition-colors duration-200">
                          {dish.name}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#F3EEE5]/70 leading-relaxed font-light">
                          {dish.description}
                        </p>
                      </div>

                      {/* Price and CTA */}
                      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#F3EEE5]/40 block">
                            Price
                          </span>
                          <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                            {dish.pricePrefix || ""}${dish.price.toFixed(2)}
                          </span>
                        </div>

                        <motion.a
                          whileHover={{ scale: 1.03 }}
                          whileTap={buttonTapSquash}
                          href={dish.toastUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setSelectedDishId(dish.id)}
                          className="group/btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] text-xs font-semibold tracking-wider uppercase transition-colors duration-200 shadow"
                        >
                          <span>Order Now</span>
                          <span className="text-xs transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                            ↗
                          </span>
                        </motion.a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Full Menu Banner */}
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mt-16 p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#181615] via-[#201D1A] to-[#181615] border border-white/10 text-center max-w-3xl mx-auto space-y-4"
      >
        <h2 className="font-serif text-2xl sm:text-3xl text-white">
          Looking for our full kitchen catalog?
        </h2>
        <p className="text-sm text-[#F3EEE5]/70 max-w-lg mx-auto">
          Explore all authentic Brazilian plates, kids meals, daily soups, açaí bowls, savory appetizers, and chilled beverages on Toast.
        </p>
        <div className="pt-2 flex justify-center">
          <MagneticButton>
            <a
              href={siteConfig.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-[#E7B847] text-white hover:text-[#100F0E] border border-white/20 hover:border-[#E7B847] font-semibold text-xs tracking-wider uppercase px-7 py-3 rounded-full transition-all duration-200"
            >
              <span>View Full Menu on Toast</span>
              <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </MagneticButton>
        </div>
      </motion.div>
    </div>
  );
}
