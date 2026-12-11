"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LISTING_LINKS, NAV_LINKS, SURVIVOR_ASSETS, SURVIVOR_LINKS } from "../data/survivorContent";

function ListingLinks({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  return (
    <div
      role="group"
      aria-label="Survivor token listings"
      className={`flex shrink-0 divide-x divide-[#d4af37]/40 overflow-hidden rounded-xl border border-[#d4af37]/50 bg-[#100e15]/80 ${className}`}
    >
      {LISTING_LINKS.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="flex flex-1 items-center justify-center whitespace-nowrap px-3 py-3 text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#fceaa6] transition-colors hover:bg-[#d4af37]/15 focus-visible:bg-[#d4af37]/20"
        >
          {label}
        </a>
      ))}
    </div>
  );
}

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
    if (!mobileOpen) return;

    const desktopViewport = window.matchMedia("(min-width: 1120px)");
    const closeOnDesktop = () => {
      if (desktopViewport.matches) setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    desktopViewport.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = "";
      desktopViewport.removeEventListener("change", closeOnDesktop);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Main bar */}
        <div className="relative bg-[#06050a]/92 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.65)]">
          <div
            className={`mx-auto max-w-7xl px-4 sm:px-6 xl:px-8 flex items-center justify-between gap-3 xl:gap-6 transition-all duration-500 ${
              scrolled ? "h-16" : "h-[68px] sm:h-[72px]"
            }`}
          >
            {/* Brand */}
            <a
              href="#"
              aria-label="SURVIVOR Home"
              className="group flex shrink-0 items-center gap-3 focus:outline-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.headerLogo}
                alt="SURVIVOR Crest"
                className="h-14 w-14 sm:h-[60px] sm:w-[60px] object-contain transition-transform duration-500 group-hover:scale-110"
              />
              <span className="flex flex-col leading-none">
                <span className="font-[family-name:var(--font-cinzel)] text-xl sm:text-2xl font-black tracking-[0.2em] gold-text-gradient">
                  SURVIVOR
                </span>
                <span className="mt-1 hidden sm:block text-[9px] font-bold tracking-[0.42em] uppercase text-[#cfc6b2]/70">
                  Bullrun Ecosystem
                </span>
              </span>
            </a>

            <nav aria-label="Primary Navigation" className="hidden min-[1120px]:flex items-stretch self-stretch">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group relative flex flex-col items-center justify-center px-2 xl:px-4 text-[#ebe3d0] hover:text-[#fceaa6] transition-colors duration-300"
                >
                  <span className="whitespace-nowrap text-[11px] xl:text-xs font-extrabold tracking-[0.15em] uppercase">
                    {item.label}
                  </span>
                  <span className="absolute inset-x-3 bottom-0 h-[3px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#fceaa6] to-transparent group-hover:scale-x-100 transition-transform duration-300" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#d4af37]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              ))}
              <ListingLinks className="ml-2 self-center" />
            </nav>

            {/* CTA */}
            <div className="flex shrink-0 items-center gap-3">
              <a
                href={SURVIVOR_LINKS.uniswap}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex btn-luxury-gold items-center gap-2 rounded-full px-5 xl:px-7 py-3 text-xs font-extrabold tracking-[0.2em] uppercase"
              >
                <span>BUY SURVIVOR</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                className="min-[1120px]:hidden w-11 h-11 flex items-center justify-center border border-[#d4af37]/60 text-[#fceaa6] [clip-path:polygon(10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%,0_10px)]"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Ornamental bottom edge */}
          <div aria-hidden="true" className="relative h-[3px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent">
            <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#fceaa6] shadow-[0_0_12px_rgba(252,234,166,0.9)]" />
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
            className="fixed inset-0 z-40 min-[1120px]:hidden bg-[#050507]/95 backdrop-blur-2xl flex flex-col items-center overflow-y-auto px-6 pt-24 pb-6"
          >
            <div className="absolute inset-0 luxury-grid-overlay opacity-40 pointer-events-none" />
            <nav aria-label="Mobile Navigation" className="relative z-10 my-auto flex shrink-0 flex-col items-center gap-3 w-full max-w-sm">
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
              <ListingLinks className="w-full" onNavigate={() => setMobileOpen(false)} />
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
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
