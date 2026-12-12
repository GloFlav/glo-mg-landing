"use client";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#clients", label: "Clients" },
  { href: "#partners", label: "Partners" },
  { href: "#careers", label: "Careers" },
  { href: "#news", label: "News" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-[34px] z-50">
      <div className="container-x flex h-[72px] items-center justify-between">
        <a
          href="#top"
          aria-label="Glo — home"
          className="flex flex-col leading-none"
        >
          <span className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-white drop-shadow-md">
            GLO
          </span>
          <span className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-white/80 drop-shadow-sm">
            Studio
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full bg-white/95 px-5 py-2.5 shadow-[0_8px_30px_-10px_rgba(0,29,124,0.3)] backdrop-blur lg:flex"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm text-[color:var(--color-fg)] transition hover:bg-[color:var(--color-ice)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="mailto:flavien@glo.mg?subject=Start%20a%20project"
            className="inline-flex items-center gap-2 rounded-xl bg-[color:var(--color-field)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[color:var(--color-deep)]"
          >
            Contact Us
          </a>
          <button
            type="button"
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--color-field)] text-white transition hover:bg-[color:var(--color-deep)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="5" cy="5" r="2" fill="currentColor" />
              <circle cx="12" cy="5" r="2" fill="currentColor" />
              <circle cx="19" cy="5" r="2" fill="currentColor" />
              <circle cx="5" cy="12" r="2" fill="currentColor" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
              <circle cx="19" cy="12" r="2" fill="currentColor" />
              <circle cx="5" cy="19" r="2" fill="currentColor" />
              <circle cx="12" cy="19" r="2" fill="currentColor" />
              <circle cx="19" cy="19" r="2" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
