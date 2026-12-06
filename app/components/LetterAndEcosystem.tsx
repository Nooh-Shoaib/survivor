"use client";

import { motion } from "framer-motion";
import { Send, Globe } from "lucide-react";
import { TwitterXIcon, YoutubeBrandIcon } from "./BrandIcons";
import {
  ECOSYSTEM_TOKENS,
  SURVIVOR_ASSETS,
} from "../data/survivorContent";
import {
  GoldDivider,
  SectionHeading,
} from "./MotionPrimitives";

export function LetterAndEcosystem() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t-2 border-[#d4af37]/50 overflow-hidden bg-[#050507]">
      {/* Background (images/bg_1230.jpg) */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SURVIVOR_ASSETS.ecosystemBackground}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="w-full h-full object-contain opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-[#050507]/70 to-[#050507]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Ecosystem Partners"
          title={
            <>
              BULLRUN{" "}
              <span className="gold-text-gradient">ECOSYSTEM TOKENS</span>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {ECOSYSTEM_TOKENS.map((token, idx) => (
            <motion.div
              key={token.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -10 }}
              className="group relative rounded-3xl p-8 luxury-glass flex flex-col items-center text-center transition-all duration-500 hover:border-[#fceaa6]/65 hover:shadow-[0_28px_70px_-15px_rgba(212,175,55,0.3)]"
            >
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 mb-6 flex items-center justify-center">
                <div className="absolute inset-4 rounded-full bg-[#d4af37]/15 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={token.image}
                  alt={token.name}
                  className="relative w-full h-full object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <a
                href={token.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl font-extrabold tracking-[0.12em] uppercase gold-text-gradient hover:opacity-90 transition-opacity"
              >
                {token.name}
              </a>

              <GoldDivider className="my-5 max-w-[160px]" />

              <div className="flex items-center justify-center gap-3.5">
                <a
                  href={token.socials.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${token.name} Website`}
                  className="w-10 h-10 rounded-full border border-[#d4af37]/40 bg-[#0b0a0f] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a
                  href={token.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${token.name} Twitter`}
                  className="w-10 h-10 rounded-full border border-[#d4af37]/40 bg-[#0b0a0f] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300"
                >
                  <TwitterXIcon className="w-4 h-4" />
                </a>
                <a
                  href={token.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${token.name} Telegram`}
                  className="w-10 h-10 rounded-full border border-[#d4af37]/40 bg-[#0b0a0f] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300"
                >
                  <Send className="w-4 h-4" />
                </a>
                {"youtube" in token.socials && token.socials.youtube && (
                  <a
                    href={token.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${token.name} YouTube`}
                    className="w-10 h-10 rounded-full border border-[#d4af37]/40 bg-[#0b0a0f] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300"
                  >
                    <YoutubeBrandIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
