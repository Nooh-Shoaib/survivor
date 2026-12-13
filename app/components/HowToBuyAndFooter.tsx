"use client";

import { SectionFireworks } from "./SectionFireworks";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import Image, { getImageProps, type StaticImageData } from "next/image";
import howToBuyBanner from "../../public/images/how-to-buy-survivor-banner.png";
import mobileHowToBuyBanner from "../../public/images/how-to-buy-survivor-banner-mobile.png";
import queenLetterBanner from "../../public/images/survivor-queen-awino-letter-banner.png";
import mobileQueenLetterBanner from "../../public/images/survivor-queen-awino-letter-banner-mobile.png";
import sheChangedTheGameBanner from "../../public/images/she-changed-the-game-banner.png";
import disclaimerBanner from "../../public/images/survivor-disclaimer-banner.png";
import mobileDisclaimerBanner from "../../public/images/survivor-disclaimer-banner-mobile.png";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  Copy,
  Flame,
  LineChart,
  Mail,
  Send,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import {
  EthereumDiamondIcon,
  TwitterXIcon,
  YoutubeBrandIcon,
} from "./BrandIcons";
import {
  CONTRACT_ADDRESS,
  DISCLAIMER_TEXT,
  HOW_TO_BUY_STEPS,
  SURVIVOR_ASSETS,
  SURVIVOR_LINKS,
} from "../data/survivorContent";
import { LuxuryReveal, SectionTitleStrip } from "./MotionPrimitives";
import "./HowToBuy.css";

const howToBuyBannerAlt =
  "How to buy Survivor Token. Get a wallet, fund it with ETH, connect to Uniswap, and swap ETH for SURVIVOR.";

const { props: mobileHowToBuyBannerProps } = getImageProps({
  src: mobileHowToBuyBanner,
  alt: howToBuyBannerAlt,
  sizes: "100vw",
});

function ResponsiveBanner({
  desktop,
  mobile,
  alt,
}: {
  desktop: StaticImageData;
  mobile?: StaticImageData;
  alt: string;
}) {
  const sizes = "100vw";
  const { props: { alt: imageAlt, ...desktopProps } } = getImageProps({
    src: desktop,
    alt,
    sizes,
    className: "block h-auto w-full",
  });
  const mobileSrcSet = mobile
    ? getImageProps({ src: mobile, alt, sizes }).props.srcSet
    : undefined;

  return (
    <picture className="home-banner relative block">
      {mobile && mobileSrcSet && (
        <source
          media="(max-width: 620px)"
          srcSet={mobileSrcSet}
          sizes={sizes}
          width={mobile.width}
          height={mobile.height}
        />
      )}
      <img {...desktopProps} alt={imageAlt} />
    </picture>
  );
}

function renderStepIcon(step: string, icon: string | null, title: string) {
  if (icon) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon}
        alt={title}
        className="w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
      />
    );
  }

  if (step === "02") {
    return <EthereumDiamondIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#fceaa6]" />;
  }

  return <ArrowLeftRight className="w-6 h-6 sm:w-7 sm:h-7 text-[#fceaa6]" />;
}

