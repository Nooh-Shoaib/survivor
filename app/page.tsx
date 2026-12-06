import Image from "next/image";
import dedicationBanner from "../public/images/survivor-dedication-banner.png";
import welcomeBanner from "../public/images/survivor-queens-welcome-banner.jpg";
import { LuxuryAtmosphere } from "./components/LuxuryAtmosphere";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TokenDedication } from "./components/TokenDedication";
import { SurvivorMovement } from "./components/SurvivorMovement";
import { EditorialSections } from "./components/EditorialSections";
import { TokenomicsAndFacts } from "./components/TokenomicsAndFacts";
import { LetterAndEcosystem } from "./components/LetterAndEcosystem";
import { HowToBuyAndFooter } from "./components/HowToBuyAndFooter";
import { SiteIntro } from "./components/SiteIntro";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f7f4ec] overflow-x-hidden">
      <SiteIntro />
      <LuxuryAtmosphere />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <TokenDedication />
        <Image
          src={dedicationBanner}
          alt="SURVIVOR honors women globally. A gold Bullrun Women Token features a crowned woman."
          className="block h-auto w-full"
          sizes="100vw"
        />
        <SurvivorMovement />
        <Image
          src={welcomeBanner}
          alt="Seven women in gold-trimmed attire. Survivor Queens are educated, informed and empowered."
          className="block h-auto w-full"
          sizes="100vw"
        />
        <EditorialSections />
        <TokenomicsAndFacts />
        <LetterAndEcosystem />
        <HowToBuyAndFooter />
      </main>
    </div>
  );
}
