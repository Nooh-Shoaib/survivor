const launchPositions = [120, 380, 640, 880, 250, 510, 770];

export function SectionFireworks() {
  return (
    <svg
      className="survivor-section-fireworks"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {launchPositions.map((x, index) => {
        const bend = (index % 2 ? -1 : 1) * (160 + (index % 3) * 50);
        const delay = index < 4 ? index * 0.25 : 2.2 + (index - 4) * 0.25;

        return (
          <path
            key={x}
            d={`M${x} 1050 C ${x} 650, ${x + bend * 0.25} 250, ${x + bend} -50`}
            pathLength={100}
            style={{ animationDelay: `${delay}s` }}
          />
        );
      })}
    </svg>
  );
}
