"use client";

import Image from "next/image";
import { SURVIVOR_ASSETS } from "../data/survivorContent";
import { useLayoutEffect, useRef } from "react";
import "./SiteIntro.css";

const INTRO_DURATION = 4200;
const REVEAL_DURATION = 520;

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
      aria-labelledby="intro-title"
      aria-describedby="intro-description"
      onCancel={(event) => {
        event.preventDefault();
        enterSite();
      }}
    >
      <div className="site-intro-frame" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <div className="site-intro-content">
        <div className="site-intro-emblem" aria-hidden="true">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/survivor-logo-still.webp" />
            <Image src={SURVIVOR_ASSETS.headerLogo} alt="" width={360} height={360} loading="eager" unoptimized />
          </picture>
        </div>
        <h2 id="intro-title" className="site-intro-title">Survivor<span>.ws</span></h2>
        <p id="intro-description" className="site-intro-subtitle">Home of the Queens</p>
      </div>
      <div className="site-intro-progress" aria-hidden="true" />
    </dialog>
  );
}
