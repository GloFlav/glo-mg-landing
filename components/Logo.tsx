type LogoProps = {
  className?: string;
  size?: number;
};

export default function Logo({ className = "", size = 36 }: LogoProps) {
  const h = size;
  // viewBox calc: G ~50 wide, L ~14, O ~50, gap 10 → 50+10+14+10+50 = 134 wide, 60 tall
  return (
    <svg
      width={(h * 170) / 70}
      height={h}
      viewBox="0 0 170 70"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-label="Glo"
    >
      {/* G — DEUX FORMES SÉPARÉES comme sur le croquis : */}
      {/* 1) cercle complet en haut-gauche */}
      <circle cx="18" cy="18" r="14" />
      {/* 2) quart de cercle DÉTACHÉ en dessous, forme ⌜ renversée (barre horizontale qui descend puis file vers la gauche) */}
      <path d="M 32 52 A 18 18 0 0 0 14 70" />

      {/* L — rectangle vertical plein */}
      <rect x="66" y="6" width="9" height="56" fill="currentColor" stroke="none" />

      {/* O — 4/5 de cercle (arc 288°) incliné à -22° */}
      <g transform="rotate(-22 128 35)">
        {/* arc large, laisse ~1/5 ouvert en haut-droite */}
        <path d="M 128 10 A 25 25 0 1 1 142.8 16.1" />
      </g>
    </svg>
  );
}
