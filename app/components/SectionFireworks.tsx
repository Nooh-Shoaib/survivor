import type { CSSProperties } from "react";

// Deterministic pseudo-random values keep server and client markup identical.
const GOLD_DUST = Array.from({ length: 34 }, (_, i) => {
  const size = [3, 4, 6, 8, 10, 13][i % 6];
  const duration = 14 + ((i * 5) % 13);
  return {
    x: (i * 31 + 9) % 100,
    size,
    duration,
    delay: -((i * 7.3) % duration),
    drift: (i % 2 === 0 ? 1 : -1) * (14 + ((i * 11) % 52)),
    opacity: 0.32 + ((i * 13) % 46) / 100,
    blur: [0, 0, 0.6, 1.2][i % 4],
    glow: 7 + (i % 4) * 4,
  };
});

const GOLD_GLINTS = Array.from({ length: 10 }, (_, i) => ({
  x: (i * 47 + 21) % 94,
  y: 12 + ((i * 37) % 72),
  size: [10, 14, 18, 22][i % 4],
  duration: 6.5 + ((i * 3) % 6),
  delay: -((i * 4.2) % 9),
}));

// Same rising, curving gold "rocket" lines used on the KillerWhale site.
const ROCKET_LINES = Array.from({ length: 7 }, (_, i) => {
  const x = [120, 380, 640, 880, 250, 510, 770][i];
  const bend = (i % 2 ? -1 : 1) * (160 + (i % 3) * 50);
  return {
    d: `M${x} 1050 C ${x} 650, ${x + bend * 0.25} 250, ${x + bend} -50`,
    delay: i < 4 ? i * 0.25 : 2.2 + (i - 4) * 0.25,
  };
});

export function SectionFireworks() {
  return (
    <div className="survivor-section-fireworks" aria-hidden="true">
      <span className="survivor-aura survivor-aura-gold" />
      <span className="survivor-aura survivor-aura-magenta" />

      <svg
        className="survivor-rocket-lines"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {ROCKET_LINES.map((line, index) => (
          <path
            key={index}
            d={line.d}
            pathLength={100}
            style={{ animationDelay: `${line.delay}s` }}
          />
        ))}
      </svg>

      {GOLD_DUST.map((particle, index) => (
        <span
          key={`dust-${index}`}
          className="survivor-gold-dust"
          style={
            {
              "--dust-x": `${particle.x}%`,
              "--dust-size": `${particle.size}px`,
              "--dust-duration": `${particle.duration}s`,
              "--dust-delay": `${particle.delay}s`,
              "--dust-drift": `${particle.drift}px`,
              "--dust-opacity": particle.opacity,
              "--dust-blur": `${particle.blur}px`,
              "--dust-glow": `${particle.glow}px`,
            } as CSSProperties
          }
        />
      ))}

      {GOLD_GLINTS.map((glint, index) => (
        <span
          key={`glint-${index}`}
          className="survivor-gold-glint"
          style={
            {
              "--glint-x": `${glint.x}%`,
              "--glint-y": `${glint.y}%`,
              "--glint-size": `${glint.size}px`,
              "--glint-duration": `${glint.duration}s`,
              "--glint-delay": `${glint.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
