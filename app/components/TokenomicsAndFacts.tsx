"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Flame, Lock, ShieldCheck, Users } from "lucide-react";
import securityShowcase from "../../public/images/security-showcase.jpg";
import { FactsCheckSection } from "./FactsCheckSection";
import {
  GoldDivider,
  LuxuryReveal,
  SectionTitleStrip,
} from "./MotionPrimitives";
import "./TokenomicsSection.css";

export { FactsCheckSection };

const TOKENOMICS_MECHANICS = [
  {
    icon: Flame,
    title: "1% True Burn",
    detail: "1% buy and 1% sell burn permanently reduces total supply for hyper-deflation.",
  },
  {
    icon: CheckCircle2,
    title: "100% To Liquidity Pool",
    detail: "Every SURVIVOR token entered the Liquidity Pool so holders can trade freely.",
  },
  {
    icon: Users,
    title: "No Team • No Presale",
    detail: "Zero developer tokens, no presale, and no whitelist — pure stealth fair launch.",
  },
] as const;

const SECURITY_BOXES = [
  {
    num: "01",
    tag: "Immutable",
    icon: ShieldCheck,
    title: "Contract Renounced",
    body: "Renouncing a smart contract means the contract creator no longer has control over it. No one can mint new tokens, raise taxes, blacklist wallets, or trigger dangerous functions.",
    badge: "Mint & Tax Control Disabled",
  },
  {
    num: "02",
    tag: "100-Year Lock",
    icon: Lock,
    title: "Liquidity Locked 100 Years",
    body: "The Tax Wallet has been blacklisted and locked for 100 years, preventing anyone from rescuing the liquidity tax wallet and keeping the BULLRUN Ecosystem safe and secure.",
    badge: "Tax Wallet Blacklisted",
  },
  {
    num: "03",
    tag: "Decentralized",
    icon: Users,
    title: "100% Fair & Community Driven",
    body: "Zero team tokens, no presale, and no whitelist. 100% of SURVIVOR tokens went into the Liquidity Pool — fully decentralized, transparent, and driven by the community.",
    badge: "0% Team Allocation • 100% LP",
  },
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
      <p className="font-[family-name:var(--font-cinzel)] text-sm sm:text-base font-extrabold tracking-[0.28em] uppercase text-[#ffe8ad] drop-shadow-[0_2px_10px_rgba(2,5,16,0.95)]">
        Total &amp; Maximum Supply
      </p>
      <h2
        id="tokenomics-title"
        className="mt-3 font-[family-name:var(--font-cinzel)] text-[clamp(2.15rem,8vw,5.65rem)] font-extrabold tracking-[0.04em] leading-none tabular-nums ts-supply-figure"
      >
        {display}
      </h2>
      <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-white">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#fceaa6]/50 bg-[#d4af37]/20 text-[#fff3cc]">
          <ShieldCheck className="w-4 h-4 text-[#ffe28a]" aria-hidden="true" />
          Contract Renounced
        </span>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#fceaa6]/45 bg-[#080c1c]/90 text-[#ffe8ad]">
          <Lock className="w-4 h-4 text-[#ffe28a]" aria-hidden="true" />
          Tax Wallet Blacklisted
        </span>
      </div>
    </div>
  );
}

