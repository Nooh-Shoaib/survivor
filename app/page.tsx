import { getImageProps, type StaticImageData } from "next/image";
import dedicationBanner from "../public/images/survivor-dedication-banner.png";
import mobileDedicationBanner from "../public/images/survivor-dedication-banner-mobile.png";
import survivorWomanBanner from "../public/images/who-is-a-survivor-woman-purple-banner.png";
import mobileSurvivorWomanBanner from "../public/images/who-is-a-survivor-woman-purple-banner-mobile.png";
import bullrunWhalesQueensBanner from "../public/images/bullrun-whales-queens-banner.png";
import mobileBullrunWhalesQueensBanner from "../public/images/bullrun-whales-queens-banner-mobile.png";
import sheRememberedBanner from "../public/images/she-remembered-banner.png";
import mobileSheRememberedBanner from "../public/images/she-remembered-banner-mobile.png";
import welcomeBanner from "../public/images/survivor-queens-welcome-banner.png";
import mobileWelcomeBanner from "../public/images/survivor-queens-welcome-banner-mobile.png";
import narrativeBanner from "../public/images/survivor-changing-the-narrative-purple-banner.png";
import mobileNarrativeBanner from "../public/images/survivor-changing-the-narrative-purple-banner-mobile.png";
import survivorQueenNarrativeBanner from "../public/images/survivor-queen-narrative-banner.png";
import mobileSurvivorQueenNarrativeBanner from "../public/images/survivor-queen-narrative-banner-mobile.png";
import tokenomicsBanner from "../public/images/survivor-tokenomics-purple-gold-banner.png";
import mobileTokenomicsBanner from "../public/images/survivor-tokenomics-purple-gold-banner-mobile.png";
import womenNetworkBanner from "../public/images/survivor-women-network-movement-banner-desktop.png";
import mobileWomenNetworkBanner from "../public/images/survivor-women-network-movement-banner-mobile.png";
import womenCommunityParticipationBanner from "../public/images/survivor-women-community-participation-banner.png";
import mobileWomenCommunityParticipationBanner from "../public/images/survivor-women-community-participation-banner-mobile.png";
import { LuxuryAtmosphere } from "./components/LuxuryAtmosphere";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SectionTitleStrip, TokenomicsTicker } from "./components/MotionPrimitives";
import { TokenDedication } from "./components/TokenDedication";
import { SurvivorMovement } from "./components/SurvivorMovement";
import { ChangingTheNarrative } from "./components/ChangingTheNarrative";
import { FactsCheckSection } from "./components/FactsCheckSection";
import { TokenomicsSection } from "./components/TokenomicsAndFacts";
import { LetterAndEcosystem } from "./components/LetterAndEcosystem";
import { HowToBuyAndFooter } from "./components/HowToBuyAndFooter";
import { SiteIntro } from "./components/SiteIntro";
import "./components/SisterhoodSection.css";
import "./components/WomenNetworkSection.css";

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
  const mobileProps = mobile
    ? getImageProps({ src: mobile, alt, sizes }).props
    : undefined;

  return (
    <picture className="home-banner relative block">
      {mobile && mobileProps && (
        <source
          media="(max-width: 620px)"
          srcSet={mobileProps.srcSet ?? mobileProps.src}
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
        <SectionTitleStrip
          id="survivor-woman-title"
          className="survivor-woman-title-strip"
          title="WHO IS A SURVIVOR WOMAN"
        />
        <ResponsiveBanner
          desktop={survivorWomanBanner}
          mobile={mobileSurvivorWomanBanner}
          alt="Who is a Survivor Woman? Her journey takes her through pain, struggle, healing, recovery, and growth. Her journey is not defined by comfort, but by the battles she overcame."
        />
        <SectionTitleStrip
          className="kw-title-wrap"
          title="SHE REMEMBER WHO SHE WAS AND THE GAME CHANGED"
        />
        <ResponsiveBanner
          desktop={sheRememberedBanner}
          mobile={mobileSheRememberedBanner}
          alt="She remembered who she was and the game changed. When a woman knows her worth, she rises, leads, and creates a legacy. Know your power. Own your future."
        />
        <section className="survivor-woman relative" aria-label="The Survivor Woman’s journey">
          <div className="survivor-woman-panel">
            <ul className="survivor-woman-lines" role="list">
              <li>She rises in the face of adversity.</li>
              <li>She adapts when circumstances change.</li>
              <li>She perseveres when others give up.</li>
              <li>She endures storms designed to break her.</li>
              <li>And despite every obstacle, she continues to thrive.</li>
            </ul>
            <p className="survivor-woman-closing">
              Her journey is not defined by comfort, but by the battles she overcame.
            </p>
          </div>
        </section>
        <SectionTitleStrip
          id="survivor-woman-strength-title"
          className="survivor-woman-title-strip kw-title-wrap"
          title="A SURVIVOR WOMAN IS A SYMBOL OF STRENGTH, RESILIENCE, COURAGE AND TRANSFORMATION"
        />
        <ResponsiveBanner
          desktop={bullrunWhalesQueensBanner}
          mobile={mobileBullrunWhalesQueensBanner}
          alt="Survivor.ws Bullrun Whales Queens. Seven queens represent a global sisterhood united in education, blockchain, and financial empowerment."
        />
        <section className="survivor-woman relative" aria-labelledby="global-sisterhood-title">
          <div className="sisterhood-panel">
            <h2 id="global-sisterhood-title" className="sisterhood-heading">
              Global Sisterhood and Collective Women Power
            </h2>
            <ul className="survivor-woman-lines sisterhood-points" role="list">
              <li>Alone, a woman is strong; united in a global sisterhood, we are an unstoppable force for change.</li>
              <li>Empowered women don&apos;t compete for a seat at the table—they build a bigger table and invite their sisters around the world to join.</li>
              <li>Across every border and culture, our shared vision of financial literacy and independence unites us.</li>
              <li>When one woman rises, she leaves the door open and extends a hand to every sister behind her.</li>
              <li>A thriving global community begins when women pool their wisdom, support each other&apos;s ambitions, and celebrate every win as a collective victory.</li>
            </ul>
          </div>
        </section>
        <ResponsiveBanner
          desktop={narrativeBanner}
          mobile={mobileNarrativeBanner}
          alt="Women are changing the narrative. Independent, educated, financially empowered and globally united."
        />
        <SurvivorMovement />
        <ResponsiveBanner
          desktop={welcomeBanner}
          mobile={mobileWelcomeBanner}
          alt="Seven women in gold-trimmed attire. Survivor Queens are educated, informed and empowered."
        />
        <ChangingTheNarrative />
        <ResponsiveBanner
          desktop={survivorQueenNarrativeBanner}
          mobile={mobileSurvivorQueenNarrativeBanner}
          alt="A Survivor Woman is a symbol of strength, resilience, courage, and transformation. She rises in the face of adversity, adapts when circumstances change, perseveres when others give up, endures storms designed to break her, and continues to thrive. Her journey is defined by the battles she overcame. Survivor Queen."
        />
        <FactsCheckSection />
        <LetterAndEcosystem />
        <HowToBuyAndFooter
          afterHowToBuy={
            <>
              <ResponsiveBanner
                desktop={tokenomicsBanner}
                mobile={mobileTokenomicsBanner}
                alt="SURVIVOR.WS Tokenomics overview highlighting a renounced contract, 1% true burn on buys and sells, liquidity locked for 100 years, and a community-driven launch with no team tokens, presale, or whitelist."
              />
              <TokenomicsSection />
              <ResponsiveBanner
                desktop={womenNetworkBanner}
                mobile={mobileWomenNetworkBanner}
                alt="Bullrun Survivor Women’s social network promotes financial empowerment, crypto and blockchain education, and weekly educational sessions on YouTube and Zoom."
              />
              <section className="survivor-woman relative" aria-labelledby="women-network-title">
                <div className="sisterhood-panel women-network-panel">
                  <h2 id="women-network-title" className="women-network-heading">
                    BULLRUN- SURVIVOR WOMEN&apos;S{" "}
                    <span>SOCIAL NETWORK AND FINANCIAL EMPOWERMENT.</span>
                  </h2>
                  <div className="women-network-content">
                    <div className="women-network-participation">
                      <h3>ROLES AND PARTICIPATION IN THE COMMUNITY</h3>
                      <p>
                        Being a part of the A SURVIVOR BULLRUN COMMUNITY means more than being a silent observer.
                        Members can take on roles like contributor, moderator, or leader. It’s about active
                        participation, sharing insights, asking questions, or leading a subgroup. There’s a
                        place for everyone, and every role adds value to the community.
                      </p>
                      <p>
                        Whether you are a content creator, a community leader, a social media influencer,
                        or a positive individual who enjoys sharing and educating on their experiences,
                        all in the spirit of decentralisation.
                      </p>
                    </div>
                    <div className="women-network-belief">
                      <p><strong>WE BELIEVE THAT AN EMPOWERED WOMAN EMPOWERS A GENERATION.</strong></p>
                      <p>
                        KNOWLEDGE IS POWER AND A KEY TO SUCCESS. SURVIVOR WOMEN ARE VERY ENGAGED IN
                        THE COMMUNITY ACTIVITIES.
                      </p>
                    </div>
                  </div>
                  <p className="women-network-closing">SURVIVOR/ BULLRUN COMMUNITY IS A MOVEMENT.</p>
                </div>
              </section>
              <ResponsiveBanner
                desktop={womenCommunityParticipationBanner}
                mobile={mobileWomenCommunityParticipationBanner}
                alt="Roles and participation in the Bullrun Survivor Women community. Members can share insights, ask questions, and participate as contributors, moderators, or leaders."
              />
            </>
          }
        />
      </main>
    </div>
  );
}
