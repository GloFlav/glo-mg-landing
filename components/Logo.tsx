type LogoProps = {
  className?: string;
  size?: number;
};

export default function Logo({ className = "", size = 36 }: LogoProps) {
  return (
    <svg
      width={(size * 300) / 200}
      height={size}
      viewBox="0 0 300 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="13"
      strokeLinecap="square"
      strokeLinejoin="miter"
      role="img"
      aria-label="Glo"
    >
      <circle cx="58" cy="78" r="35" />
      <path d="M 58 143 A 35 35 0 0 1 93 178" />
      <rect x="121.5" y="17" width="13" height="102" fill="currentColor" stroke="none" />
      <path d="M 185.457122 45.324685 A 35 35 0 1 1 163.430908 72.524794" strokeLinecap="butt" />
    </svg>
  );
}
