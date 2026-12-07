import { SectionFireworks } from "./SectionFireworks";
import { NARRATIVE_PARAGRAPHS } from "../data/survivorContent";
import { SectionTitleStrip } from "./MotionPrimitives";
import "./ChangingTheNarrative.css";

export function ChangingTheNarrative() {
  return (
    <section className="narrative-section" aria-labelledby="changing-the-narrative-title">
      {/* <SectionFireworks /> */}
      <SectionTitleStrip
        id="changing-the-narrative-title"
        risingLights
        title="SURVIVOR WOMEN CHANGING THE NARRATIVE"
        tagline="STRENGTH • RESILIENCE • BREAKING STEREOTYPES"
      />
      <div className="narrative-inner">
        <div className="narrative-copy">
          {NARRATIVE_PARAGRAPHS.map((paragraph) => (
            <div key={paragraph} className="narrative-card">
              <p>{paragraph}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
