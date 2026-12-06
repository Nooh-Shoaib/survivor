import Image, { getImageProps } from "next/image";
import dedicationBanner from "../public/images/survivor-dedication-banner.png";
import mobileDedicationBanner from "../public/images/survivor-dedication-banner-mobile.png";
import welcomeBanner from "../public/images/survivor-queens-welcome-banner.jpg";
import { LuxuryAtmosphere } from "./components/LuxuryAtmosphere";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TokenDedication } from "./components/TokenDedication";
import { SurvivorMovement } from "./components/SurvivorMovement";
import { TokenomicsAndFacts } from "./components/TokenomicsAndFacts";
import { LetterAndEcosystem } from "./components/LetterAndEcosystem";
import { HowToBuyAndFooter } from "./components/HowToBuyAndFooter";
import { SiteIntro } from "./components/SiteIntro";

const dedicationBannerOptions = {
  alt: "SURVIVOR honors women globally. A gold Bullrun Women Token features a crowned woman.",
  sizes: "100vw",
};

const { props: { alt: dedicationBannerAlt, ...dedicationBannerProps } } = getImageProps({
  ...dedicationBannerOptions,
  src: dedicationBanner,
  className: "block h-auto w-full",
});

const { props: mobileDedicationBannerProps } = getImageProps({
  ...dedicationBannerOptions,
  src: mobileDedicationBanner,
});

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f7f4ec] overflow-x-hidden">
      <SiteIntro />
      <LuxuryAtmosphere />
      <Navbar />
      <main className="home-section-stack relative z-10">
        <HeroSection />
        <TokenDedication />
        <picture className="home-banner relative block">
          <source
            media="(max-width: 620px)"
            srcSet={mobileDedicationBannerProps.srcSet}
            sizes={mobileDedicationBannerProps.sizes}
            width={mobileDedicationBannerProps.width}
            height={mobileDedicationBannerProps.height}
          />
          <img {...dedicationBannerProps} alt={dedicationBannerAlt} />
        </picture>
        <SurvivorMovement />
        <div className="home-banner relative">
          <Image
            src={welcomeBanner}
            alt="Seven women in gold-trimmed attire. Survivor Queens are educated, informed and empowered."
            className="block h-auto w-full"
            sizes="100vw"
          />
        </div>
        <TokenomicsAndFacts />
        <LetterAndEcosystem />
        <HowToBuyAndFooter />
      </main>
    </div>
  );
}
