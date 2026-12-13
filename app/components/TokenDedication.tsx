import { SectionFireworks } from "./SectionFireworks";
import Image from "next/image";
import { Globe, Venus } from "lucide-react";
import portrait from "../../public/images/survivor-fact-check-portrait.png";
import { TOKEN_DEDICATION_LINES } from "../data/survivorContent";
import { SectionTitleStrip } from "./MotionPrimitives";
import "./TokenDedication.css";

const [dedication, foundation, statement, inclusion, empowerment] =
  TOKEN_DEDICATION_LINES;

export function TokenDedication() {
  return (
    <section className="dedication-section" aria-labelledby="token-dedication-title">
      <SectionFireworks />
      <div className="dedication-inner">
       <div className="dedication-card">
        <SectionTitleStrip
          className="dedication-card-title"
          id="token-dedication-title"
          title="IN HONOR OF WOMEN"
        />
        <div className="dedication-feature">
          <div className="dedication-copy">
            <div className="dedication-description">
              <p>{dedication}</p>
              <p>{foundation}</p>
            </div>
          </div>

          <div className="dedication-artwork" aria-hidden="true">
            <div className="dedication-halo">
              <span className="dedication-orbit" />
              <span className="dedication-orbit-inner" />
            </div>
            <div className="dedication-portrait">
              <Image
                src={portrait}
                alt=""
                className="dedication-image"
                sizes="(max-width: 760px) min(80vw, 420px), (max-width: 1200px) 45vw, 550px"
              />
            </div>
            <span className="dedication-spark" />
            <span className="dedication-small-spark" />
          </div>
        </div>

        <div className="dedication-principles">
          <h3 className="dedication-statement">{statement}</h3>
          <ul className="dedication-points">
            <li>
              <span className="dedication-icon"><Globe aria-hidden="true" /></span>
              <p>{inclusion}</p>
            </li>
            <li>
              <span className="dedication-icon"><Venus aria-hidden="true" /></span>
              <p>{empowerment}</p>
            </li>
          </ul>
        </div>
       </div>
      </div>
    </section>
  );
}
