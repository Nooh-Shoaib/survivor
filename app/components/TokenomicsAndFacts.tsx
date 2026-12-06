"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Flame, Lock, ShieldCheck, Sparkles } from "lucide-react";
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
import "./TokenomicsSection.css";

const PILLAR_META = [
  { num: "01", tag: "Immutable" },
  { num: "02", tag: "Hyper-Deflationary" },
  { num: "03", tag: "100-Year Lock" },
  { num: "04", tag: "Fair Launch" },
  { num: "05", tag: "Full Liquidity" },
  { num: "06", tag: "Decentralized" },
] as const;

const SUPPLY_HIGHLIGHTS = [
  { label: "Liquidity Pool", value: "100%", accent: false },
  { label: "Buy & Sell Burn", value: "1% / 1%", accent: true },
  { label: "Liquidity Lock", value: "100 YRS", accent: false },
  { label: "Team / Presale", value: "0%", accent: true },
] as const;

function AnimatedSupplyCounter() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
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

  return (
    <div ref={ref} className="text-center">
      <p className="font-[family-name:var(--font-cinzel)] text-xs sm:text-sm font-bold tracking-[0.32em] uppercase text-[#f2ce98]">
        Total &amp; Maximum Supply
      </p>
      <h2
        id="tokenomics-title"
        className="mt-3 font-[family-name:var(--font-cinzel)] text-[clamp(2.1rem,6.8vw,5.25rem)] font-extrabold tracking-[0.04em] leading-none tabular-nums ts-supply-figure"
      >
        {display}
      </h2>
      <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#dfd5c3]">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 text-[#fceaa6]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" aria-hidden="true" />
          Contract Renounced
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d4af37]/35 bg-[#08070c]/85 text-[#f2ce98]">
          <Lock className="w-3.5 h-3.5 text-[#d4af37]" aria-hidden="true" />
          Tax Wallet Blacklisted
        </span>
      </div>
    </div>
  );
}

export function TokenomicsAndFacts({ afterSupply }: { afterSupply?: ReactNode }) {
  const [mobileTokenVisible, setMobileTokenVisible] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <>
      {/* TOKENOMICS / TOTAL SUPPLY SECTION */}
      <section
        id="tokenomics"
        aria-labelledby="tokenomics-title"
        className="ts-section"
      >
        <div aria-hidden="true" className="ts-orbit-bg" />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Editorial Kicker */}
          <LuxuryReveal direction="down" className="flex justify-center mb-6">
            <span className="ts-kicker">Solid Tokenomics</span>
          </LuxuryReveal>

          {/* Heroic Supply Monolith */}
          <LuxuryReveal direction="up" delay={0.06}>
            <div className="ts-monolith p-7 sm:p-10 lg:p-12">
              {/* Corner Gold Hairline Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-[#fceaa6]/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-[#fceaa6]/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-[#fceaa6]/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-[#fceaa6]/50"
              />

              <AnimatedSupplyCounter />

              <GoldDivider className="my-7 max-w-md" />

              <p className="max-w-3xl mx-auto text-center font-[family-name:var(--font-lora)] text-base sm:text-lg text-[#e1d8c6] leading-relaxed">
                The Tax Wallet Has Been Blacklisted, And The Contract Has Been
                Renounced. Preventing anyone From Rescuing the tax wallet From the
                Blacklist.
              </p>

              {/* 4-Metric Telemetry Strip */}
              <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {SUPPLY_HIGHLIGHTS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#d4af37]/25 bg-[#07060b]/80 px-4 py-4 text-center"
                  >
                    <span
                      className={`block font-[family-name:var(--font-cinzel)] text-xl sm:text-2xl font-extrabold tracking-[0.06em] ${
                        stat.accent ? "text-[#fceaa6]" : "text-[#f7f4ec]"
                      }`}
                    >
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#cfc6b2]/80">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </LuxuryReveal>

          {/* Mobile Tokenomics Artwork Showcase */}
          {mobileTokenVisible && (
            <LuxuryReveal
              direction="zoom"
              className="md:hidden mt-10 max-w-sm mx-auto rounded-2xl overflow-hidden ornate-gold-frame"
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

          {/* 6 Architectural Tokenomics Pillars */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOKENOMICS_CARDS.map((card, idx) => {
              const meta = PILLAR_META[idx] ?? {
                num: String(idx + 1).padStart(2, "0"),
                tag: "Verified",
              };

              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="ts-pillar-card group p-6 sm:p-7 flex flex-col"
                >
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 text-[10px] font-bold tracking-[0.22em] uppercase text-[#fceaa6]">
                      {meta.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-[family-name:var(--font-cormorant)] italic text-3xl font-bold leading-none text-[#d4af37]/25 group-hover:text-[#fceaa6]/50 transition-colors duration-300"
                    >
                      {meta.num}
                    </span>
                  </div>

                  {/* Artwork Medallion */}
                  <div className="mb-5 w-20 h-20 rounded-2xl border border-[#d4af37]/35 bg-[#07060a]/90 p-2.5 flex items-center justify-center overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,243,196,0.14)] group-hover:border-[#fceaa6]/60 group-hover:scale-[1.04] transition-all duration-400">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.image}
                      alt={card.title}
                      className={`w-full h-full object-contain rounded-lg ${
                        card.invert ? "invert brightness-110" : ""
                      }`}
                    />
                  </div>

                  {/* Pillar Heading */}
                  <h3 className="font-[family-name:var(--font-cinzel)] text-base sm:text-lg font-bold uppercase tracking-[0.07em] text-[#f7f4ec] group-hover:text-[#fceaa6] whitespace-pre-line leading-snug transition-colors">
                    {card.title}
                  </h3>

                  <div className="my-3.5 w-14 h-px bg-gradient-to-r from-[#d4af37]/75 to-transparent" />

                  <p className="font-[family-name:var(--font-lora)] text-sm sm:text-[15.5px] text-[#dcd3c0] leading-relaxed">
                    {card.body}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {afterSupply}

      {/* FACTS CHECK & TRUE BURN MECHANISM VIDEO SECTION */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#08070c] desktop-text-wave">
        {/* Flanking Crests */}
        {/* <motion.img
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
        /> */}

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
