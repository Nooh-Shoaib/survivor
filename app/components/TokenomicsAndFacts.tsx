"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Flame, Shield, Sparkles } from "lucide-react";
import {
  FACTS_CHECK_ITEMS,
  SURVIVOR_ASSETS,
  TOKENOMICS_CARDS,
} from "../data/survivorContent";
import {
  GoldDivider,
  LuxuryReveal,
  SectionHeading,
} from "./MotionPrimitives";

function AnimatedSupplyCounter() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState("10,000,000,000");

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    const target = 10_000_000_000;

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.floor(target * eased);
      setDisplay(current.toLocaleString("en-US"));
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay("10,000,000,000");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const [prefix, ...rest] = display.split(",");
  const suffix = rest.join(",");

  return (
    <div ref={ref} className="text-center">
      <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.08em] uppercase text-[#f7f4ec]">
        TOTAL SUPPLY:{" "}
        <span className="inline-block">
          {prefix},
          <span className="gold-text-gradient">{suffix}</span>
        </span>
      </h2>
    </div>
  );
}

export function TokenomicsAndFacts({ afterSupply }: { afterSupply?: ReactNode }) {
  const [mobileTokenVisible, setMobileTokenVisible] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <>
      {/* TOKENOMICS SECTION */}
      <section
        id="tokenomics"
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#07060a] via-[#0c0a11] to-[#060508]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[#d4af37]/10 blur-[150px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <LuxuryReveal direction="down" className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#fceaa6] text-[11px] font-semibold tracking-[0.28em] uppercase">
              <Shield className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Solid Tokenomics</span>
            </span>
          </LuxuryReveal>

          <AnimatedSupplyCounter />

          <LuxuryReveal direction="up" delay={0.12}>
            <p className="mt-5 max-w-3xl mx-auto text-center font-[family-name:var(--font-lora)] text-base sm:text-xl text-[#ddd4c1] leading-relaxed">
              The Tax Wallet Has Been Blacklisted, And The Contract Has Been
              Renounced. Preventing anyone From Rescuing the tax wallet From the
              Blacklist.
            </p>
          </LuxuryReveal>

          <GoldDivider className="my-10" />

          {/* Mobile Tokenomics Artwork Showcase (from original site) */}
          {mobileTokenVisible && (
            <LuxuryReveal
              direction="zoom"
              className="md:hidden mb-10 max-w-sm mx-auto rounded-2xl overflow-hidden ornate-gold-frame"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SURVIVOR_ASSETS.mobileTokenImg}
                alt="SURVIVOR Tokenomics Overview"
                onError={() => setMobileTokenVisible(false)}
                className="w-full h-auto object-contain"
              />
            </LuxuryReveal>
          )}

          {/* 6 Luxury Tokenomics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {TOKENOMICS_CARDS.map((card, idx) => (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl p-7 sm:p-8 luxury-glass overflow-hidden flex flex-col items-center text-center transition-shadow duration-500 hover:shadow-[0_28px_70px_-15px_rgba(212,175,55,0.32)] hover:border-[#fceaa6]/60"
              >
                {/* Top Metallic Accent Bar */}
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[2px] bg-gradient-to-r from-transparent via-[#fceaa6] to-transparent opacity-70 group-hover:w-full transition-all duration-500" />

                {/* Corner Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[#d4af37]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Icon / Artwork */}
                <div className="relative mb-6 w-fit max-w-[160px] mx-auto rounded-2xl border border-[#d4af37]/40 bg-[#08070b]/90 p-2 flex items-center justify-center overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-500">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.title}
                    className={`block w-auto h-auto max-h-28 max-w-full object-contain rounded-xl ${
                      card.invert ? "invert brightness-110" : ""
                    }`}
                  />
                </div>

                <h3 className="font-[family-name:var(--font-cinzel)] text-lg sm:text-xl font-bold uppercase tracking-[0.08em] text-[#fceaa6] whitespace-pre-line leading-snug mb-4">
                  {card.title}
                </h3>

                <p className="font-[family-name:var(--font-lora)] text-sm sm:text-base text-[#dcd3c0] leading-relaxed">
                  {card.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {afterSupply}

      {/* FACTS CHECK & TRUE BURN MECHANISM VIDEO SECTION */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#08070c]">
        {/* Flanking Crests */}
        <motion.img
          src={SURVIVOR_ASSETS.ornamentCrest}
          alt=""
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 0.7, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="hidden xl:block absolute top-8 left-[8%] w-40 h-40 object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.45)] animate-levitate pointer-events-none"
        />
        <motion.img
          src={SURVIVOR_ASSETS.ornamentCrest}
          alt=""
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 0.7, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="hidden xl:block absolute top-8 right-[8%] w-40 h-40 object-contain drop-shadow-[0_0_24px_rgba(212,175,55,0.45)] animate-levitate pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Verified Foundation"
            title={
              <>
                <span className="gold-text-gradient">FACTS</span> CHECK
              </>
            }
          />

          <div className="mt-10 luxury-glass-gold rounded-[2rem] p-6 sm:p-10 lg:p-12 shadow-[0_0_60px_rgba(212,175,55,0.16)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Checklist */}
              <div className="lg:col-span-6 space-y-3">
                {FACTS_CHECK_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-[#07060a]/75 border border-[#d4af37]/25 hover:border-[#fceaa6]/60 transition-colors"
                  >
                    {item.icon === "flame" ? (
                      <span className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-400/60 flex items-center justify-center shrink-0">
                        <Flame className="w-4 h-4 text-amber-400" />
                      </span>
                    ) : (
                      <span className="w-7 h-7 rounded-full bg-emerald-500/15 border border-emerald-400/55 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      </span>
                    )}
                    <span className="font-[family-name:var(--font-lora)] text-base sm:text-lg font-medium text-[#f7f4ec] tracking-wide">
                      - {item.label}{" "}
                      <span className="ml-1" aria-hidden="true">
                        {item.icon === "flame" ? "🔥" : "✅"}
                      </span>
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Right True Burn Mechanism Video Showcase */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <LuxuryReveal direction="down" className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#fceaa6]/85 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Hyper-Deflationary Engine</span>
                  </div>
                  <h3 className="font-[family-name:var(--font-cinzel)] text-xl sm:text-2xl lg:text-3xl font-bold tracking-[0.08em] uppercase gold-text-gradient">
                    SURVIVOR TRUE BURN MECHANISM
                  </h3>
                </LuxuryReveal>

                <LuxuryReveal direction="zoom" delay={0.12} className="w-full max-w-md">
                  <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-[#fceaa6] via-[#d4af37] to-[#7a5b12] shadow-[0_20px_60px_rgba(212,175,55,0.3)]">
                    <div className="rounded-[1.35rem] overflow-hidden bg-[#050507]">
                      {videoFailed ? (
                        <div className="relative p-8 flex flex-col items-center justify-center text-center min-h-[280px]">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_70%)]" />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={SURVIVOR_ASSETS.bannerLogo}
                            alt="SURVIVOR True Burn Mechanism"
                            className="relative w-44 h-44 object-contain mb-4 drop-shadow-[0_0_24px_rgba(212,175,55,0.5)]"
                          />
                          <p className="relative font-[family-name:var(--font-cinzel)] text-sm font-bold tracking-[0.2em] uppercase text-[#fceaa6]">
                            1% Buy • 1% Sell True Burn
                          </p>
                          <p className="relative mt-1.5 text-xs text-[#cfc6b2]">
                            Hyper-Deflationary Scarcity Engine
                          </p>
                        </div>
                      ) : (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          controls
                          poster={SURVIVOR_ASSETS.bannerLogo}
                          onError={() => setVideoFailed(true)}
                          className="w-full h-auto block rounded-[1.35rem]"
                        >
                          <source
                            src={SURVIVOR_ASSETS.burnVideo}
                            type="video/mp4"
                          />
                          Your browser does not support the video tag.
                        </video>
                      )}
                    </div>
                  </div>
                </LuxuryReveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