export function HowToBuyAndFooter({ afterHowToBuy }: { afterHowToBuy?: ReactNode }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copyAddress() {
    let copied = false;

    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      copied = true;
    } catch {
      const selection = document.createElement("textarea");
      selection.value = CONTRACT_ADDRESS;
      selection.style.cssText = "position:fixed;left:-9999px;top:0";
      const previousFocus = document.activeElement;
      document.body.appendChild(selection);
      try {
        selection.select();
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        selection.remove();
        if (previousFocus instanceof HTMLElement) previousFocus.focus();
      }
    }

    setCopyStatus(copied ? "copied" : "failed");
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyStatus("idle"), 2500);
  }

  return (
    <>
      <div className="home-banner htb-banner">
        <picture className="block">
          <source
            media="(max-width: 620px)"
            srcSet={mobileHowToBuyBannerProps.srcSet}
            sizes={mobileHowToBuyBannerProps.sizes}
            width={mobileHowToBuyBanner.width}
            height={mobileHowToBuyBanner.height}
          />
          <Image
            src={howToBuyBanner}
            alt={howToBuyBannerAlt}
            sizes="100vw"
            className="block h-auto w-full"
          />
        </picture>
        <a
          className="htb-banner-buy"
          href={SURVIVOR_LINKS.uniswap}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Buy Survivor on Uniswap"
        />
        <code className="htb-banner-address" aria-label={`Survivor contract address: ${CONTRACT_ADDRESS}`}>
          {CONTRACT_ADDRESS}
        </code>
        <button
          type="button"
          className="htb-banner-copy"
          aria-label="Copy Survivor contract address from banner"
          onClick={copyAddress}
        >
          {copyStatus === "copied" && <Check aria-hidden="true" />}
        </button>
      </div>
      {/* HOW TO BUY SURVIVOR SECTION */}
      <section
        id="how-to-buy"
        aria-labelledby="how-to-buy-title"
        className="htb-section"
      >
        <SectionFireworks />
        <SectionTitleStrip
          id="how-to-buy-title"
          title="HOW TO BUY SURVIVOR TOKEN"
        // tagline="ETHEREUM ERC-20 • 1% TRUE BURN • SET 2% SLIPPAGE"
        />
        <div aria-hidden="true" className="htb-rings" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-9">
            <LuxuryReveal direction="up" delay={0.08}>
              <p className="font-[family-name:var(--font-lora)] text-base sm:text-lg font-bold leading-relaxed text-[#ffffff] drop-shadow-[0_2px_12px_rgba(2,5,16,0.95)]">
                Join the SURVIVOR movement on Ethereum in four straightforward
                steps. Prepare your wallet, copy the verified contract below,
                and complete your swap on Uniswap.
              </p>
            </LuxuryReveal>
          </div>

          {/* CONTRACT & SWAP — full-width card */}
          <LuxuryReveal direction="up" delay={0.2}>
            <div className="htb-concierge-card p-6 sm:p-8">
                  {/* Corner Gold Hairline Brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#fceaa6]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#fceaa6]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-[#fceaa6]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-[#fceaa6]/50"
                  />


              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <span className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#f2ce98]">
                      Verified Contract
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#fceaa6]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Ethereum ERC-20
                    </span>
                  </div>

                  {/* Contract Address Box + Copy Action */}
                  <div className="rounded-xl border border-[#d4af37]/30 bg-[#060509]/90 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <code className="font-[family-name:var(--font-mono)] text-xs sm:text-[13px] text-[#fff4d4] break-all select-all leading-relaxed">
                      {CONTRACT_ADDRESS}
                    </code>
                    <button
                      type="button"
                      onClick={copyAddress}
                      aria-label="Copy SURVIVOR contract address"
                      className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-bold tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer ${copyStatus === "copied"
                        ? "bg-emerald-500/20 border border-emerald-400/60 text-emerald-200"
                        : "bg-[#d4af37]/15 border border-[#d4af37]/45 text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#08070a]"
                        }`}
                    >
                      {copyStatus === "copied" ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <span
                    role="status"
                    className={
                      copyStatus === "failed"
                        ? "block mt-2 text-xs text-amber-200"
                        : "sr-only"
                    }
                  >
                    {copyStatus === "copied" && "SURVIVOR contract address copied."}
                    {copyStatus === "failed" &&
                      "Could not copy automatically. Select the contract address to copy manually."}
                  </span>

                  <div className="mt-4 pt-4 border-t border-[#d4af37]/20 flex items-center gap-2.5 text-xs text-[#cfc6b2]/85 font-[family-name:var(--font-lora)]">
                    <ShieldCheck
                      className="w-4 h-4 shrink-0 text-[#d4af37]"
                      aria-hidden="true"
                    />
                    <span>
                      Contract renounced · Liquidity locked 100 years · No team tokens
                    </span>
                  </div>

                </div>
                <div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl border border-[#d4af37]/20 bg-[#08070c]/80 px-3 py-2.5 text-center">
                      <span className="block text-[10px] tracking-[0.18em] uppercase text-[#cfc6b2]/75">
                        Network
                      </span>
                      <span className="mt-0.5 block font-[family-name:var(--font-cinzel)] text-xs sm:text-sm font-bold text-[#f7f4ec]">
                        Ethereum
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#d4af37]/20 bg-[#08070c]/80 px-3 py-2.5 text-center">
                      <span className="block text-[10px] tracking-[0.18em] uppercase text-[#cfc6b2]/75">
                        True Burn
                      </span>
                      <span className="mt-0.5 block font-[family-name:var(--font-cinzel)] text-xs sm:text-sm font-bold text-[#fceaa6]">
                        1% Tax
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#d4af37]/35 bg-[#d4af37]/10 px-3 py-2.5 text-center">
                      <span className="block text-[10px] tracking-[0.18em] uppercase text-[#f2ce98]">
                        Slippage
                      </span>
                      <span className="mt-0.5 block font-[family-name:var(--font-cinzel)] text-xs sm:text-sm font-bold text-[#fff3c4]">
                        Set 2%
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <motion.a
                      href={SURVIVOR_LINKS.uniswap}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl btn-luxury-gold font-[family-name:var(--font-cinzel)] text-xs font-extrabold tracking-[0.14em] uppercase whitespace-nowrap"
                    >
                      <Wallet className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>BUY ON UNISWAP</span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </motion.a>

                    <a
                      href={SURVIVOR_LINKS.dextools}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl btn-luxury-obsidian font-[family-name:var(--font-cinzel)] text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap"
                    >
                      <LineChart className="w-4 h-4 shrink-0 text-[#d4af37]" aria-hidden="true" />
                      <span>DEXTOOLS</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>


                </div>
              </div>
            </div>
          </LuxuryReveal>

          {/* 4 STEPS — grid */}
          <ol className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {HOW_TO_BUY_STEPS.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative"
              >
                    <div className="htb-step-card h-full flex flex-col p-5 sm:p-6">
                      {/* Watermark Step Numeral */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute top-3 right-5 font-[family-name:var(--font-cormorant)] italic text-5xl sm:text-6xl font-bold leading-none text-[#d4af37]/[0.09] group-hover:text-[#fceaa6]/[0.18] transition-colors duration-500"
                      >
                        {item.step}
                      </span>

                      <div className="flex flex-col sm:flex-row flex-1 items-start gap-4 sm:gap-5">
                        {/* Icon Medallion */}
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shrink-0 border border-[#d4af37]/35 bg-gradient-to-br from-[#191522] to-[#08070c] flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,243,196,0.16)] group-hover:border-[#fceaa6]/65 transition-colors duration-300">
                          {renderStepIcon(item.step, item.icon, item.title)}
                        </div>

                        <div className="flex-1 min-w-0 w-full h-full flex flex-col pr-0 sm:pr-10">
                          <div className="flex flex-wrap items-center gap-2.5 mb-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/12 text-[10px] font-bold tracking-[0.24em] uppercase text-[#fceaa6]">
                              Step {item.step}
                            </span>
                            <h3 className="font-[family-name:var(--font-cinzel)] text-base sm:text-[17px] font-bold tracking-[0.08em] uppercase text-[#f7f4ec] group-hover:text-[#fff3c4] transition-colors">
                              {item.title}
                            </h3>
                          </div>

                          <p className="font-[family-name:var(--font-lora)] text-sm sm:text-[15.5px] font-semibold leading-relaxed text-[#f3ece0]">
                            {item.body}
                          </p>

                          {/* Contextual Step Micro-Actions */}
                          <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                            {item.step === "01" && (
                              <a
                                href="https://metamask.io/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d4af37]/30 bg-[#08070c]/80 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ce98] hover:border-[#fceaa6] hover:text-[#fff3c4] transition-colors"
                              >
                                <span>metamask.io</span>
                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}

                            {item.step === "02" && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d4af37]/25 bg-[#08070c]/75 text-[11px] font-medium tracking-[0.1em] uppercase text-[#cfc6b2]">
                                Gas &amp; Swap Asset: ETH
                              </span>
                            )}

                            {item.step === "03" && (
                              <>
                                <button
                                  type="button"
                                  onClick={copyAddress}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/12 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#08070a] transition-colors cursor-pointer"
                                >
                                  {copyStatus === "copied" ? (
                                    <>
                                      <Check className="w-3 h-3" aria-hidden="true" />
                                      <span>Address Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" aria-hidden="true" />
                                      <span>Copy Token Address</span>
                                    </>
                                  )}
                                </button>
                                <a
                                  href={SURVIVOR_LINKS.uniswap}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d4af37]/30 bg-[#08070c]/80 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#f2ce98] hover:border-[#fceaa6] hover:text-[#fff3c4] transition-colors"
                                >
                                  <span>app.uniswap.org</span>
                                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                </a>
                              </>
                            )}

                            {item.step === "04" && (
                              <>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/15 text-[11px] font-bold tracking-[0.14em] uppercase text-[#fff3c4]">
                                  Slippage: 2%
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/35 bg-amber-500/10 text-[11px] font-semibold tracking-[0.12em] uppercase text-amber-200">
                                  <Flame className="w-3 h-3 text-amber-400" aria-hidden="true" />
                                  1% Buy / Sell Tax
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {afterHowToBuy}

      {/* QUEEN LETTER BANNER — ABOVE DISCLAIMER */}
      <SectionTitleStrip title="BEAUTIFUL BRAVE AND DETERMINED QUEEN" />
      <ResponsiveBanner
        desktop={queenLetterBanner}
        mobile={mobileQueenLetterBanner}
        alt="A letter to the beautiful, brave, and determined Queen. You are worthy. You are a Survivor. You are a Queen."
      />

      <SectionTitleStrip title="SHE CHANGED THE GAME" />
      <ResponsiveBanner
        desktop={sheChangedTheGameBanner}
        alt="She remembered who she was and the game changed. When a woman knows her worth, no challenge can stop her, no dream is too big, and no game is ever the same again."
      />

      <div className="end-group relative">
        <SectionFireworks />
      {/* BRAND + SOCIALS — ABOVE DISCLAIMER */}
      <section className="relative pt-12 pb-2 sm:pt-16 sm:pb-3 px-4 sm:px-6 lg:px-8 bg-[#050507]">
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center justify-center gap-6 text-center">
          <a href="#home" aria-label="SURVIVOR Home" className="flex flex-col items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SURVIVOR_ASSETS.headerLogo}
              alt="SURVIVOR Crest"
              className="h-20 w-20 sm:h-24 sm:w-24 object-contain drop-shadow-[0_0_18px_rgba(252,234,166,0.45)]"
            />
            <span className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl font-black tracking-[0.2em] gold-text-gradient">
              SURVIVOR
            </span>
          </a>
          <div className="flex flex-col items-center justify-center gap-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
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
                href={SURVIVOR_LINKS.blockspot}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SURVIVOR on Blockspot"
                title="Blockspot Listing"
                className="w-11 h-11 rounded-full border border-[#d4af37]/40 bg-[#0c0b10] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SURVIVOR_ASSETS.blockspotLogo}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-auto"
                />
              </a>
              <a
                href={SURVIVOR_LINKS.email}
                aria-label="Email"
                className="w-11 h-11 rounded-full border border-[#d4af37]/40 bg-[#0c0b10] flex items-center justify-center text-[#fceaa6] hover:bg-[#d4af37] hover:text-[#050507] transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </section>

      <section className="disclaimer-banner relative" aria-label="Disclaimer">
        <ResponsiveBanner desktop={disclaimerBanner} mobile={mobileDisclaimerBanner} alt="" />
        <div className="disclaimer-banner-copy">
          <p>{DISCLAIMER_TEXT}</p>
        </div>
      </section>

      {/* LUXURY FOOTER */}
      <footer className="relative overflow-hidden pt-12 pb-32 px-4 sm:px-6 lg:px-8 bg-[#050507]">
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center justify-center gap-6 text-center">

          <div className="text-center">
            <p className="font-[family-name:var(--font-lora)] text-sm sm:text-base text-[#cfc6b2]">
              © 2026 By SURVIVORS. All Rights Reserved.
            </p>
            <a
              href={SURVIVOR_LINKS.blockspot}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-2 inline-flex items-center gap-1.5 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.22em] uppercase text-[#f2ce98] hover:text-[#fceaa6] transition-colors"
            >
              <span>View on Blockspot</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Two opposing golden waves: opposite phase and direction, seamless loops */}
        <div className="footer-waves" aria-hidden="true">
          <svg className="footer-wave footer-wave--mid" viewBox="0 0 2880 120" preserveAspectRatio="none">
            <defs>
              <linearGradient id="fw-back" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d4af37" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="#8a6a1c" stopOpacity="0.35" />
                <stop offset="1" stopColor="#1a1204" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <path d="M0,40 C120,10 360,70 480,40 C600,10 840,70 960,40 C1080,10 1320,70 1440,40 C1560,10 1800,70 1920,40 C2040,10 2280,70 2400,40 C2520,10 2760,70 2880,40 L2880,120 L0,120 Z" fill="url(#fw-back)" />
            <path d="M0,40 C120,10 360,70 480,40 C600,10 840,70 960,40 C1080,10 1320,70 1440,40 C1560,10 1800,70 1920,40 C2040,10 2280,70 2400,40 C2520,10 2760,70 2880,40 " fill="none" stroke="rgba(252,234,166,0.55)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg className="footer-wave footer-wave--front" viewBox="0 0 2880 120" preserveAspectRatio="none">
            <defs>
              <linearGradient id="fw-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff1b8" stopOpacity="0.9" />
                <stop offset="0.3" stopColor="#e2b53f" stopOpacity="0.65" />
                <stop offset="1" stopColor="#6b4c0e" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <path d="M0,62 C120,92 360,32 480,62 C600,92 840,32 960,62 C1080,92 1320,32 1440,62 C1560,92 1800,32 1920,62 C2040,92 2280,32 2400,62 C2520,92 2760,32 2880,62 L2880,120 L0,120 Z" fill="url(#fw-gold)" />
            <path d="M0,62 C120,92 360,32 480,62 C600,92 840,32 960,62 C1080,92 1320,32 1440,62 C1560,92 1800,32 1920,62 C2040,92 2280,32 2400,62 C2520,92 2760,32 2880,62 " fill="none" stroke="rgba(255,244,200,0.95)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </footer>
      </div>
    </>
  );
}
