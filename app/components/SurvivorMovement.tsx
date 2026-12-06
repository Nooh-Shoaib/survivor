import { KeyRound, Network, Sprout } from "lucide-react";
import "./SurvivorMovement.css";

export function SurvivorMovement() {
  return (
    <section className="movement-section" aria-labelledby="movement-title">
      <div className="movement-inner">
        <header className="movement-header">
          <div className="movement-ornament" aria-hidden="true"><span /></div>
          <h2 id="movement-title" className="movement-title">
            <span>SURVIVOR WOMEN TOKEN</span>{" "}
            <em>IS A MOVEMENT.</em>
          </h2>
          <p className="movement-subtitle">
            EMPOWERING WOMEN. TRANSFORMING THE FUTURE OF FINANCE.
          </p>
        </header>

        <div className="movement-pillars">
          <div className="movement-pillar">
            <KeyRound className="movement-icon" aria-hidden="true" />
            <p>
              SURVIVOR Is on a mission to bridge the gender gap in blockchain by
              unlocking financial access, opportunity, and independence for women worldwide.
            </p>
          </div>
          <div className="movement-pillar">
            <Network className="movement-icon" aria-hidden="true" />
            <p>
              We are building a decentralized movement where women can participate,
              lead, and thrive in the digital economy—gaining the tools to create wealth,
              drive innovation, and shape the future of finance.
            </p>
          </div>
          <div className="movement-pillar">
            <Sprout className="movement-icon" aria-hidden="true" />
            <p>
              By empowering women, we ignite lasting impact: reducing poverty,
              expanding education, and accelerating global community development.
            </p>
          </div>
        </div>

        <div className="movement-closing">
          <p>THIS IS MORE THAN A TOKEN. IT IS A MOVEMENT.</p>
          <p>YOUR VOICE IS VALUABLE.</p>
        </div>
      </div>
    </section>
  );
}
