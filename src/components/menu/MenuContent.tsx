"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { MENU_CATEGORIES, MENU_ITEMS, siteConfig } from "@/lib/config/site";

export function MenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDishes = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="flex items-center justify-center gap-2">
          <span className="h-[1px] w-6 bg-[#E7B847]" />
          <span className="text-xs font-semibold tracking-[0.2em] text-[#E7B847] uppercase">
            AUTHENTIC BRAZILIAN MENU
          </span>
          <span className="h-[1px] w-6 bg-[#E7B847]" />
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-white font-normal">
          Taste the <span className="text-[#E7B847] italic">Tradition</span>
        </h1>
        <p className="text-[#F3EEE5]/75 text-sm sm:text-base">
          Prepared fresh to order with authentic Brazilian heritage. Browse our full kitchen offerings and order online via Toast for pickup or delivery.
        </p>

        {/* Global CTA Banner */}
        <div className="pt-3">
          <a
            href={siteConfig.orderOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#E7B847] hover:bg-[#F3CE70] active:scale-[0.99] text-[#100F0E] font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-full shadow-lg transition-all"
          >
            <span className="relative w-4 h-4">
              <Image
                src="/assets/dn/07_icons/ink/icon-fork-spoon-ink.webp"
                alt=""
                fill
                className="object-contain"
              />
            </span>
            <span>Order Full Menu</span>
            <span className="text-xs ml-0.5">↗</span>
          </a>
        </div>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shrink-0 ${
              activeCategory === "all"
                ? "bg-[#E7B847] text-[#100F0E] shadow-md"
                : "bg-white/[0.04] text-[#F3EEE5]/70 hover:text-white hover:bg-white/10 border border-white/10"
            }`}
          >
            All Items ({MENU_ITEMS.length})
          </button>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shrink-0 flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? "bg-[#E7B847] text-[#100F0E] shadow-md"
                  : "bg-white/[0.04] text-[#F3EEE5]/70 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our dishes..."
            className="w-full bg-white/[0.04] border border-white/10 focus:border-[#E7B847] rounded-full px-4 py-2.5 pl-10 text-xs text-[#F3EEE5] placeholder-[#F3EEE5]/40 outline-none transition-colors"
          />
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50">
            <Image
              src="/assets/dn/07_icons/gold/icon-search-gold.webp"
              alt="Search"
              fill
              className="object-contain"
            />
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#F3EEE5]/50 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Menu Item Grid */}
      {filteredDishes.length === 0 ? (
        <div className="text-center py-20 text-[#F3EEE5]/60">
          <p className="text-base font-serif mb-2">No dishes match your search.</p>
          <button
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="text-xs text-[#E7B847] underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-[#161413] rounded-2xl overflow-hidden border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Media Section: Photo if available, or elegant editorial badge */}
              {dish.image ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1B1A]">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {dish.badge && (
                    <span className="absolute top-3 left-3 bg-[#100F0E]/85 border border-white/10 text-[#E7B847] text-[10px] uppercase font-medium tracking-wider px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {dish.badge}
                    </span>
                  )}
                </div>
              ) : (
                <div className="relative aspect-[16/9] w-full bg-[#1A1817] flex flex-col items-center justify-center p-4 border-b border-white/5">
                  <span className="text-[#E7B847] font-serif text-base tracking-wide">
                    D&N Kitchen
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F3EEE5]/40 mt-1">
                    Authentic Recipe
                  </span>
                  {dish.badge && (
                    <span className="mt-2 bg-[#100F0E]/85 border border-white/10 text-[#E7B847] text-[9px] uppercase font-medium tracking-wider px-2 py-0.5 rounded-full">
                      {dish.badge}
                    </span>
                  )}
                </div>
              )}

              {/* Dish Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg text-white font-normal leading-snug">
                      {dish.name}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#F3EEE5]/70 leading-relaxed font-light line-clamp-3">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#F3EEE5]/40 block">
                      Price
                    </span>
                    <span className="font-serif text-lg sm:text-xl font-bold text-white">
                      {dish.pricePrefix || ""}${dish.price.toFixed(2)}
                    </span>
                  </div>

                  <a
                    href={siteConfig.orderOnlineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-[#E7B847] text-[#F3EEE5] hover:text-[#100F0E] border border-white/10 hover:border-[#E7B847] text-xs font-semibold tracking-wider uppercase transition-all duration-200"
                  >
                    <span>Order</span>
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
