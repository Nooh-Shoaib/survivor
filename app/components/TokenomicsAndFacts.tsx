"use client";

import { SectionFireworks } from "./SectionFireworks";
import { getImageProps } from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Droplet, Flame, Globe, Lock, ShieldCheck } from "lucide-react";
import securityShowcase from "../../public/images/security-showcase-purple.png";
import mobileSecurityShowcase from "../../public/images/security-showcase-purple-mobile.jpg";
import { FactsCheckSection } from "./FactsCheckSection";
import {
  GoldDivider,
  LuxuryReveal,
  SectionTitleStrip,
} from "./MotionPrimitives";
import "./TokenomicsSection.css";

export { FactsCheckSection };

const securityImageOptions = {
  alt: "SURVIVOR security overview showing the 100-year liquidity lock, the blacklisted tax wallet, 1% true burn, and contract renunciation.",
  sizes: "100vw",
};
const { props: securityImage } = getImageProps({
  ...securityImageOptions,
  src: securityShowcase,
  className: "block w-full h-auto",
});
const { props: mobileSecurityImage } = getImageProps({
  ...securityImageOptions,
  src: mobileSecurityShowcase,
});

const FAIR_LAUNCH_CARDS = [
  {
    icon: Lock,
    kicker: "FAIR LAUNCH GUARANTEE",
    title: "NO TEAM TOKENS · NO PRESALE · NO WHITELIST",
    description:
      "Developers received zero free token allocations. There was no private sale or whitelist advantage prior to launch, ensuring complete fairness for every investor from day one.",
  },
  {
    icon: Droplet,
    kicker: "LIQUIDITY ALLOCATION",
    title: "100% OF TOKENS TO LIQUIDITY POOL",
    description:
      "100% of all tokens were paired directly into the public Liquidity Pool at launch, creating the deepest possible trading floor and empowering holders to exit or enter freely.",
  },
  {
    icon: Globe,
    kicker: "DECENTRALIZED MOVEMENT",
    title: "100% COMMUNITY DRIVEN · 100% TRANSPARENT",
    description:
      "Ownership is permanently renounced with zero administrative backdoor control. The community leads the charge in true decentralized spirit — no minting, no tax hikes, no blacklisting.",
  },
] as const;

const SECURITY_BOXES = [
  {
    icon: Lock,
    tone: "lock",
    title: "LP Locked for 100 Years",
    body: "SURVIVOR reports that its liquidity pool tokens are locked for 100 years and that its tax wallet has been blacklisted.",
  },
  {
    icon: Flame,
    tone: "burn",
    title: "1% True Burn",
    body: "The True Burn mechanism permanently removes 1% of the tokens traded on each buy and sell, reducing the total token supply over time.",
  },
  {
    icon: ShieldCheck,
    tone: "contract",
    title: "Contract Renounced",
    body: "SURVIVOR reports that the creator renounced contract ownership, giving up access to functions reserved for the contract owner.",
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
        className="ts-section ts-section--supply"
      >
        <SectionFireworks />
        <SectionTitleStrip
          title="SURVIVOR SOLID TOKENOMICS"
          risingLights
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

              {/* 3 Fair Launch & Decentralization Cards */}
              <div className="ts-fair-grid">
                {FAIR_LAUNCH_CARDS.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <motion.article
                      key={card.kicker}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.65,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="ts-fair-card"
                    >
                      <span className="ts-fair-icon">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </span>
                      <span className="ts-fair-kicker">{card.kicker}</span>
                      <h3 className="ts-fair-title">{card.title}</h3>
                      <p className="ts-fair-desc">{card.description}</p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </LuxuryReveal>
        </div>

      </section>

      {/* SECURITY SHOWCASE BANNER — SECTION 1 */}
      <section
        id="security"
        aria-label="Security showcase"
        className="ts-section ts-section--security-showcase"
      >
        <SectionFireworks />
        <div className="relative z-10">
          <LuxuryReveal direction="up" delay={0.08}>
            <picture className="block w-full bg-[#060914]">
              <source
                media="(max-width: 767px)"
                srcSet={mobileSecurityImage.srcSet ?? mobileSecurityImage.src}
                sizes={mobileSecurityImage.sizes}
                width={mobileSecurityShowcase.width}
                height={mobileSecurityShowcase.height}
              />
              <img {...securityImage} alt={securityImage.alt} />
            </picture>
          </LuxuryReveal>
        </div>
      </section>

      {/* SECURITY CARDS — SEPARATE SECTION */}
      <section
        aria-label="Security"
        className="ts-section ts-section--security-cards"
      >
        <SectionFireworks />
        <div aria-hidden="true" className="ts-orbit-bg" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
          <LuxuryReveal direction="up" className="flex flex-col items-center text-center mb-8 sm:mb-10">
            {/* <span className="ts-kicker mb-3">Safe and Secure</span> */}
            <h3 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.06em] uppercase leading-[1.12] bg-gradient-to-b from-[#ffffff] via-[#dfe6ef] to-[#9aa4b1] bg-clip-text text-transparent drop-shadow-[0_3px_16px_rgba(210,228,255,0.45)]">
              SECURITY
            </h3>
          </LuxuryReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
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
                  className={`ts-security-card ts-security-card--${box.tone}`}
                >
                  <div className="ts-security-icon">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>

                  <h3 className="ts-security-title">
                    {box.title}
                  </h3>

                  <p className="ts-security-description">
                    {box.body}
                  </p>

                </motion.article>
              );
            })}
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
