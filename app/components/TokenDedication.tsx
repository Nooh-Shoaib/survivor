import Image from "next/image";
import { Globe, Venus } from "lucide-react";
import portrait from "../../public/images/newimg.png";
import { TOKEN_DEDICATION_LINES } from "../data/survivorContent";
import "./TokenDedication.css";

const [dedication, foundation, statement, inclusion, empowerment] =
  TOKEN_DEDICATION_LINES;

export function TokenDedication() {
  return (
    <section className="dedication-section" aria-labelledby="token-dedication-title">
      <div className="dedication-inner">
        <header className="dedication-header">
          <p className="dedication-kicker">THE FIRST TOKEN EVER DEDICATED</p>
          <h2 id="token-dedication-title" className="dedication-title">
            <span className="dedication-title-line">IN HONOR</span>{" "}
            <span className="dedication-title-line dedication-gold">OF WOMEN:</span>
          </h2>
          <div className="dedication-rule" aria-hidden="true" />
        </header>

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
    </section>
  );
}
