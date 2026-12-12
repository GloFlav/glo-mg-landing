import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/hero/hero-01.jpg"
          alt="Studio creative work"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/25 to-black/60"
        />
      </div>

      {/* Titre massif bas-gauche — style Nova */}
      <div className="relative z-10 mt-auto flex flex-col gap-10 pb-[clamp(1.5rem,4vw,4rem)] pl-[clamp(1.25rem,2.5vw,2.1875rem)] pr-[clamp(1.25rem,2.5vw,2.1875rem)] md:flex-row md:items-end md:justify-between md:gap-16">
        <h1 className="text-h1 max-w-[18ch] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.4)]">
          Building the<br />
          web that moves.
        </h1>

        <a
          href="#work"
          className="group inline-flex w-full max-w-[280px] items-center justify-between gap-6 rounded-2xl bg-[color:var(--color-field)] px-5 py-5 text-white transition hover:bg-[color:var(--color-deep)] md:w-auto"
        >
          <span className="text-h3 leading-none">See our work</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition group-hover:bg-white/25">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12H19M13 6L19 12L13 18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
