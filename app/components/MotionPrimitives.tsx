"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type RevealDirection = "up" | "down" | "left" | "right" | "zoom";

interface LuxuryRevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
}

export function LuxuryReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.85,
  className = "",
  ...rest
}: LuxuryRevealProps) {
  const getInitial = () => {
    switch (direction) {
      case "down":
        return { opacity: 0, y: -36 };
      case "left":
        return { opacity: 0, x: 48 };
      case "right":
        return { opacity: 0, x: -48 };
      case "zoom":
        return { opacity: 0, scale: 0.92 };
      case "up":
      default:
        return { opacity: 0, y: 36 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center w-full max-w-2xl mx-auto my-6 ${className}`}
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-right bg-gradient-to-l from-[#d4af37] via-[#d4af37]/40 to-transparent"
      />
      <motion.div
        initial={{ rotate: 0, scale: 0 }}
        whileInView={{ rotate: 45, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mx-4 w-3 h-3 border border-[#fceaa6] bg-[#d4af37]/30 shadow-[0_0_16px_rgba(212,175,55,0.8)]"
      />
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-left bg-gradient-to-r from-[#d4af37] via-[#d4af37]/40 to-transparent"
      />
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col ${isCenter ? "items-center text-center" : "items-start text-left"
        }`}
    >
      {eyebrow && (
        <LuxuryReveal direction="down" duration={0.6}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#fceaa6]/50 bg-[#080d1e]/85 text-[#ffe8ad] text-xs sm:text-sm font-extrabold tracking-[0.24em] uppercase mb-4 shadow-[0_0_24px_rgba(212,175,55,0.22)]">
            <span className="w-2 h-2 rounded-full bg-[#ffe494] animate-pulse" />
            {eyebrow}
          </span>
        </LuxuryReveal>
      )}
      <LuxuryReveal direction="up" delay={0.08}>
        <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.06em] uppercase leading-[1.12] text-[#ffffff] drop-shadow-[0_3px_18px_rgba(2,5,16,0.95)]">
          {title}
        </h2>
      </LuxuryReveal>
      {subtitle && (
        <LuxuryReveal direction="up" delay={0.16}>
          <p className="mt-4 max-w-3xl font-[family-name:var(--font-lora)] text-base sm:text-lg text-[#d7cfbe] leading-relaxed">
            {subtitle}
          </p>
        </LuxuryReveal>
      )}
      <GoldDivider className={isCenter ? "" : "mx-0 max-w-xs"} />
    </div>
  );
}

interface SectionTitleStripProps {
  id?: string;
  title: string;
  tagline?: string;
  risingLights?: boolean;
  className?: string;
}

export function SectionTitleStrip({
  id,
  title,
  tagline,
  risingLights = false,
  className = "",
}: SectionTitleStripProps) {
  return (
    <header className={`kw-title-strip ${className}`}>
      {risingLights && (
        <div className="survivor-rising-lights" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
      )}
      <div className="kw-title-strip-inner">
        <h2 id={id} className="kw-title-heading">
          {title}
        </h2>
        {tagline && (
          <p className="kw-title-tagline">
            <span aria-hidden="true">★</span>{" "}
            <span>{tagline}</span>{" "}
            <span aria-hidden="true">★</span>
          </p>
        )}
        <span aria-hidden="true" className="kw-title-underline" />
      </div>
    </header>
  );
}

const TICKER_ITEMS = [
  {
    text: "TOTAL SUPPLY: 10,000,000,000",
    color: "text-[#ffd55e]",
    glow: "0 0 8px rgba(255,213,94,0.95), 0 0 20px rgba(255,213,94,0.75), 0 0 36px rgba(255,213,94,0.5)",
  },
  {
    text: "LP LOCKED FOR 100 YEARS",
    color: "text-[#ff6358]",
    glow: "0 0 8px rgba(255,99,88,0.95), 0 0 20px rgba(255,99,88,0.75), 0 0 36px rgba(255,99,88,0.5)",
  },
  {
    text: "CONTRACT RENOUNCED",
    color: "text-[#ffffff]",
    glow: "0 0 8px rgba(255,255,255,0.95), 0 0 20px rgba(210,228,255,0.8), 0 0 36px rgba(180,210,255,0.55)",
  },
  {
    text: "1% BUY & 1% SELL TRUE BURN",
    color: "text-[#ffd55e]",
    glow: "0 0 8px rgba(255,213,94,0.95), 0 0 20px rgba(255,213,94,0.75), 0 0 36px rgba(255,213,94,0.5)",
  },
  {
    text: "100% SENT TO LIQUIDITY POOL",
    color: "text-[#4ade80]",
    glow: "0 0 8px rgba(74,222,128,0.95), 0 0 20px rgba(74,222,128,0.75), 0 0 36px rgba(74,222,128,0.5)",
  },
  {
    text: "TAX WALLET BLACKLISTED",
    color: "text-[#ffffff]",
    glow: "0 0 8px rgba(255,255,255,0.95), 0 0 20px rgba(210,228,255,0.8), 0 0 36px rgba(180,210,255,0.55)",
  },
  {
    text: "0% TEAM TOKENS • NO PRESALE • NO WHITELIST",
    color: "text-[#ff6358]",
    glow: "0 0 8px rgba(255,99,88,0.95), 0 0 20px rgba(255,99,88,0.75), 0 0 36px rgba(255,99,88,0.5)",
  },
] as const;

export function TokenomicsTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div
      aria-label="SURVIVOR tokenomics highlights"
      className="kw-ticker font-[family-name:var(--font-jakarta)]"
    >
      <div className="kw-ticker-track">
        {repeated.map((item, idx) => (
          <span
            key={`${item.text}-${idx}`}
            aria-hidden={idx >= TICKER_ITEMS.length}
            className="inline-flex items-center shrink-0"
          >
            <span
              style={{ textShadow: item.glow, fontWeight: 800, WebkitTextStroke: "1.2px currentColor", paintOrder: "stroke fill" }}
              className={`px-5 sm:px-7 text-sm sm:text-base md:text-lg lg:text-xl !font-extrabold tracking-[0.12em] uppercase whitespace-nowrap ${item.color}`}
            >
              {item.text}
            </span>
            <span
              aria-hidden="true"
              style={{ textShadow: "0 0 8px rgba(255,255,255,0.9), 0 0 18px rgba(255,255,255,0.6)" }}
              className="text-[#ffffff] text-sm sm:text-base"
            >
              •
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

interface TiltFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  badge?: string;
}

export function TiltFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  badge,
}: TiltFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <motion.div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
      className={`group relative block w-fit max-w-full mx-auto overflow-hidden rounded-2xl ornate-gold-frame bg-[#0c0b10] ${className}`}
    >
      {/* Corner Gold Accents */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 w-4 h-4 border-t-2 border-l-2 border-[#fceaa6]/80 rounded-tl-sm" />
      <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 w-4 h-4 border-t-2 border-r-2 border-[#fceaa6]/80 rounded-tr-sm" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 w-4 h-4 border-b-2 border-l-2 border-[#fceaa6]/80 rounded-bl-sm" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 w-4 h-4 border-b-2 border-r-2 border-[#fceaa6]/80 rounded-br-sm" />

      {/* Specular Sheen Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(252, 234, 166, 0.22), transparent 55%)`,
        }}
      />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`block w-auto h-auto max-w-full max-h-[500px] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
      />

      {badge && (
        <div className="absolute bottom-3 left-3 z-20 px-3 py-1 rounded-full bg-[#07060a]/80 backdrop-blur-md border border-[#d4af37]/40 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#fceaa6]">
          {badge}
        </div>
      )}
    </motion.div>
  );
}
