"use client";

import { motion } from "framer-motion";
import {
  ABOUT_BULLRUN_COPY,
  ABOUT_SURVIVOR_PARAGRAPHS,
  MISSION_PARAGRAPHS,
  NARRATIVE_PARAGRAPHS,
  POSSIBILITARIAN_LINES,
  SURVIVOR_ASSETS,
  WELCOME_LINES,
} from "../data/survivorContent";
import {
  GoldDivider,
  LuxuryReveal,
  SectionHeading,
  TiltFrame,
} from "./MotionPrimitives";

export function EditorialSections() {
  return (
    <>
      {/* 1. WELCOME TO THE SURVIVOR WEBSITE */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#050507] via-[#0c0a10] to-[#070609]">
        {/* Ambient Radial Gold Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-[#d4af37]/10 blur-[140px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="relative flex items-center justify-center">
            {/* Decorative Floating Crests flanking heading */}
            <motion.img
              src={SURVIVOR_ASSETS.ornamentCrest}
              alt=""
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 0.75, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="hidden xl:block w-36 h-36 object-contain mr-6 drop-shadow-[0_0_24px_rgba(212,175,55,0.45)] animate-levitate"
            />
            <SectionHeading
              eyebrow="Welcome"
              title={
                <>
                  WELCOME TO THE{" "}
                  <span className="gold-text-gradient">SURVIVOR</span> WEBSITE
                  <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-[family-name:var(--font-cormorant)] italic font-semibold tracking-[0.12em] text-[#fceaa6]">
                    THE HOME OF SURVIVORS
                  </span>
                </>
              }
            />
            <motion.img
              src={SURVIVOR_ASSETS.ornamentCrest}
              alt=""
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 0.75, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="hidden xl:block w-36 h-36 object-contain ml-6 drop-shadow-[0_0_24px_rgba(212,175,55,0.45)] animate-levitate"
            />
          </div>

          {/* Centerpiece Stage with Flanking Floating Illustrations */}
          <div className="relative mt-10 flex flex-col items-center">
            <div className="relative w-full flex items-center justify-center gap-6 lg:gap-10">
              {/* Left Floating Accent (images/rimg01.png) */}
              <LuxuryReveal
                direction="right"
                className="hidden lg:flex w-56 xl:w-64 shrink-0 justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SURVIVOR_ASSETS.welcomeLeft}
                  alt="SURVIVOR Emblem Left"
                  className="w-full h-auto object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.5)] animate-levitate"
                />
              </LuxuryReveal>

              {/* Main Ornate Framed Portrait (images/imgmain.jpg) */}
              <LuxuryReveal direction="zoom" className="flex justify-center">
                <TiltFrame
                  src={SURVIVOR_ASSETS.welcomeMain}
                  alt="SURVIVOR Main Feature"
                  className="border-2 border-[#d4af37]/70"
                  imgClassName="max-h-[420px]"
                  badge="SURVIVOR • Women in Blockchain"
                />
              </LuxuryReveal>

              {/* Right Floating Accent (images/img_nsa.png) */}
              <LuxuryReveal
                direction="left"
                className="hidden lg:flex w-56 xl:w-64 shrink-0 justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SURVIVOR_ASSETS.welcomeRight}
                  alt="SURVIVOR Emblem Right"
                  className="w-full h-auto max-h-72 object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.5)] animate-levitate"
                />
              </LuxuryReveal>
            </div>

            {/* Mobile Floating Accents */}
            <div className="flex lg:hidden items-center justify-center gap-6 mt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.welcomeLeft}
                alt=""
                className="w-28 h-28 object-contain drop-shadow-[0_0_16px_rgba(212,175,55,0.45)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.welcomeRight}
                alt=""
                className="w-28 h-28 object-contain drop-shadow-[0_0_16px_rgba(212,175,55,0.45)]"
              />
            </div>

            {/* Welcome Editorial Copy Card */}
            <LuxuryReveal direction="up" delay={0.15} className="mt-10 w-full max-w-4xl">
              <div className="luxury-glass rounded-3xl p-7 sm:p-10 text-center space-y-3.5">
                {WELCOME_LINES.map((line, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.6 }}
                    className={`font-[family-name:var(--font-lora)] text-base sm:text-xl leading-relaxed ${
                      idx === 2
                        ? "font-[family-name:var(--font-cinzel)] font-bold tracking-[0.16em] text-[#fceaa6] py-1"
                        : "text-[#ebe3d0]"
                    }`}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            </LuxuryReveal>

            {/* Dual Luxury Gallery Row (survivor1.jpg & asdjkadl.jpg) */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 w-full max-w-4xl items-center">
              <LuxuryReveal direction="right" delay={0.1} className="flex justify-center">
                <TiltFrame
                  src={SURVIVOR_ASSETS.welcomeGallery1}
                  alt="SURVIVOR Community Showcase 1"
                  imgClassName="max-h-[380px]"
                />
              </LuxuryReveal>
              <LuxuryReveal direction="left" delay={0.18} className="flex justify-center">
                <TiltFrame
                  src={SURVIVOR_ASSETS.welcomeGallery2}
                  alt="SURVIVOR Community Showcase 2"
                  imgClassName="max-h-[380px]"
                />
              </LuxuryReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SURVIVOR */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#d4af37]/25 overflow-hidden bg-[#070609]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/4 w-[500px] h-[500px] rounded-full bg-[#d4af37]/8 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <LuxuryReveal direction="right" className="lg:col-span-5 flex justify-center">
            <TiltFrame
              src={SURVIVOR_ASSETS.aboutSurvivorImg}
              alt="About SURVIVOR"
              className="border-2 border-[#d4af37]/60"
            />
          </LuxuryReveal>

          <div className="lg:col-span-7 relative">
            {/* Corner Crest */}
            <motion.img
              src={SURVIVOR_ASSETS.ornamentCrest}
              alt=""
              initial={{ opacity: 0, rotate: -10 }}
              whileInView={{ opacity: 0.7, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="hidden sm:block absolute -top-10 right-0 w-28 h-28 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.45)] pointer-events-none"
            />

            <SectionHeading
              align="left"
              eyebrow="Our Identity"
              title={
                <>
                  ABOUT <span className="gold-text-gradient">SURVIVOR</span>
                </>
              }
            />

            <div className="space-y-5 mt-4">
              {ABOUT_SURVIVOR_PARAGRAPHS.map((para, idx) => (
                <LuxuryReveal key={idx} direction="up" delay={0.08 * idx}>
                  {para.bold ? (
                    <blockquote className="pl-5 border-l-2 border-[#d4af37] font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl font-semibold text-[#fceaa6] leading-relaxed bg-[#d4af37]/5 py-3 pr-4 rounded-r-xl">
                      {para.text}
                    </blockquote>
                  ) : (
                    <p className="font-[family-name:var(--font-lora)] text-base sm:text-lg text-[#e0d8c7] leading-relaxed">
                      {para.text}
                    </p>
                  )}
                </LuxuryReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE NARRATIVE OF A WOMAN */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#d4af37]/30 overflow-hidden bg-gradient-to-b from-[#09080d] to-[#060508]">
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <SectionHeading
              align="left"
              eyebrow="Strength & Resilience"
              title={
                <>
                  THE NARRATIVE OF A{" "}
                  <span className="gold-text-gradient">WOMAN</span>
                </>
              }
            />

            <div className="space-y-6 mt-4">
              {NARRATIVE_PARAGRAPHS.map((p, idx) => (
                <LuxuryReveal key={idx} direction="up" delay={0.1 * idx}>
                  <p className="font-[family-name:var(--font-lora)] text-base sm:text-lg text-[#e2dac9] leading-relaxed">
                    {p}
                  </p>
                </LuxuryReveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center relative">
            {/* Decorative Crest */}
            <motion.img
              src={SURVIVOR_ASSETS.ornamentCrest}
              alt=""
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.75, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="hidden md:block absolute -top-12 -left-10 w-36 h-36 object-contain drop-shadow-[0_0_25px_rgba(212,175,55,0.45)] z-20 pointer-events-none"
            />

            <LuxuryReveal direction="down" className="w-64 sm:w-80 mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.narrativeBadge}
                alt="She Remembered Who She Was and the Game Changed"
                className="w-full h-auto object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.4)]"
              />
            </LuxuryReveal>

            <LuxuryReveal direction="zoom" delay={0.15} className="flex justify-center">
              <TiltFrame
                src={SURVIVOR_ASSETS.narrativePhoto}
                alt="The Narrative of a Woman"
                className="border-2 border-[#d4af37]/60"
                imgClassName="max-h-[400px]"
              />
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* 4. ABOUT BULLRUN */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#d4af37]/20 overflow-hidden bg-[#050507]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.09)_0%,transparent_65%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <LuxuryReveal direction="right" className="lg:col-span-4 flex justify-center">
            <TiltFrame
              src={SURVIVOR_ASSETS.aboutBullrunLeft}
              alt="Bullrun Women Empowerment"
              imgClassName="max-h-[440px]"
            />
          </LuxuryReveal>

          <LuxuryReveal direction="zoom" className="lg:col-span-4">
            <div className="luxury-glass-gold rounded-3xl p-8 sm:p-10 text-center">
              <span className="inline-block text-[11px] font-semibold tracking-[0.28em] uppercase text-[#fceaa6]/85 mb-3">
                Ecosystem Origin
              </span>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl font-bold uppercase tracking-[0.08em] text-[#f7f4ec]">
                ABOUT <span className="gold-text-gradient">BULLRUN</span>
              </h2>
              <GoldDivider className="my-5" />
              <p className="font-[family-name:var(--font-lora)] text-base sm:text-lg text-[#ebe3d0] leading-relaxed">
                {ABOUT_BULLRUN_COPY}
              </p>
            </div>
          </LuxuryReveal>

          <LuxuryReveal direction="left" className="lg:col-span-4 flex justify-center">
            <TiltFrame
              src={SURVIVOR_ASSETS.aboutBullrunRight}
              alt="Bullrun Ecosystem Vision"
              imgClassName="max-h-[440px]"
            />
          </LuxuryReveal>
        </div>
      </section>

      {/* 5. MISSION AND PURPOSE */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#d4af37]/25 overflow-hidden bg-gradient-to-b from-[#07060a] to-[#0a080d]">
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <SectionHeading
              align="left"
              eyebrow="Global Impact"
              title={
                <>
                  <span className="gold-text-gradient">MISSION</span> AND{" "}
                  <span className="gold-text-gradient">PURPOSE</span>
                </>
              }
            />

            <div className="space-y-6 mt-4">
              {MISSION_PARAGRAPHS.map((p, idx) => (
                <LuxuryReveal key={idx} direction="up" delay={0.1 * idx}>
                  <p className="font-[family-name:var(--font-lora)] text-base sm:text-lg text-[#e4dccb] leading-relaxed">
                    {p}
                  </p>
                </LuxuryReveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center">
            <motion.img
              src={SURVIVOR_ASSETS.ornamentCrest}
              alt=""
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 0.75, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="hidden md:block absolute -top-10 -right-4 w-32 h-32 object-contain z-20 drop-shadow-[0_0_24px_rgba(212,175,55,0.5)] pointer-events-none"
            />
            <LuxuryReveal direction="left" className="flex justify-center">
              <TiltFrame
                src={SURVIVOR_ASSETS.missionPhoto}
                alt="Mission and Purpose"
                className="border-2 border-[#d4af37]/60"
                imgClassName="max-h-[420px]"
              />
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* 6. SHE IS A POSSIBILITARIAN */}
      <section className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-y-2 border-[#d4af37]/50 bg-[#050507] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,transparent_70%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <LuxuryReveal direction="right" className="lg:col-span-4 flex justify-center">
            <TiltFrame
              src={SURVIVOR_ASSETS.possibilitarianLeft}
              alt="Possibilitarian Left"
              className="border-2 border-[#d4af37]/60"
              imgClassName="max-h-[440px]"
            />
          </LuxuryReveal>

          <LuxuryReveal direction="zoom" className="lg:col-span-4">
            <div className="luxury-glass rounded-3xl p-7 sm:p-9 text-center flex flex-col items-center">
              {/* Header Artwork (images/hed1.png) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.possibilitarianHeader}
                alt="She is a Possibilitarian"
                className="w-full max-w-xs h-auto object-contain mb-4 drop-shadow-[0_0_22px_rgba(212,175,55,0.45)]"
              />
              <h2 className="font-[family-name:var(--font-cinzel)] text-xl sm:text-2xl font-bold tracking-[0.14em] uppercase gold-text-gradient mb-4">
                SHE IS A POSSIBILITARIAN
              </h2>
              <GoldDivider className="my-3" />
              <div className="space-y-3 mt-2">
                {POSSIBILITARIAN_LINES.map((line, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * idx, duration: 0.6 }}
                    className={`font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl leading-snug ${
                      idx === POSSIBILITARIAN_LINES.length - 1
                        ? "italic font-bold text-[#fceaa6] pt-2"
                        : "text-[#f2ece0]"
                    }`}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            </div>
          </LuxuryReveal>

          <LuxuryReveal direction="left" className="lg:col-span-4 flex justify-center">
            <TiltFrame
              src={SURVIVOR_ASSETS.possibilitarianRight}
              alt="Possibilitarian Right"
              className="border-2 border-[#d4af37]/60"
              imgClassName="max-h-[440px]"
            />
          </LuxuryReveal>
        </div>
      </section>
    </>
  );
}
