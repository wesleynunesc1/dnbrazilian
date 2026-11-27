"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config/site";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Order Online", href: siteConfig.orderOnlineUrl, external: true },
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#100F0E]/95 backdrop-blur-md py-2.5 sm:py-3 border-b border-white/[0.08] shadow-lg"
          : "bg-gradient-to-b from-[#100F0E]/90 via-[#100F0E]/50 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="relative flex items-center">
          <div className="relative w-[120px] h-[40px] sm:w-[145px] sm:h-[48px]">
            <Image
              src="/assets/dn/01_logo/dn-logo-transparent.webp"
              alt="D&N Brazilian Cuisine"
              fill
              priority
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isActive =
              !link.external &&
              (link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href) &&
                  link.href !== "/#about" &&
                  link.href !== "/#contact");

            if (link.external) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-200 py-1 text-[#F3EEE5]/80 hover:text-[#E7B847]"
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-200 py-1 ${
                  isActive ? "text-[#E7B847]" : "text-[#F3EEE5]/80 hover:text-[#E7B847]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#E7B847]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden sm:flex items-center gap-4 lg:gap-5">
          <a
            href={siteConfig.orderOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#E7B847] hover:bg-[#F3CE70] active:scale-[0.99] text-[#100F0E] font-semibold text-xs tracking-wider uppercase px-5 py-2.5 rounded-full shadow-md transition-all duration-200"
          >
            <span className="relative w-3.5 h-3.5">
              <Image
                src="/assets/dn/07_icons/ink/icon-fork-spoon-ink.webp"
                alt=""
                fill
                className="object-contain"
              />
            </span>
            <span>Order Online</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href={siteConfig.orderOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-[#E7B847] active:bg-[#F3CE70] text-[#100F0E] font-semibold text-[11px] tracking-wider uppercase px-3 py-1.5 rounded-full"
          >
            <span>Order</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F3EEE5] active:bg-white/5 rounded-full"
            aria-label="Toggle Menu"
          >
            <div className="relative w-5 h-5">
              {mobileMenuOpen ? (
                <Image
                  src="/assets/dn/07_icons/white/icon-close-white.webp"
                  alt="Close menu"
                  fill
                  className="object-contain"
                />
              ) : (
                <Image
                  src="/assets/dn/07_icons/white/icon-menu-white.webp"
                  alt="Open menu"
                  fill
                  className="object-contain"
                />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#12100F] border-b border-white/10 px-5 pt-3 pb-6 space-y-4 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-wider font-medium text-[#E7B847] py-2.5 border-b border-white/[0.04] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-xs">↗</span>
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-wider font-medium text-[#F3EEE5] hover:text-[#E7B847] py-2.5 border-b border-white/[0.04] transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="pt-2">
            <a
              href={siteConfig.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-[#E7B847] text-[#100F0E] font-semibold text-xs tracking-wider uppercase py-3 rounded-xl shadow-md"
            >
              <span className="relative w-3.5 h-3.5">
                <Image
                  src="/assets/dn/07_icons/ink/icon-fork-spoon-ink.webp"
                  alt=""
                  fill
                  className="object-contain"
                />
              </span>
              <span>Order Online</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
