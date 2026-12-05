import Image from "next/image";
import dedicationBanner from "../public/images/survivor-dedication-banner.jpg";
import { LuxuryAtmosphere } from "./components/LuxuryAtmosphere";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TokenDedication } from "./components/TokenDedication";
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
          alt="SURVIVOR banner honoring women globally, with a crowned woman on the Bullrun Women Token."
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
