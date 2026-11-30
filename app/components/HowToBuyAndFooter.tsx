"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Send,
  ShieldAlert,
  Wallet,
} from "lucide-react";
import { TwitterXIcon, YoutubeBrandIcon } from "./BrandIcons";
import {
  DISCLAIMER_TEXT,
  HOW_TO_BUY_STEPS,
  SURVIVOR_ASSETS,
  SURVIVOR_LINKS,
} from "../data/survivorContent";
import { GoldDivider, LuxuryReveal } from "./MotionPrimitives";

export function HowToBuyAndFooter() {
  return (
    <>
      {/* HOW TO BUY SURVIVOR SECTION */}
      <section
        id="how-to-buy"
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#060508]"
      >
        {/* Golden Texture Background (images/gold-2.jpeg) */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SURVIVOR_ASSETS.howToBuyBackground}
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="w-full h-full object-contain opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060508] via-[#0a080c]/75 to-[#060508]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Heading */}
          <div className="mb-12 text-center lg:text-left">
            <LuxuryReveal direction="right">
              <p className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-6xl font-extrabold tracking-[0.12em] uppercase gold-text-gradient">
                SURVIVOR
              </p>
            </LuxuryReveal>
            <LuxuryReveal direction="right" delay={0.1}>
              <p className="mt-2 font-[family-name:var(--font-cinzel)] text-xl sm:text-3xl font-semibold tracking-[0.14em] uppercase text-[#f7f4ec]">
                HOW TO BUY SURVIVOR
              </p>
            </LuxuryReveal>
            <GoldDivider className="lg:mx-0 max-w-md mt-5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* 4 Alternating Luxury Step Cards */}
            <div className="lg:col-span-9 space-y-5">
              {HOW_TO_BUY_STEPS.map((item, idx) => {
                const isGold = item.accent === "gold";
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -36 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 6 }}
                    className={`rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6 transition-all duration-300 ${
                      isGold
                        ? "bg-gradient-to-r from-[#d4af37] via-[#e2c052] to-[#b88f22] text-[#09080b] shadow-[0_18px_50px_-12px_rgba(212,175,55,0.45)]"
                        : "luxury-glass text-[#f7f4ec] hover:border-[#fceaa6]/55"
                    }`}
                  >
                    {/* Step Icon / Number */}
                    <div
                      className={`w-20 h-20 rounded-2xl shrink-0 flex items-center justify-center p-3 ${
                        isGold
                          ? "bg-[#09080b]/15 border border-[#09080b]/25"
                          : "bg-[#07060a]/85 border border-[#d4af37]/35"
                      }`}
                    >
                      {item.icon ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.icon}
                          alt={item.title}
                          className="w-14 h-14 object-contain"
                        />
                      ) : (
                        <span
                          className={`font-[family-name:var(--font-cinzel)] text-2xl font-extrabold tracking-widest ${
                            isGold ? "text-[#09080b]" : "text-[#fceaa6]"
                          }`}
                        >
                          {item.step}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-1.5">
                        <span
                          className={`text-[11px] font-bold tracking-[0.25em] uppercase px-2.5 py-0.5 rounded-full ${
                            isGold
                              ? "bg-[#09080b]/15 text-[#09080b]"
                              : "bg-[#d4af37]/15 text-[#fceaa6]"
                          }`}
                        >
                          Step {item.step}
                        </span>
                        <h3 className="font-[family-name:var(--font-cinzel)] text-base sm:text-lg font-bold tracking-[0.08em] uppercase">
                          {item.title}
                        </h3>
                      </div>
                      <p
                        className={`font-[family-name:var(--font-lora)] text-sm sm:text-base leading-relaxed ${
                          isGold ? "text-[#141108] font-medium" : "text-[#e0d8c7]"
                        }`}
                      >
                        {item.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Side Illustration (images/rimg01.png) */}
            <LuxuryReveal
              direction="left"
              className="lg:col-span-3 flex justify-center lg:justify-end"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.welcomeLeft}
                alt="SURVIVOR How To Buy Emblem"
                className="w-56 sm:w-64 lg:w-full max-w-xs h-auto object-contain drop-shadow-[0_0_28px_rgba(212,175,55,0.5)] animate-levitate"
              />
            </LuxuryReveal>
          </div>

          {/* Animated Diamond-Accented BUY SURVIVOR CTA */}
          <LuxuryReveal
            direction="up"
            delay={0.2}
            className="mt-14 flex justify-center"
          >
            <motion.a
              href={SURVIVOR_LINKS.uniswap}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-4 px-10 py-5 rounded-2xl btn-luxury-gold font-[family-name:var(--font-cinzel)] text-base sm:text-xl font-extrabold tracking-[0.22em] uppercase"
            >
              <Wallet className="w-5 h-5" />
              <span>BUY SURVIVOR</span>
              <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.a>
          </LuxuryReveal>
        </div>
      </section>

      {/* DISCLAIMER SECTION */}
      <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t-2 border-[#d4af37]/50 bg-gradient-to-b from-[#131008] to-[#080705]">
        <div className="max-w-5xl mx-auto text-center">
          <LuxuryReveal direction="down" className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#fceaa6] text-[11px] font-semibold tracking-[0.28em] uppercase mb-4">
              <ShieldAlert className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Important Notice</span>
            </div>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl font-bold tracking-[0.14em] uppercase text-[#f7f4ec]">
              DISCLAIMER
            </h2>
          </LuxuryReveal>

          <LuxuryReveal direction="up" delay={0.12} className="mt-8">
            <div className="luxury-glass rounded-3xl p-7 sm:p-10 border border-[#d4af37]/50">
              <p className="font-[family-name:var(--font-lora)] text-sm sm:text-lg text-[#e3dac7] leading-relaxed">
                {DISCLAIMER_TEXT}
              </p>
            </div>
          </LuxuryReveal>
        </div>
      </section>

      {/* LUXURY FOOTER */}
      <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-[#d4af37]/30 bg-[#050507]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-3">
              <a
                href={SURVIVOR_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-11 h-11 rounded-full border border-[#d4af37]/40 bg-[#0c0b10] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href={SURVIVOR_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-11 h-11 rounded-full border border-[#d4af37]/40 bg-[#0c0b10] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
              >
                <TwitterXIcon className="w-4 h-4" />
              </a>
              <a
                href={SURVIVOR_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-11 h-11 rounded-full border border-[#d4af37]/40 bg-[#0c0b10] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
              >
                <YoutubeBrandIcon className="w-4 h-4" />
              </a>
              <a
                href={SURVIVOR_LINKS.email}
                aria-label="Email"
                className="w-11 h-11 rounded-full border border-[#d4af37]/40 bg-[#0c0b10] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <a
              href={SURVIVOR_LINKS.uniswap}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-full btn-luxury-gold font-[family-name:var(--font-cinzel)] text-xs font-extrabold tracking-[0.22em] uppercase inline-flex items-center gap-2"
            >
              <span>BUY NOW</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <p className="font-[family-name:var(--font-lora)] text-sm sm:text-base text-[#cfc6b2] text-center md:text-right">
            © 2024 By SURVIVORS. All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
