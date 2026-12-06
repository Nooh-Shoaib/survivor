import { getImageProps, type StaticImageData } from "next/image";
import dedicationBanner from "../public/images/survivor-dedication-banner.png";
import mobileDedicationBanner from "../public/images/survivor-dedication-banner-mobile.png";
import welcomeBanner from "../public/images/survivor-queens-welcome-banner.png";
import mobileWelcomeBanner from "../public/images/survivor-queens-welcome-banner-mobile.png";
import narrativeBanner from "../public/images/survivor-changing-the-narrative-banner.png";
import mobileNarrativeBanner from "../public/images/survivor-changing-the-narrative-banner-mobile.png";
import { LuxuryAtmosphere } from "./components/LuxuryAtmosphere";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TokenDedication } from "./components/TokenDedication";
import { SurvivorMovement } from "./components/SurvivorMovement";
import { ChangingTheNarrative } from "./components/ChangingTheNarrative";
import { TokenomicsAndFacts } from "./components/TokenomicsAndFacts";
import { LetterAndEcosystem } from "./components/LetterAndEcosystem";
import { HowToBuyAndFooter } from "./components/HowToBuyAndFooter";
import { SiteIntro } from "./components/SiteIntro";

function ResponsiveBanner({
  desktop,
  mobile,
  alt,
}: {
  desktop: StaticImageData;
  mobile: StaticImageData;
  alt: string;
}) {
  const sizes = "100vw";
  const { props: { alt: imageAlt, ...desktopProps } } = getImageProps({
    src: desktop,
    alt,
    sizes,
    className: "block h-auto w-full",
  });
  const { props: { srcSet: mobileSrcSet } } = getImageProps({ src: mobile, alt, sizes });

  return (
    <picture className="home-banner relative block">
      <source
        media="(max-width: 620px)"
        srcSet={mobileSrcSet}
        sizes={sizes}
        width={mobile.width}
        height={mobile.height}
      />
      <img {...desktopProps} alt={imageAlt} />
    </picture>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f7f4ec] overflow-x-hidden">
      <SiteIntro />
      <LuxuryAtmosphere />
      <Navbar />
      <main className="home-section-stack relative z-10">
        <HeroSection />
        <TokenDedication />
        <ResponsiveBanner
          desktop={dedicationBanner}
          mobile={mobileDedicationBanner}
          alt="SURVIVOR honors women globally. A gold Bullrun Women Token features a crowned woman."
        />
        <SurvivorMovement />
        <ResponsiveBanner
          desktop={welcomeBanner}
          mobile={mobileWelcomeBanner}
          alt="Seven women in gold-trimmed attire. Survivor Queens are educated, informed and empowered."
        />
        <TokenomicsAndFacts
          afterSupply={
            <>
              <ChangingTheNarrative />
              <ResponsiveBanner
                desktop={narrativeBanner}
                mobile={mobileNarrativeBanner}
                alt="Women are changing the narrative. Independent, educated, financially empowered and globally united."
              />
            </>
          }
        />
        <LetterAndEcosystem />
        <HowToBuyAndFooter />
      </main>
    </div>
  );
}
