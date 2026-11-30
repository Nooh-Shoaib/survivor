"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Globe } from "lucide-react";
import { TwitterXIcon, YoutubeBrandIcon } from "./BrandIcons";
import {
  ECOSYSTEM_TOKENS,
  LETTER_PARAGRAPHS,
  LETTER_PORTRAITS,
  SURVIVOR_ASSETS,
} from "../data/survivorContent";
import {
  GoldDivider,
  LuxuryReveal,
  SectionHeading,
} from "./MotionPrimitives";

function PortraitMedallion({
  image,
  fallback,
  caption,
  index,
}: {
  image: string;
  fallback: string;
  caption: string;
  variant: "blob-left" | "circle-center" | "blob-right";
  index: number;
}) {
  const [src, setSrc] = useState(image);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#d4af37]/30 via-[#fceaa6]/15 to-transparent blur-xl group-hover:blur-2xl transition-all duration-500 animate-halo" />

        <div className="relative w-fit max-w-[280px] mx-auto rounded-2xl p-1.5 bg-gradient-to-br from-[#fceaa6] via-[#d4af37] to-[#8a6814] shadow-[0_0_40px_rgba(212,175,55,0.4)] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={caption}
            onError={() => {
              if (src !== fallback) setSrc(fallback);
            }}
            className="block w-auto h-auto max-w-full max-h-64 object-contain rounded-xl transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="mt-5 px-5 py-2 rounded-full border border-[#d4af37]/40 bg-[#0d0b11]/85">
        <span className="font-[family-name:var(--font-cinzel)] text-sm sm:text-base font-bold tracking-[0.18em] uppercase gold-text-gradient">
          {caption}
        </span>
      </div>
    </motion.div>
  );
}

export function LetterAndEcosystem() {
  return (
    <>
      {/* LETTER SECTION: YOU ARE A SURVIVOR */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#060508]">
        {/* Background Texture (images/shinybg.jpg) */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SURVIVOR_ASSETS.letterBackground}
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="w-full h-full object-contain opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060508] via-[#060508]/75 to-[#060508]" />
        </div>

        {/* Flanking Side Accents (smw.png & mads.png) */}
        <motion.img
          src={SURVIVOR_ASSETS.letterLeftAccent}
          alt=""
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 0.75, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="hidden xl:block absolute top-12 left-6 w-52 h-auto object-contain z-10 drop-shadow-[0_0_24px_rgba(212,175,55,0.4)] animate-levitate pointer-events-none"
        />
        <motion.img
          src={SURVIVOR_ASSETS.letterRightAccent}
          alt=""
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 0.75, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="hidden xl:block absolute top-12 right-6 w-52 h-auto object-contain z-10 drop-shadow-[0_0_24px_rgba(212,175,55,0.4)] animate-levitate pointer-events-none"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Header with Flanking Crests */}
          <div className="flex items-center justify-center gap-6">
            <motion.img
              src={SURVIVOR_ASSETS.ornamentCrest}
              alt=""
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 0.8, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="hidden md:block w-28 lg:w-36 h-auto object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.5)]"
            />

            <SectionHeading
              eyebrow="A Letter to Every Queen"
              title={
                <>
                  YOU ARE A{" "}
                  <span className="gold-text-gradient">SURVIVOR</span>
                </>
              }
              subtitle="BEAUTIFUL, BRAVE AND DETERMINED WOMEN."
            />

            <motion.img
              src={SURVIVOR_ASSETS.ornamentCrest}
              alt=""
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 0.8, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="hidden md:block w-28 lg:w-36 h-auto object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.5)]"
            />
          </div>

          {/* Letter Manuscript Card */}
          <LuxuryReveal direction="zoom" className="mt-8">
            <div className="relative luxury-glass-gold rounded-[2rem] p-7 sm:p-12 lg:p-14 max-w-4xl mx-auto shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]">
              <span className="pointer-events-none absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#fceaa6]/70" />
              <span className="pointer-events-none absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#fceaa6]/70" />
              <span className="pointer-events-none absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#fceaa6]/70" />
              <span className="pointer-events-none absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#fceaa6]/70" />

              <div className="space-y-5 text-center">
                {LETTER_PARAGRAPHS.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-[family-name:var(--font-lora)] text-base sm:text-xl text-[#f5efe2] leading-relaxed"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </div>
          </LuxuryReveal>

          {/* 3 Sculpted Portrait Medallions */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            {LETTER_PORTRAITS.map((portrait, idx) => (
              <PortraitMedallion
                key={portrait.caption}
                image={portrait.image}
                fallback={
                  idx === 0
                    ? SURVIVOR_ASSETS.welcomeGallery1
                    : SURVIVOR_ASSETS.welcomeGallery2
                }
                caption={portrait.caption}
                variant={portrait.variant}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BULLRUN ECOSYSTEM TOKENS SECTION */}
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
    </>
  );
}
