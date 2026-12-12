type LogoProps = {
  className?: string;
  size?: number;
};

export default function Logo({ className = "", size = 36 }: LogoProps) {
  const h = size;
  // viewBox calc: G ~50 wide, L ~14, O ~50, gap 10 → 50+10+14+10+50 = 134 wide, 60 tall
  return (
    <svg
      width={(h * 195) / 115}
      height={h}
      viewBox="0 0 195 115"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-label="Glo"
    >
      {/* G — cercle au-dessus */}
      <circle cx="38" cy="38" r="30" />

      {/* G — quart de cercle DÉTACHÉ sous le cercle, forme "⌝" (coin haut-droite arrondi) */}
      {/* Décalé à GAUCHE par rapport au cercle, comme sur le croquis */}
      <path d="M 25 78 A 20 20 0 0 1 45 98" />

      {/* L — rectangle vertical plein, HAUTEUR SUPÉRIEURE AU DIAMÈTRE DU G (dépasse en haut et en bas) */}
      <rect x="99" y="2" width="11" height="74" fill="currentColor" stroke="none" />

      {/* O — arc 288° (4/5 de cercle), ouverture en BAS-GAUCHE, NON incliné */}
      {/* Start angle 193° (gauche-haut-léger-bas), end angle 123° (bas-gauche-léger-bas), parcours CW de 290° */}
      <path d="M 148.3 31.0 A 31 31 0 1 1 161.2 63.6" />
    </svg>
  );
}
