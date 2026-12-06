"use client";

import Image from "next/image";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import queensArtwork from "../../public/images/queens-hero.png";
import { CONTRACT_ADDRESS } from "../data/survivorContent";
import "./HeroSection.css";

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
        <Image
          src={queensArtwork}
          alt="Five women framed by gold bulls and blue waterfalls. Empowered women build wealth. Together we thrive. Women are unstoppable. Success is our birthright."
          className="queens-hero-artwork"
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
        />

        <div className="queens-hero-contract" role="group" aria-labelledby="hero-contract-label">
          <span className="queens-hero-label" id="hero-contract-label">Contract address</span>
          <code className="queens-hero-address">{CONTRACT_ADDRESS}</code>
          <button
            type="button"
            className="queens-hero-copy"
            onClick={copyAddress}
            aria-label="Copy contract address"
          >
            {copyStatus === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copyStatus === "copied" ? "Copied" : "Copy"}
          </button>
          <span
            role="status"
            className={copyStatus === "failed" ? "queens-hero-copy-error" : "sr-only"}
          >
            {copyStatus === "copied" && "Contract address copied."}
            {copyStatus === "failed" && "Couldn’t copy. Select the address to copy it manually."}
          </span>
        </div>
      </div>
    </section>
  );
}
