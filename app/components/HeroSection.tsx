"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Check, Copy, ExternalLink, Sparkles, ShieldCheck } from "lucide-react";
import {
  CONTRACT_ADDRESS,
  SURVIVOR_ASSETS,
  SURVIVOR_LINKS,
} from "../data/survivorContent";

const MARQUEE_ITEMS = [
  "SURVIVOR TOKEN",
  "DEDICATED IN HONOR OF WOMEN",
  "10,000,000,000 TOTAL SUPPLY",
  "CONTRACT RENOUNCED",
  "100-YEAR LOCKED LIQUIDITY",
  "TRUE BURN MECHANISM",
  "100% COMMUNITY DRIVEN",
  "BULLRUN ECOSYSTEM",
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const crestY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTRACT_ADDRESS;
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore fallback errors
      }
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-0"
    >
      {/* Parallax Golden Dust Backdrop */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="absolute inset-0 z-0 scale-110"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SURVIVOR_ASSETS.heroBackground}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="w-full h-full object-contain opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/85 via-[#050507]/55 to-[#050507]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.16)_0%,rgba(5,5,7,0.88)_70%)]" />
      </motion.div>

      {/* Subtle Royal Grid Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 luxury-grid-overlay opacity-50 pointer-events-none z-[1]"
      />

      {/* Bottom Flanking Golden Crests (images/newimg.png from original site) */}
      <motion.div
        style={{ y: crestY }}
        initial={{ opacity: 0, x: -70 }}
        animate={{ opacity: 0.9, x: 0 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden lg:block absolute bottom-12 left-0 z-[2] w-60 xl:w-72"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SURVIVOR_ASSETS.heroSideCrest}
          alt=""
          className="w-full h-auto object-contain drop-shadow-[0_0_28px_rgba(212,175,55,0.45)] animate-levitate"
        />
      </motion.div>
      <motion.div
        style={{ y: crestY }}
        initial={{ opacity: 0, x: 70 }}
        animate={{ opacity: 0.9, x: 0 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden lg:block absolute bottom-12 right-0 z-[2] w-60 xl:w-72"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SURVIVOR_ASSETS.heroSideCrest}
          alt=""
          className="w-full h-auto object-contain scale-x-[-1] drop-shadow-[0_0_28px_rgba(212,175,55,0.45)] animate-levitate"
        />
      </motion.div>

      {/* Main Hero Stage */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col items-center justify-center py-10 sm:py-16"
      >
        {/* Top Dual Animated Banner Emblems + Centerpiece */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left Banner GIF */}
          <motion.div
            initial={{ opacity: 0, x: -45, y: -25 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-6 rounded-3xl bg-[#d4af37]/20 blur-2xl animate-halo pointer-events-none" />
              <div className="relative w-fit p-2 rounded-3xl border border-[#d4af37]/35 bg-[#0a090d]/70 backdrop-blur-xl shadow-[0_0_50px_rgba(212,175,55,0.25)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SURVIVOR_ASSETS.bannerLogo}
                  alt="SURVIVOR Banner Emblem"
                  className="block w-36 sm:w-44 lg:w-48 h-auto object-contain rounded-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Center Editorial Crown & CTA Hub */}
          <div className="lg:col-span-6 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 backdrop-blur-md text-[11px] font-semibold tracking-[0.28em] uppercase text-[#fceaa6] mb-6 shadow-[0_0_30px_rgba(212,175,55,0.2)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#fceaa6]" />
              <span>Welcome to the Home of Survivors</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-cinzel)] text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-[0.14em] uppercase gold-text-gradient drop-shadow-[0_12px_35px_rgba(212,175,55,0.3)]"
            >
              SURVIVOR
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22 }}
              className="mt-5 max-w-xl font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#e9e0cc] leading-relaxed"
            >
              The first Token ever dedicated, in honor of women from all parts of
              the world — redefining standards of empowerment in Blockchain.
            </motion.p>

            {/* Primary Luxury Action Buttons (BUY & DEX TOOLS) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
            >
              <a
                href={SURVIVOR_LINKS.uniswap}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-gold px-9 py-4 rounded-xl font-[family-name:var(--font-cinzel)] text-sm sm:text-base font-extrabold tracking-[0.22em] uppercase inline-flex items-center gap-2.5"
              >
                <span>BUY</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={SURVIVOR_LINKS.dextools}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-obsidian px-8 py-4 rounded-xl font-[family-name:var(--font-cinzel)] text-sm sm:text-base font-bold tracking-[0.2em] uppercase inline-flex items-center gap-2.5"
              >
                <span>DEX TOOLS</span>
                <ExternalLink className="w-4 h-4 text-[#d4af37]" />
              </a>
            </motion.div>

            {/* SURVIVOR CONTRACT ADDRESS Luxury Vault Pill */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.46 }}
              className="mt-9 w-full max-w-2xl"
            >
              <div className="luxury-glass-gold rounded-2xl p-4 sm:p-5 flex flex-col gap-3">
                <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-[family-name:var(--font-cinzel)] font-semibold tracking-[0.22em] uppercase text-[#fceaa6]">
                  <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                  <span>SURVIVOR CONTRACT ADDRESS</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl bg-[#07060a]/85 border border-[#d4af37]/30 px-4 py-3">
                  <code className="font-[family-name:var(--font-mono)] text-xs sm:text-sm text-[#f7f4ec] break-all tracking-wider select-all">
                    {CONTRACT_ADDRESS}
                  </code>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-luxury-gold text-xs font-extrabold tracking-[0.18em] uppercase cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Banner GIF */}
          <motion.div
            initial={{ opacity: 0, x: 45, y: -25 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 flex justify-center"
          >
            <div className="relative group">
              <div className="absolute -inset-6 rounded-3xl bg-[#d4af37]/20 blur-2xl animate-halo pointer-events-none" />
              <div className="relative w-fit p-2 rounded-3xl border border-[#d4af37]/35 bg-[#0a090d]/70 backdrop-blur-xl shadow-[0_0_50px_rgba(212,175,55,0.25)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SURVIVOR_ASSETS.bannerLogo}
                  alt="SURVIVOR Banner Emblem"
                  className="block w-36 sm:w-44 lg:w-48 h-auto object-contain rounded-2xl"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile Flanking Crests */}
        <div className="flex lg:hidden items-center justify-center gap-8 mt-8 opacity-85">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SURVIVOR_ASSETS.heroSideCrest}
            alt=""
            className="w-28 h-auto object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SURVIVOR_ASSETS.heroSideCrest}
            alt=""
            className="w-28 h-auto object-contain scale-x-[-1] drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          />
        </div>
      </motion.div>

      {/* Luxury Marquee Ticker Ribbon */}
      <div className="relative z-10 w-full border-y border-[#d4af37]/30 bg-[#09080c]/90 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="font-[family-name:var(--font-cinzel)] text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-[#fceaa6]/90 px-6">
                {item}
              </span>
              <span className="w-2 h-2 rotate-45 bg-[#d4af37] shadow-[0_0_10px_#d4af37]" />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            className="fixed bottom-6 right-6 z-[90] flex items-center gap-3 px-5 py-3.5 rounded-2xl luxury-glass-gold shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <div className="w-7 h-7 rounded-full bg-[#d4af37] text-[#050507] flex items-center justify-center">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#fceaa6]">
                Contract Copied
              </p>
              <p className="text-[11px] font-[family-name:var(--font-mono)] text-[#cfc6b2]">
                {CONTRACT_ADDRESS.slice(0, 10)}...{CONTRACT_ADDRESS.slice(-8)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
