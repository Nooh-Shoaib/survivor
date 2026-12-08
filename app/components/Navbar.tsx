"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SURVIVOR_ASSETS, SURVIVOR_LINKS } from "../data/survivorContent";

const DESKTOP_NAV_LINKS = NAV_LINKS.filter(
  (item) => !("hideOnDesktop" in item && item.hideOnDesktop)
);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#07060a]/80 backdrop-blur-2xl border-b border-[#d4af37]/25 shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
            : "py-5 bg-gradient-to-b from-[#050507]/85 via-[#050507]/40 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Crest */}
          <a
            href="#"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="SURVIVOR Home"
          >
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full p-0.5 bg-gradient-to-br from-[#fceaa6]/60 via-[#d4af37]/30 to-transparent shadow-[0_0_25px_rgba(212,175,55,0.3)] group-hover:shadow-[0_0_32px_rgba(212,175,55,0.65)] transition-shadow duration-500">
              <div className="w-full h-full rounded-full bg-[#09080c] flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SURVIVOR_ASSETS.headerLogo}
                  alt="SURVIVOR Crest"
                  className="w-11 h-11 sm:w-12 sm:h-12 object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
            <div className="hidden xl:flex flex-col">
              <span className="font-[family-name:var(--font-cinzel)] text-lg font-bold tracking-[0.22em] gold-text-gradient">
                SURVIVOR
              </span>
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#cfc6b2]/70">
                Bullrun Ecosystem
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 px-2 lg:px-3 py-1.5 rounded-full border border-[#d4af37]/25 bg-[#0c0b10]/70 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,243,196,0.12)]"
          >
            {DESKTOP_NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group relative whitespace-nowrap px-2.5 xl:px-4 py-2 text-[10px] xl:text-xs font-semibold tracking-[0.14em] xl:tracking-[0.18em] uppercase text-[#ebe3d0] hover:text-[#fceaa6] transition-colors duration-300"
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute inset-0 rounded-full bg-[#d4af37]/0 group-hover:bg-[#d4af37]/12 transition-colors duration-300" />
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#fceaa6] to-transparent group-hover:w-3/4 transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={SURVIVOR_LINKS.uniswap}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-luxury-gold text-xs font-bold tracking-[0.2em] uppercase"
            >
              <span>BUY SURVIVOR</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={SURVIVOR_LINKS.blockspot}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View SURVIVOR on Blockspot"
              title="Blockspot Listing"
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-[#d4af37]/50 bg-[#0c0b10]/85 text-[10px] font-bold tracking-[0.16em] uppercase text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300 shadow-[0_0_18px_rgba(212,175,55,0.15)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.blockspotLogo}
                alt=""
                aria-hidden="true"
                className="h-4 w-auto"
              />
              <span>BLOCKSPOT</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden relative w-11 h-11 rounded-full border border-[#d4af37]/45 bg-[#0e0d12]/80 backdrop-blur-md flex items-center justify-center text-[#fceaa6] hover:border-[#fceaa6] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Luxury Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 md:hidden bg-[#050507]/95 backdrop-blur-2xl flex flex-col items-center justify-center px-6"
          >
            <div className="absolute inset-0 luxury-grid-overlay opacity-40 pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center gap-5 w-full max-w-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.ornamentCrest}
                alt="SURVIVOR Emblem"
                className="w-20 h-20 object-contain mb-2 drop-shadow-[0_0_24px_rgba(212,175,55,0.65)]"
              />
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  className="w-full py-3.5 text-center rounded-2xl border border-[#d4af37]/30 bg-[#100e15]/80 font-[family-name:var(--font-cinzel)] text-lg font-semibold tracking-[0.22em] uppercase text-[#fceaa6] hover:bg-[#d4af37]/15 transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href={SURVIVOR_LINKS.uniswap}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mt-2 w-full py-4 rounded-2xl btn-luxury-gold text-center font-bold tracking-[0.22em] uppercase text-sm"
              >
                BUY ON UNISWAP
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
