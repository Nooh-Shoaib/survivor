import { NARRATIVE_PARAGRAPHS } from "../data/survivorContent";
import "./ChangingTheNarrative.css";

export function ChangingTheNarrative() {
  return (
    <section className="narrative-section" aria-labelledby="changing-the-narrative-title">
      <div className="narrative-inner">
        <header className="narrative-heading">
          <h2 className="narrative-title" id="changing-the-narrative-title">
            <span className="narrative-kicker">SURVIVOR WOMEN</span>{" "}
            <span className="narrative-display">CHANGING</span>{" "}
            <span className="narrative-gold">THE NARRATIVE</span>
          </h2>
        </header>

        <div className="narrative-copy">
          {NARRATIVE_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
