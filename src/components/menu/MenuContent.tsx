"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  MENU_CATEGORIES,
  SELECTED_DISHES,
  SelectedDish,
  getCategorySlug,
  resolveCategoryNameFromSlug,
  siteConfig,
} from "@/lib/config/site";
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

const CATEGORY_TAGLINES = new Map<string, string>(
  MENU_CATEGORIES.filter((c) => c.id !== "all").map((c) => [
    resolveCategoryNameFromSlug(c.id),
    c.tagline,
  ])
);

export function MenuContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);

  const activeCategory = useMemo(() => {
    return resolveCategoryNameFromSlug(searchParams.get("category"));
  }, [searchParams]);

  const categoriesWithCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const dish of SELECTED_DISHES) {
      counts.set(dish.categoryName, (counts.get(dish.categoryName) ?? 0) + 1);
    }
    return [
      { name: "all", label: "All", count: SELECTED_DISHES.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({
        name,
        label: name,
        count,
      })),
    ];
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDishes = useMemo(() => {
    return SELECTED_DISHES.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.categoryName === activeCategory;
      const matchesQuery =
        normalizedQuery === "" ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.categoryName.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, normalizedQuery]);

  const groupedCategories = useMemo(() => {
    const groups = new Map<string, SelectedDish[]>();
    for (const dish of SELECTED_DISHES) {
      const list = groups.get(dish.categoryName) ?? [];
      list.push(dish);
      groups.set(dish.categoryName, list);
    }
    return Array.from(groups.entries()).map(([name, dishes]) => ({
      name,
      tagline: CATEGORY_TAGLINES.get(name),
      dishes,
    }));
  }, []);

  const handleSelectCategory = (categoryName: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (categoryName === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", getCategorySlug(categoryName));
    }
    const query = nextParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    handleSelectCategory("all");
  };

  const showGroupedView = activeCategory === "all" && normalizedQuery === "";

  const renderDishCard = (dish: SelectedDish, idx: number) => {
    const isSelected = selectedDishId === dish.id;
    return (
      <motion.article
        key={dish.id}
        layout="position"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.45,
            delay: Math.min(idx * 0.04, 0.24),
            ease: EASE_LUXURY,
          },
        }}
        exit={{
          opacity: 0,
          scale: 0.96,
          transition: { duration: 0.16, ease: EASE_SNAP },
        }}
        whileHover={{
          y: -5,
          transition: { duration: 0.24, ease: EASE_SNAP },
        }}
        onClick={() => setSelectedDishId(dish.id)}
        className={`bg-[#161413] rounded-2xl overflow-hidden border shadow-lg transition-all duration-300 flex flex-col group cursor-pointer will-change-transform ${
          isSelected
            ? "border-[#E7B847]/70 ring-1 ring-[#E7B847]/30 shadow-[0_0_26px_rgba(231,184,71,0.14)]"
            : "border-white/[0.08] hover:border-white/20"
        }`}
      >
        {/* Clean 4:3 Gastronomic Photography */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1B1A]">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover img-luxury-zoom group-hover:scale-[1.05]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#161413]/75 via-[#161413]/20 to-transparent" />
          {dish.badge && (
            <span className="absolute top-3 left-3 bg-[#100F0E]/85 border border-white/10 text-[#E7B847] text-[10px] uppercase font-semibold tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
              {dish.badge}
            </span>
          )}
          {dish.photoDisclaimer && (
            <span className="absolute bottom-2.5 right-3 bg-black/60 backdrop-blur-sm text-[#F3EEE5]/70 text-[10px] px-2 py-0.5 rounded italic">
              {dish.photoDisclaimer}
            </span>
          )}
        </div>

        {/* Card Content with Clear Editorial Hierarchy */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E7B847]/85">
              {dish.categoryName}
            </p>
            <h3 className="font-serif text-xl sm:text-[22px] text-white font-normal leading-snug group-hover:text-[#E7B847] transition-colors duration-200">
              {dish.name}
            </h3>
            <p className="text-sm text-[#F3EEE5]/75 leading-relaxed font-light">
              {dish.description}
            </p>
          </div>

          {/* Uniform Footer: Prominent Gold Price + Toast Order CTA */}
          <div className="pt-4 border-t border-white/[0.08] flex items-end justify-between gap-4">
            <div className="leading-none">
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#F3EEE5]/45 block mb-1.5">
                {dish.pricePrefix ? dish.pricePrefix.trim() : "Price"}
              </span>
              <span className="font-serif text-2xl font-semibold text-[#E7B847] tabular-nums">
                ${dish.price.toFixed(2)}
              </span>
            </div>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={buttonTapSquash}
              href={dish.toastUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setSelectedDishId(dish.id)}
              className="group/btn shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] text-xs font-semibold tracking-wider uppercase transition-colors duration-200 shadow-sm"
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
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Breadcrumb & Back to Home Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-xs">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-[#F3EEE5]/75 hover:text-[#E7B847] font-medium transition-colors"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
            ←
          </span>
          <span>Back to Home</span>
        </Link>

        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[#F3EEE5]/50"
        >
          <Link href="/" className="hover:text-[#E7B847] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={handleResetFilters}
            className={`hover:text-[#E7B847] transition-colors ${
              activeCategory === "all" ? "text-[#E7B847]" : ""
            }`}
          >
            Menu
          </button>
          {activeCategory !== "all" && (
            <>
              <span aria-hidden="true">/</span>
              <span className="text-[#E7B847] font-medium">{activeCategory}</span>
            </>
          )}
          <span className="hidden sm:inline text-white/20 mx-1">•</span>
          <span className="hidden sm:inline text-[#F3EEE5]/60">
            Showing {filteredDishes.length} of {SELECTED_DISHES.length} dishes
          </span>
        </nav>
      </div>

      {/* Header Banner */}
      <motion.div
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        animate="visible"
        className="text-center max-w-2xl mx-auto mb-10 space-y-4"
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
          className="font-serif text-3xl sm:text-5xl text-white font-normal leading-tight"
        >
          Our 10 <span className="text-[#E7B847] italic">Signature Dishes</span>
        </motion.h1>

        <motion.p
          variants={fadeUpVariants}
          className="text-[#F3EEE5]/75 text-sm sm:text-base leading-relaxed font-light"
        >
          Explore our handcrafted Brazilian dishes, grouped by category. For modifiers, daily soups, kids meals and our complete kitchen catalog, order directly on Toast.
        </motion.p>

        {/* Highlighted "View Full Menu on Toast" Button */}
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

      {/* Sticky Category Filter & Search Strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2, ease: EASE_LUXURY }}
        className="sticky top-[64px] md:top-[72px] z-30 bg-[#100F0E]/92 backdrop-blur-md py-3.5 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 border-y border-white/[0.08] mb-10"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Category Pills with gliding active pill & counts */}
          <LayoutGroup id="menu-categories">
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {categoriesWithCounts.map((cat) => {
                const isActive = activeCategory === cat.name;
                return (
                  <motion.button
                    key={cat.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    whileTap={buttonTapSquash}
                    onClick={() => handleSelectCategory(cat.name)}
                    className={`relative px-3.5 py-2 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-colors duration-200 shrink-0 isolate whitespace-nowrap ${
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
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{cat.label}</span>
                      <span
                        className={`text-[10px] font-medium ${
                          isActive ? "text-[#100F0E]/70" : "text-[#F3EEE5]/40"
                        }`}
                      >
                        ({cat.count})
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Search Input */}
          <div className="relative w-full lg:w-64 shrink-0">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search dishes"
              className="w-full bg-white/[0.04] border border-white/10 focus:border-[#E7B847] focus:ring-2 focus:ring-[#E7B847]/25 rounded-full px-4 py-2 pl-10 pr-9 text-xs text-[#F3EEE5] placeholder-[#F3EEE5]/40 outline-none transition-all duration-200"
            />
            <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-60">
              <Image
                src="/assets/dn/07_icons/gold/icon-search-gold.webp"
                alt=""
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#F3EEE5]/60 hover:text-white transition-colors"
                  aria-label="Clear search"
                >
                  ✕
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Menu Content: Category-Grouped Editorial View OR Filtered Grid */}
      <AnimatePresence mode="wait">
        {filteredDishes.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_LUXURY }}
            className="text-center py-20 px-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] text-[#F3EEE5]/65 space-y-3"
          >
            <p className="text-lg font-serif text-white">
              No dishes match your search.
            </p>
            <p className="text-xs text-[#F3EEE5]/55">
              Try a different keyword or browse all signature categories.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#E7B847] hover:text-[#F3CE70] border border-[#E7B847]/40 hover:border-[#E7B847] px-5 py-2 rounded-full transition-colors"
              >
                <span>Reset filter</span>
              </button>
            </div>
          </motion.div>
        ) : showGroupedView ? (
          <motion.div
            key="grouped-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-14"
          >
            {groupedCategories.map((group) => (
              <section
                key={group.name}
                id={`cat-${getCategorySlug(group.name)}`}
                className="scroll-mt-40 space-y-6"
              >
                {/* Category Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="h-[1px] w-6 bg-[#E7B847]/80 shrink-0" />
                      <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-tight">
                        {group.name}
                      </h2>
                    </div>
                    {group.tagline && (
                      <p className="text-xs sm:text-sm text-[#F3EEE5]/60 font-light sm:pl-9">
                        {group.tagline}
                      </p>
                    )}
                  </div>

                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#E7B847]/80 font-medium shrink-0">
                    {group.dishes.length}{" "}
                    {group.dishes.length === 1 ? "dish" : "dishes"}
                  </span>
                </div>

                {/* Responsive Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                  {group.dishes.map((dish, idx) => renderDishCard(dish, idx))}
                </div>
              </section>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`filtered-${activeCategory}-${normalizedQuery}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                  {activeCategory === "all"
                    ? `Results for "${searchQuery.trim()}"`
                    : activeCategory}
                </h2>
                <p className="text-xs text-[#F3EEE5]/60 font-light">
                  Showing {filteredDishes.length}{" "}
                  {filteredDishes.length === 1 ? "dish" : "dishes"}
                  {activeCategory !== "all" && normalizedQuery !== ""
                    ? ` matching "${searchQuery.trim()}"`
                    : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs uppercase tracking-wider font-semibold text-[#E7B847] hover:text-[#F3CE70] transition-colors"
              >
                View All Categories
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              <AnimatePresence mode="popLayout">
                {filteredDishes.map((dish, idx) => renderDishCard(dish, idx))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Full Menu Banner + Secondary Navigation */}
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="mt-16 p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#181615] via-[#201D1A] to-[#181615] border border-white/10 text-center max-w-3xl mx-auto space-y-5"
      >
        <div className="space-y-2.5">
          <h2 className="font-serif text-2xl sm:text-3xl text-white">
            Looking for our full kitchen catalog?
          </h2>
          <p className="text-sm text-[#F3EEE5]/70 max-w-lg mx-auto font-light leading-relaxed">
            Explore all authentic Brazilian plates, kids meals, daily soups, açaí bowls, savory appetizers, and chilled beverages on Toast.
          </p>
        </div>

        <div className="pt-1 flex justify-center">
          <MagneticButton>
            <a
              href={siteConfig.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group inline-flex items-center justify-center gap-2 bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] font-semibold text-xs tracking-wider uppercase px-8 py-3.5 rounded-full shadow-md transition-colors duration-200"
            >
              <span>View Full Menu on Toast</span>
              <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </MagneticButton>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#F3EEE5]/65">
          <Link
            href="/"
            className="hover:text-[#E7B847] transition-colors inline-flex items-center gap-1.5"
          >
            <span>←</span>
            <span>Back to Home</span>
          </Link>
          <span className="text-white/20" aria-hidden="true">
            •
          </span>
          <Link
            href="/#visit"
            className="hover:text-[#E7B847] transition-colors"
          >
            Visit Us &amp; Hours
          </Link>
          <span className="text-white/20" aria-hidden="true">
            •
          </span>
          <Link
            href="/#contact"
            className="hover:text-[#E7B847] transition-colors"
          >
            Contact
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
