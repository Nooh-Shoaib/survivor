"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import welcomeHero from "../../public/images/survivor-welcome-hero.png";
import welcomeHeroMobile from "../../public/images/survivor-welcome-hero-mobile.png";
import { CONTRACT_ADDRESS, SURVIVOR_LINKS } from "../data/survivorContent";
import "./HeroSection.css";

const { props: { alt: heroAlt, ...heroImageProps } } = getImageProps({
  src: welcomeHero,
  alt: "Welcome to Survivor.ws, Home of the Queens. Five crowned women in gold armor. Success is all we know. Empower women, build wealth, create opportunity, achieve financial freedom, generate generational wealth.",
  sizes: "100vw",
  className: "queens-hero-artwork",
  fetchPriority: "high",
  loading: "eager",
});

const { props: mobileHeroProps } = getImageProps({
  src: welcomeHeroMobile,
  alt: heroAlt,
  sizes: "100vw",
});

export function HeroSection() {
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
    <section id="home" aria-labelledby="hero-title" className="queens-hero">
      <h1 id="hero-title" className="sr-only">
        Survivor.ws. Welcome to the Home of Survivor Queens.
      </h1>

      <div className="queens-hero-stage">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={mobileHeroProps.srcSet ?? mobileHeroProps.src}
            sizes={mobileHeroProps.sizes}
            width={welcomeHeroMobile.width}
            height={welcomeHeroMobile.height}
          />
          <img {...heroImageProps} alt={heroAlt} />
        </picture>

        {/* Buttons sit over the three empty purple pills in the artwork on
            desktop and on the mobile artwork's own pills on phones. */}
        <div className="queens-hero-actions">
          <a
            href={SURVIVOR_LINKS.uniswap}
            target="_blank"
            rel="noopener noreferrer"
            className="queens-hero-btn queens-hero-btn--buy"
          >
            BUY SURVIVOR
          </a>
          <button
            type="button"
            className="queens-hero-btn queens-hero-btn--copy"
            onClick={copyAddress}
            title={CONTRACT_ADDRESS}
            aria-label={`Copy contract address ${CONTRACT_ADDRESS}`}
          >
            {copyStatus === "copied" ? "COPIED" : "COPY CONTRACT"}
          </button>
          <a
            href={SURVIVOR_LINKS.dextools}
            target="_blank"
            rel="noopener noreferrer"
            className="queens-hero-btn queens-hero-btn--dextools"
          >
            DEXTOOLS
          </a>
        </div>

        <span
          role="status"
          className={copyStatus === "failed" ? "queens-hero-copy-error" : "sr-only"}
        >
          {copyStatus === "copied" && "Contract address copied."}
          {copyStatus === "failed" && "Couldn’t copy. Contract address: " + CONTRACT_ADDRESS}
        </span>
      </div>
    </section>
  );
}
