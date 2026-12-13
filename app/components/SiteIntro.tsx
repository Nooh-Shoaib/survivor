"use client";

import Image, { getImageProps } from "next/image";
import entranceArtwork from "../../public/images/survivor-entrance.png";
import mobileEntranceArtwork from "../../public/images/survivor-entrance-mobile.png";
import { useLayoutEffect, useRef } from "react";
import "./SiteIntro.css";

const INTRO_DURATION = 4200;
const REVEAL_DURATION = 520;
const MOBILE_ENTRANCE_MEDIA = "(max-width: 767px)";
const ENTRANCE_ALT = "Survivor Bullrun Women Token entrance artwork featuring a crowned woman";

const { props: mobileArtwork } = getImageProps({
  src: mobileEntranceArtwork,
  alt: ENTRANCE_ALT,
  sizes: "(min-aspect-ratio: 864/1821) 100vw, 47.45vh",
});

export function SiteIntro() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const autoClose = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reveal = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function enterSite() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.dataset.leaving) return;

    clearTimeout(autoClose.current);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }

    dialog.dataset.leaving = "true";
    reveal.current = setTimeout(() => {
      dialog.close();
      delete dialog.dataset.leaving;
    }, REVEAL_DURATION);
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Rendered open on the server so the intro shows before hydration;
    // reopen as a modal to trap focus and block the page behind it.
    if (dialog.open) dialog.close();
    dialog.showModal();
    autoClose.current = setTimeout(enterSite, INTRO_DURATION);

    return () => {
      clearTimeout(autoClose.current);
      clearTimeout(reveal.current);
      delete dialog.dataset.leaving;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      data-site-intro
      open
      className="site-intro"
      aria-label="Welcome to Survivor"
      onCancel={(event) => {
        event.preventDefault();
        enterSite();
      }}
    >
      <div className="site-intro-visual">
        <picture>
          <source
            media={MOBILE_ENTRANCE_MEDIA}
            srcSet={mobileArtwork.srcSet}
            sizes={mobileArtwork.sizes}
            width={mobileEntranceArtwork.width}
            height={mobileEntranceArtwork.height}
          />
          <Image
            src={entranceArtwork}
            alt={ENTRANCE_ALT}
            className="site-intro-artwork"
            sizes="(min-aspect-ratio: 1672/941) 100vw, 177.69vh"
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <svg className="site-intro-ring site-intro-ring--desktop" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="815" cy="221" r="282" pathLength="100" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg className="site-intro-ring site-intro-ring--mobile" viewBox="0 0 864 1821" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="432" cy="476" r="217" pathLength="100" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="site-intro-loading" role="status">
        <span>Loading</span>
        <div className="site-intro-progress" aria-hidden="true" />
      </div>
    </dialog>
  );
}
