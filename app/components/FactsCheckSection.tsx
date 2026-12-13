import { SectionFireworks } from "./SectionFireworks";
import Image from "next/image";
import { ArrowUpRight, Flame, LockKeyhole, Users } from "lucide-react";
import survivorPortrait from "../../public/images/survivor-fact-check-portrait.png";
import {
  CONTRACT_ADDRESS,
  FACT_CHECK_GROUPS,
  LISTING_LINKS,
  SURVIVOR_LINKS,
} from "../data/survivorContent";
import { SectionTitleStrip } from "./MotionPrimitives";
import "./FactsCheckSection.css";

const groupIcons = {
  security: LockKeyhole,
  mechanics: Flame,
  community: Users,
};

export function FactsCheckSection() {
  return (
    <section
      id="fact-check"
      aria-labelledby="fact-check-title"
      className="fact-check-section"
    >
      <SectionFireworks />
      <SectionTitleStrip
        id="fact-check-title"
        risingLights
        title="SURVIVOR FACT CHECK"
      />
      <div className="fact-check-container">
        <div className="fact-check-hero">
          <div className="fact-check-intro">
            <p className="fact-check-description">
              What SURVIVOR reports about its launch, liquidity, and token mechanics.
            </p>
            <div className="fact-check-links">
              <a
                className="fact-check-primary-link"
                href={`https://etherscan.io/token/${CONTRACT_ADDRESS}`}
              >
                Contract on Etherscan <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a
                className="fact-check-secondary-link"
                href={SURVIVOR_LINKS.dextools}
              >
                Liquidity pool on DEXTools <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="fact-check-listings">
              <span className="fact-check-listings-label">Listed on <span aria-hidden="true">–</span></span>
              <div className="fact-check-listing-links">
                {LISTING_LINKS.map(({ label, href }) => (
                  <a key={href} className="fact-check-secondary-link" href={href}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="fact-check-artwork" aria-hidden="true">
            <Image
              src={survivorPortrait}
              alt=""
              sizes="(max-width: 767px) 240px, (max-width: 1050px) 34vw, 352px"
              className="fact-check-portrait"
            />
          </div>
        </div>

        <div className="fact-check-groups">
          {FACT_CHECK_GROUPS.map(({ id, title, value, detail, claims }) => {
            const Icon = groupIcons[id];

            return (
              <article className="fact-check-card" key={id}>
                <h3 className="fact-check-card-title">
                  <Icon aria-hidden="true" size={19} />
                  {title}
                </h3>
                <p className="fact-check-metric">
                  <span className="fact-check-value">{value}</span>{" "}
                  <span className="fact-check-detail">{detail}</span>
                </p>
                <ul className="fact-check-claims" role="list">
                  {claims.map((claim) => (
                    <li key={claim}>{claim}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
