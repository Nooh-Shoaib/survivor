import { NARRATIVE_PARAGRAPHS } from "../data/survivorContent";
import { SectionTitleStrip } from "./MotionPrimitives";
import "./ChangingTheNarrative.css";

export function ChangingTheNarrative() {
  return (
    <section className="narrative-section" aria-labelledby="changing-the-narrative-title">
      <SectionTitleStrip
        id="changing-the-narrative-title"
        title="SURVIVOR WOMEN CHANGING THE NARRATIVE"
        tagline="STRENGTH • RESILIENCE • BREAKING STEREOTYPES"
      />
      <div className="narrative-inner">
        <div className="narrative-heading" aria-hidden="true">
          <p className="narrative-title">
            <span className="narrative-kicker">SURVIVOR WOMEN</span>{" "}
            <span className="narrative-display">CHANGING</span>{" "}
            <span className="narrative-gold">THE NARRATIVE</span>
          </p>
        </div>

        <div className="narrative-copy">
          {NARRATIVE_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
