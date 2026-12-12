"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => null,
});

function useCapable3D() {
  const [capable, setCapable] = useState<boolean | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const cores = navigator.hardwareConcurrency ?? 8;
    const narrow = window.innerWidth < 480;
    setCapable(!reduced && mem >= 4 && cores >= 4 && !narrow);
  }, []);
  return capable;
}

export default function Hero() {
  const capable = useCapable3D();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      {/* 3D scene */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {capable === true && <Hero3D />}
        {capable === false && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#eaeae6] via-[#f8f8f6] to-[#dcdcd6]" />
        )}
      </div>

      {/* Text layer */}
      <div className="container-x relative z-10 flex flex-1 flex-col justify-end pb-[clamp(3rem,8vh,7rem)] pt-[clamp(8rem,20vh,12rem)]">
        <p className="text-mono-xs text-[color:var(--color-muted)] mb-6">
          01 / Glo studio
        </p>
        <h1 className="text-display-xl max-w-[18ch]">
          We build interfaces<br />
          that <em className="italic">move</em>.
        </h1>
        <p className="text-body-lg mt-8 max-w-[44ch] text-[color:var(--color-muted)]">
          Studio créatif tech — full-stack, 3D web et IA.
          On conçoit des sites qui marquent et que tes clients n'oublient pas.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="mailto:flavien@glo.mg?subject=Start%20a%20project"
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-fg)] px-6 py-3 text-sm font-medium text-[color:var(--color-bg)] transition hover:opacity-85"
          >
            Start a project
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            </svg>
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-sm text-[color:var(--color-fg)]/80 underline-offset-4 transition hover:underline"
          >
            See our work
          </a>
        </div>
      </div>
    </section>
  );
}
