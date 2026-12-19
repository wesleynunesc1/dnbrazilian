"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { siteConfig } from "@/lib/config/site";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  SPRING_PILL,
  buttonTapSquash,
  mobileDrawerItemVariants,
  mobileDrawerVariants,
} from "@/lib/motion/presets";

export function Header() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  // Close mobile drawer when route changes (React-recommended render-time sync)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    if (pathname !== "/") {
      setActiveSection("");
    }
  }

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);

      if (pathname !== "/") return;

      const visitEl = document.getElementById("visit");
      const aboutEl = document.getElementById("about");
      const probeY = window.scrollY + 180;

      if (visitEl && probeY >= visitEl.offsetTop) {
        setActiveSection("contact");
      } else if (aboutEl && probeY >= aboutEl.offsetTop) {
        setActiveSection("about");
      } else {
        setActiveSection("");
      }
    };

    const handleHashChange = () => {
      if (pathname !== "/") return;
      const hash = window.location.hash.replace("#", "");
      if (hash === "visit" || hash === "contact") {
        setActiveSection("contact");
      } else if (hash === "about") {
        setActiveSection("about");
      } else {
        setActiveSection("");
      }
    };

    handleScroll();
    handleHashChange();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Home", href: "/", key: "home" },
    { label: "Menu", href: "/menu", key: "menu" },
    { label: "Order Online", href: siteConfig.orderOnlineUrl, external: true, key: "order" },
    { label: "About Us", href: "/#about", key: "about" },
    { label: "Contact", href: "/#contact", key: "contact" },
  ];

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.external) return false;
    if (link.key === "menu") return pathname.startsWith("/menu");
    if (pathname === "/") {
      if (link.key === "about") return activeSection === "about";
      if (link.key === "contact") return activeSection === "contact";
      if (link.key === "home") return activeSection === "";
    }
    return false;
  };

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      event.preventDefault();
      window.history.replaceState(null, "", "/");
      setActiveSection("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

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
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18 }}
        >
          <Link href="/" onClick={handleHomeClick} className="relative flex items-center">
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
        </motion.div>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link);

            if (link.external) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-200 py-1 text-[#F3EEE5]/80 hover:text-[#E7B847]"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#E7B847]/80 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={link.key === "home" ? handleHomeClick : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`group relative text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-200 py-1 ${
                  isActive
                    ? "text-[#E7B847]"
                    : "text-[#F3EEE5]/80 hover:text-[#E7B847]"
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={SPRING_PILL}
                    className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#E7B847]"
                  />
                ) : (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#E7B847]/80 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4 lg:gap-5">
          <MagneticButton strength={0.16} maxOffset={5}>
            <a
              href={siteConfig.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center justify-center gap-2 bg-[#E7B847] hover:bg-[#F3CE70] text-[#100F0E] font-semibold text-xs tracking-wider uppercase px-5 py-2.5 rounded-full shadow-md transition-colors duration-200"
            >
              <span className="relative w-3.5 h-3.5 shrink-0">
                <Image
                  src="/assets/dn/07_icons/ink/icon-fork-spoon-ink.webp"
                  alt=""
                  fill
                  className="object-contain"
                />
              </span>
              <span>Order Online</span>
            </a>
          </MagneticButton>
        </div>

        {/* Mobile & Tablet Actions (up to 767px) */}
        <div className="flex md:hidden items-center gap-2">
          <motion.a
            whileTap={buttonTapSquash}
            href={siteConfig.orderOnlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-[#E7B847] active:bg-[#F3CE70] text-[#100F0E] font-semibold text-[11px] tracking-wider uppercase px-3.5 py-2 rounded-full"
          >
            <span>Order</span>
          </motion.a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F3EEE5] active:bg-white/5 rounded-full transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.div
                  key="close-icon"
                  initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
                  transition={{ duration: 0.16 }}
                  className="relative w-5 h-5"
                >
                  <Image
                    src="/assets/dn/07_icons/white/icon-close-white.webp"
                    alt="Close menu"
                    fill
                    className="object-contain"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="menu-icon"
                  initial={{ opacity: 0, rotate: 45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.85 }}
                  transition={{ duration: 0.16 }}
                  className="relative w-5 h-5"
                >
                  <Image
                    src="/assets/dn/07_icons/white/icon-menu-white.webp"
                    alt="Open menu"
                    fill
                    className="object-contain"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Discreet scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E7B847]/75 origin-left transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Mobile & Tablet Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            variants={mobileDrawerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            style={{ transformOrigin: "top center" }}
            className="md:hidden bg-[#12100F]/98 backdrop-blur-md border-b border-white/10 px-5 pt-3 pb-6 space-y-4 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link);
                return (
                  <motion.div key={link.label} variants={mobileDrawerItemVariants}>
                    {link.external ? (
                      <a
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
                        href={link.href}
                        onClick={
                          link.key === "home"
                            ? handleHomeClick
                            : () => setMobileMenuOpen(false)
                        }
                        aria-current={isActive ? "page" : undefined}
                        className={`block text-sm uppercase tracking-wider font-medium py-2.5 border-b border-white/[0.04] transition-colors ${
                          isActive
                            ? "text-[#E7B847]"
                            : "text-[#F3EEE5] hover:text-[#E7B847]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </nav>

            <motion.div variants={mobileDrawerItemVariants} className="pt-2">
              <motion.a
                whileTap={buttonTapSquash}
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
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
