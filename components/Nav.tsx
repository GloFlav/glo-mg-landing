"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[color:var(--color-bg)]/70 backdrop-blur-xl border-b border-[color:var(--color-hairline)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <a
          href="#top"
          aria-label="Glo — home"
          className="font-[family-name:var(--font-display)] text-2xl leading-none tracking-tight"
        >
          Glo<span className="align-super text-xs">.mg</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[color:var(--color-fg)]/80 transition hover:text-[color:var(--color-fg)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:flavien@glo.mg?subject=Start%20a%20project"
          className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-fg)] px-4 py-2 text-xs font-medium text-[color:var(--color-bg)] transition hover:opacity-85"
        >
          Start a project
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          </svg>
        </a>
      </div>
    </header>
  );
}
