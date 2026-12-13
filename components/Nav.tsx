"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import ActionLabel from "./ActionLabel";
import Logo from "./Logo";

import LanguageSwitcher from "./LanguageSwitcher";
import { localize, translate, type Language } from "@/app/languages";

const LOGO_COLORS = {
  white: "text-white drop-shadow-md",
  blue: "text-[color:var(--color-field)]",
  black: "text-black",
};

export default function Nav({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  const links = [
    ["/about/", t("Studio", "Studio", "Ny studio")],
    ["/projets/", t("Projects", "Projets", "Tetikasa")],
    ["/partenaires/", t("Partnerships", "Accompagnement", "Fiaraha-miasa")],
    ["/actualites/", t("News", "Actualités", "Vaovao")],
    ["/#faq", "FAQ"],
  ].map(([path, label]) => ({ href: localize(path, language), label }));
  const contact = { href: localize("/contact/", language), label: t("Contact", "Contact", "Fifandraisana") };
  const logoLink = useRef<HTMLAnchorElement>(null);
  const [logoColor, setLogoColor] = useState<keyof typeof LOGO_COLORS>("blue");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function updateLogoColor() {
      const bounds = logoLink.current?.getBoundingClientRect();
      if (!bounds) return;

      const background = document
        .elementsFromPoint(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2)
        .find((element) => element.hasAttribute("data-logo-color"));
      const color = background?.getAttribute("data-logo-color");
      if (color === "white" || color === "blue" || color === "black") {
        setLogoColor(color);
      }
    }

    updateLogoColor();
    window.addEventListener("scroll", updateLogoColor, { passive: true });
    window.addEventListener("resize", updateLogoColor);
    return () => {
      window.removeEventListener("scroll", updateLogoColor);
      window.removeEventListener("resize", updateLogoColor);
    };
  }, []);

  function positionNavIndicator(event: SyntheticEvent<HTMLAnchorElement>) {
    const link = event.currentTarget;
    const nav = link.parentElement;
    if (!nav) return;

    nav.style.setProperty("--nav-indicator-x", `${link.offsetLeft}px`);
    nav.style.setProperty("--nav-indicator-width", `${link.offsetWidth}px`);
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <a
          ref={logoLink}
          href={localize("/", language)}
          aria-label={t("Glo — home", "Glo — accueil", "Glo — fandraisana")}
          className={`flex items-center gap-2 ${LOGO_COLORS[logoColor]}`}
        >
          <Logo size={28} />
          <span className="text-[9px] uppercase tracking-[0.18em] opacity-80">
            Studio
          </span>
        </a>

        <nav
          aria-label={t("Main navigation", "Navigation principale", "Fitetezana lehibe")}
          className="primary-nav relative isolate hidden items-center gap-1 rounded-full bg-white/95 px-5 py-2.5 shadow-[0_8px_30px_-10px_rgba(0,29,124,0.3)] backdrop-blur xl:flex"
        >
          <span className="nav-indicator" aria-hidden="true" />
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-pill-link rounded-full px-3 py-1.5 text-sm text-navy"
              onPointerEnter={positionNavIndicator}
              onFocus={positionNavIndicator}
            >
              <ActionLabel label={l.label} arrow={false} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher language={language} />
          <a
            href={contact.href}
            className="site-cta header-action text-sm font-medium"
          >
            <ActionLabel label={contact.label} arrow={false} />
          </a>
          <button
            type="button"
            ref={menuButton}
            aria-label={menuOpen ? t("Close menu", "Fermer le menu", "Hidio ny menio") : t("Open menu", "Ouvrir le menu", "Sokafy ny menio")}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="menu-toggle relative grid h-10 w-10 place-items-center rounded-md bg-[color:var(--color-field)] text-white transition hover:bg-[color:var(--color-deep)]"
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
            <span className="menu-toggle-close" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="container-x">
        <nav
          id="site-menu"
          aria-label={t("Menu", "Menu", "Menio")}
          inert={!menuOpen}
          aria-hidden={!menuOpen}
          className="site-menu absolute right-[clamp(1.25rem,2.5vw,2.1875rem)] w-[calc(100%-2.5rem)] max-w-sm rounded-md bg-white p-4 text-navy shadow-xl"
        >
          {[...links, contact].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="menu-link rounded-md px-4 py-3"
            >
              <span>{label}</span><span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
