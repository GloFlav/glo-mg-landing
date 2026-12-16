"use client";

import { useEffect, useRef, useState } from "react";

const scenes = [
  { id: "morondava", label: "L’allée", title: "Pensily Animation", place: "Morondava · Madagascar", detail: "ravinala", alt: "Des marcheurs sur l’allée des baobabs", detailAlt: "Un ravinala et son ombre" },
  { id: "sarety", label: "La sarety", title: "Sur la piste", place: "Une sarety, deux zébus et la fin du jour", detail: "maki", alt: "Deux zébus attelés à une sarety au coucher du soleil", detailAlt: "Un maki à queue annelée dans les herbes" },
  { id: "horizon", label: "L’horizon", title: "Au-delà de l’île", place: "Madagascar · Océan Indien", alt: "Le soleil à l’horizon derrière les baobabs" },
] as const;

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

export default function PensilyFilm() {
  const track = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const active = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const container = track.current;
    const viewport = screen.current;
    if (!container || !viewport) return;

    const panels = Array.from(viewport.querySelectorAll<HTMLElement>(".pensily-shot"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;
    let baseline = 0;
    let distance = 0;
    let ticking = true;

    function render() {
      pending = 0;
      const progress = clamp((window.scrollY - baseline) / Math.max(1, distance)) * (scenes.length - 1);
      const current = Math.round(progress);
      if (active.current !== current) {
        active.current = current;
        setChapter(current);
      }
      panels.forEach((panel, index) => {
        const travel = progress - index;
        const incoming = clamp((travel + 0.7) / 0.4);
        const outgoing = 1 - clamp((travel - 0.32) / 0.37);
        const shift = Math.max(-1, Math.min(1, travel));
        panel.style.setProperty("--shot-opacity", String(Math.min(incoming, outgoing)));
        panel.style.setProperty("--shot-travel", String(shift));
      });
    }

    function measure() {
      if (!container || !viewport) return;
      baseline = container.getBoundingClientRect().top + window.scrollY;
      distance = container.offsetHeight - viewport.offsetHeight;
      render();
    }

    function scroll() {
      if (ticking && !preference.matches && !pending) pending = requestAnimationFrame(render);
    }

    function syncPreference() {
      setMotion(!preference.matches);
    }

    const visibility = new IntersectionObserver(([entry]) => {
      ticking = entry.isIntersecting;
      if (ticking) scroll();
    });
    const size = new ResizeObserver(measure);
    visibility.observe(container);
    size.observe(container);
    size.observe(viewport);
    preference.addEventListener("change", syncPreference);
    window.addEventListener("scroll", scroll, { passive: true });
    syncPreference();
    measure();

    return () => {
      cancelAnimationFrame(pending);
      visibility.disconnect();
      size.disconnect();
      preference.removeEventListener("change", syncPreference);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <section id="film" className="pensily-track" data-motion={motion} ref={track} aria-label="Traversée en trois tableaux">
      <div className="pensily-screen" ref={screen}>
        {scenes.map((scene, index) => (
          <article key={scene.id} id={motion ? undefined : `repere-${scene.id}`} className={`pensily-shot pensily-shot--${scene.id}`} aria-hidden={motion ? chapter !== index : undefined}>
            <picture className="pensily-camera">
              <source media="(max-width: 760px)" srcSet={`/pensily/${scene.id}-mobile.webp`} />
              {/* Standalone static images retain the browser’s native picture selection. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/pensily/${scene.id}.webp`} alt={scene.alt} decoding="async" fetchPriority={index === 0 ? "high" : "low"} />
            </picture>
            {"detail" in scene && (
              <div className="pensily-foreground">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/pensily/${scene.detail}.webp`} alt={scene.detailAlt} decoding="async" />
              </div>
            )}
            {index === 2 && <span className="pensily-trajectories" aria-hidden="true"><i /><i /><i /></span>}
            <div className="pensily-shot-copy">
              <p>{scene.place}</p>
              {index === 0 ? <h1>Pensily<br />Animation</h1> : <h2>{scene.title}</h2>}
            </div>
          </article>
        ))}
        <nav className="pensily-timeline" aria-label="Repères de la traversée">
          {scenes.map(({ id, label }, index) => (
            <a key={id} href={`#repere-${id}`} aria-current={motion && chapter === index ? "step" : undefined}>
              <span aria-hidden="true">0{index + 1}</span>{label}
            </a>
          ))}
          <span className="pensily-scroll-cue" aria-hidden="true">Défiler ↓</span>
        </nav>
      </div>
      <div className="pensily-markers" aria-hidden="true">
        {scenes.map(({ id }) => <div key={id} id={motion ? `repere-${id}` : undefined} />)}
      </div>
    </section>
  );
}
