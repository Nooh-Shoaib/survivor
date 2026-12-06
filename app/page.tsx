import { getImageProps, type StaticImageData } from "next/image";
import dedicationBanner from "../public/images/survivor-dedication-banner.png";
import mobileDedicationBanner from "../public/images/survivor-dedication-banner-mobile.png";
import welcomeBanner from "../public/images/survivor-queens-welcome-banner.png";
import mobileWelcomeBanner from "../public/images/survivor-queens-welcome-banner-mobile.png";
import narrativeBanner from "../public/images/survivor-changing-the-narrative-banner.png";
import mobileNarrativeBanner from "../public/images/survivor-changing-the-narrative-banner-mobile.png";
import tokenomicsBanner from "../public/images/tokenomics-banner.jpg";
import mobileTokenomicsBanner from "../public/images/tokenomics-banner-mobile.jpg";
import ecosystemBanner from "../public/images/ecosystem-showcase.jpg";
import howToBuyBanner from "../public/images/how-to-buy-banner.jpg";
import mobileHowToBuyBanner from "../public/images/how-to-buy-banner-mobile.jpg";
import { LuxuryAtmosphere } from "./components/LuxuryAtmosphere";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TokenomicsTicker } from "./components/MotionPrimitives";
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

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f7f4ec] overflow-x-hidden">
      <SiteIntro />
      <LuxuryAtmosphere />
      <Navbar />
      <main className="home-section-stack relative z-10">
        <HeroSection />
        <TokenomicsTicker />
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
        <ChangingTheNarrative />
        <ResponsiveBanner
          desktop={narrativeBanner}
          mobile={mobileNarrativeBanner}
          alt="Women are changing the narrative. Independent, educated, financially empowered and globally united."
        />
        <ResponsiveBanner
          desktop={tokenomicsBanner}
          mobile={mobileTokenomicsBanner}
          alt="SURVIVOR.WS Tokenomics overview featuring 10,000,000,000 total supply, fair launch, 100-year LP lock, 1% true burn, and contract renounced."
        />
        <TokenomicsAndFacts
        // afterSupply={
        //   <>

        //   </>
        // }
        />
        <ResponsiveBanner
          desktop={ecosystemBanner}
          alt="Bullrun Ecosystem uniting BULLRUN.LIFE, SURVIVOR.WS, and KILLERWHALE.FUN"
        />
        <LetterAndEcosystem />
        <ResponsiveBanner
          desktop={howToBuyBanner}
          mobile={mobileHowToBuyBanner}
          alt="Four-step how-to-buy guide featuring MetaMask, ETH, Uniswap, and SURVIVOR gold coins."
        />
        <HowToBuyAndFooter />
      </main>
    </div>
  );
}