export function TokenomicsSection({ afterSupply }: { afterSupply?: ReactNode }) {
  return (
    <>
      {/* TOKENOMICS / TOTAL SUPPLY SECTION */}
      <section
        id="tokenomics"
        aria-labelledby="tokenomics-title"
        className="ts-section"
      >
        <SectionTitleStrip
          title="SURVIVOR SOLID TOKENOMICS"
          risingLights
          tagline="TOTAL SUPPLY 10,000,000,000 • CONTRACT RENOUNCED • LP LOCKED 100 YEARS"
        />
        <div aria-hidden="true" className="ts-orbit-bg" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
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

              <p className="max-w-3xl mx-auto text-center font-[family-name:var(--font-lora)] text-base sm:text-xl font-bold text-[#ffffff] leading-relaxed drop-shadow-[0_2px_10px_rgba(2,5,16,0.95)]">
                The Tax Wallet Has Been Blacklisted, And The Contract Has Been
                Renounced. Preventing anyone From Rescuing the tax wallet From the
                Blacklist.
              </p>

              {/* 4-Metric Telemetry Strip */}
              <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {SUPPLY_HIGHLIGHTS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#d4af37]/35 bg-[#070a16]/85 px-4 py-4 text-center"
                  >
                    <span
                      className={`block font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl font-extrabold tracking-[0.06em] ${stat.accent ? "text-[#ffe494]" : "text-[#ffffff]"
                        }`}
                    >
                      {stat.value}
                    </span>
                    <span className="mt-1.5 block text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#efe7d6]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* 3 Compact Tokenomics Mechanics Highlights */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
                {TOKENOMICS_MECHANICS.map((mech) => {
                  const Icon = mech.icon;
                  return (
                    <div
                      key={mech.title}
                      className="rounded-2xl border border-[#d4af37]/25 bg-[#050812]/80 px-5 py-4 flex items-start gap-3.5"
                    >
                      <span className="mt-0.5 w-9 h-9 rounded-xl border border-[#d4af37]/40 bg-[#d4af37]/12 flex items-center justify-center shrink-0 text-[#ffe494]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-[family-name:var(--font-cinzel)] text-sm font-extrabold uppercase tracking-[0.08em] text-[#ffe494]">
                          {mech.title}
                        </h3>
                        <p className="mt-1 font-[family-name:var(--font-lora)] text-xs sm:text-sm font-semibold text-[#e6dfd2] leading-relaxed">
                          {mech.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </LuxuryReveal>

          {/* 3 Dedicated Security Boxes Below */}
          <div className="mt-12">
            <LuxuryReveal direction="down" className="flex justify-center mb-6">
              <span className="ts-kicker">Security &amp; Protection</span>
            </LuxuryReveal>

            <LuxuryReveal direction="up" delay={0.08} className="mb-8">
              <div className="rounded-3xl overflow-hidden ornate-gold-frame bg-[#060914]">
                <Image
                  src={securityShowcase}
                  alt="SURVIVOR Security: Safe and Secure, LP Locked 100 Years, Tax Wallet Renounced and Blacklisted, 1% True Burn, Fully Decentralized, Contract Renounced."
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="block w-full h-auto"
                />
              </div>
            </LuxuryReveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SECURITY_BOXES.map((box, idx) => {
                const Icon = box.icon;
                return (
                  <motion.article
                    key={box.title}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -6 }}
                    className="ts-pillar-card group p-6 sm:p-8 flex flex-col"
                  >
                    {/* Top Meta Row */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/12 text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#ffe494]">
                        {box.tag}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-[family-name:var(--font-cormorant)] italic text-3xl font-bold leading-none text-[#d4af37]/30 group-hover:text-[#fceaa6]/60 transition-colors duration-300"
                      >
                        {box.num}
                      </span>
                    </div>

                    {/* Vector Security Medallion */}
                    <div className="mb-5 w-14 h-14 rounded-2xl border border-[#d4af37]/45 bg-gradient-to-br from-[#141a30] to-[#070912] flex items-center justify-center text-[#ffe494] shadow-[0_10px_28px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,243,196,0.18)] group-hover:border-[#fceaa6]/75 group-hover:scale-105 transition-all duration-300">
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>

                    {/* Security Title */}
                    <h3 className="font-[family-name:var(--font-cinzel)] text-lg sm:text-xl font-extrabold uppercase tracking-[0.06em] text-[#ffffff] group-hover:text-[#ffe494] leading-snug transition-colors">
                      {box.title}
                    </h3>

                    <div className="my-3.5 w-14 h-px bg-gradient-to-r from-[#d4af37]/80 to-transparent" />

                    <p className="font-[family-name:var(--font-lora)] text-[15px] sm:text-base font-bold text-[#f3ece0] leading-relaxed flex-1">
                      {box.body}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#d4af37]/20 flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#ffe494]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{box.badge}</span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {afterSupply}
    </>
  );
}

export function TokenomicsAndFacts({ afterSupply }: { afterSupply?: ReactNode }) {
  return (
    <>
      <TokenomicsSection afterSupply={afterSupply} />
      <FactsCheckSection />
    </>
  );
}
