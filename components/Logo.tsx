type LogoProps = {
  className?: string;
  size?: number;
};

export default function Logo({ className = "", size = 36 }: LogoProps) {
  const h = size;
  // viewBox calc: G ~50 wide, L ~14, O ~50, gap 10 → 50+10+14+10+50 = 134 wide, 60 tall
  return (
    <svg
      width={(h * 134) / 60}
      height={h}
      viewBox="0 0 134 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      aria-label="Glo"
    >
      {/* G : cercle + quart de cercle qui fait le crochet descendant */}
      <circle cx="20" cy="22" r="17" />
      <path d="M 20 39 A 17 17 0 0 0 37 56" />

      {/* L : rectangle vertical fin */}
      <rect x="55" y="6" width="10" height="48" rx="0" fill="currentColor" stroke="none" />

      {/* O : 4/5 de cercle incliné (ouvert en haut-droite, légère inclinaison) */}
      <g transform="rotate(-18 102 30)">
        <path d="M 102 10 A 20 20 0 1 1 90.4 46" />
      </g>
    </svg>
  );
}
