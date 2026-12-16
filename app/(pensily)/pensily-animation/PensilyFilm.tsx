"use client";

import { useEffect, useRef, useState } from "react";
import { drawAnimation } from "./animation";

const scenes = [
  { id: "morondava", label: "L’allée", title: "Pensily Animation", place: "Morondava · Madagascar" },
  { id: "sarety", label: "La sarety", title: "Sur la piste", place: "Une sarety, deux zébus et la fin du jour" },
  { id: "horizon", label: "L’horizon", title: "Au-delà de l’île", place: "Madagascar · Océan Indien" },
] as const;

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

export default function PensilyFilm() {
  const track = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const animation = useRef<HTMLCanvasElement>(null);
  const active = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const container = track.current;
    const viewport = screen.current;
    const canvas = animation.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!container || !viewport || !canvas || !context) return;

    const panels = Array.from(viewport.querySelectorAll<HTMLElement>(".pensily-shot"));
    const stills = Array.from(viewport.querySelectorAll<HTMLCanvasElement>(".pensily-still"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;
    let baseline = 0;
    let distance = 0;
    let ticking = true;
    let pointer = 0;

    function sizeCanvas(node: HTMLCanvasElement) {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      node.width = Math.max(1, Math.round(node.clientWidth * ratio));
      node.height = Math.max(1, Math.round(node.clientHeight * ratio));
    }

    function render() {
      if (!canvas || !context) return;
      pending = 0;
      if (preference.matches) return;
      const progress = clamp((window.scrollY - baseline) / Math.max(1, distance)) * (scenes.length - 1);
      drawAnimation(context, canvas.width, canvas.height, progress / (scenes.length - 1), pointer);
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
      if (preference.matches) {
        stills.forEach((node, index) => {
          const still = node.getContext("2d", { alpha: false });
          if (!still) return;
          sizeCanvas(node);
          drawAnimation(still, node.width, node.height, index / (scenes.length - 1), 0);
        });
      } else if (canvas) {
        sizeCanvas(canvas);
      }
      render();
    }

    function scroll() {
      if (ticking && !preference.matches && !pending) pending = requestAnimationFrame(render);
    }

    function syncPreference() {
      setMotion(!preference.matches);
      measure();
    }

    function look(event: PointerEvent) {
      if (!viewport || event.pointerType !== "mouse") return;
      pointer = (event.clientX - viewport.getBoundingClientRect().left) / viewport.clientWidth * 2 - 1;
      scroll();
    }

    function centerCamera() {
      pointer = 0;
      scroll();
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
    viewport.addEventListener("pointermove", look);
    viewport.addEventListener("pointerleave", centerCamera);
    syncPreference();

    return () => {
      cancelAnimationFrame(pending);
      visibility.disconnect();
      size.disconnect();
      preference.removeEventListener("change", syncPreference);
      window.removeEventListener("scroll", scroll);
      viewport.removeEventListener("pointermove", look);
      viewport.removeEventListener("pointerleave", centerCamera);
    };
  }, []);

  return (
    <section id="film" className="pensily-track" data-motion={motion} ref={track} aria-label="Traversée en trois tableaux">
      <div className="pensily-screen" ref={screen}>
        <canvas ref={animation} className="pensily-animation" role="img" aria-label="Paysage animé avec une sarety, des zébus, un maki et des arbres de Madagascar. Le mouvement suit le défilement." />
        {scenes.map((scene, index) => (
          <article key={scene.id} id={motion ? undefined : `repere-${scene.id}`} className={`pensily-shot pensily-shot--${scene.id}`} aria-hidden={motion ? chapter !== index : undefined}>
            <canvas className="pensily-still" aria-hidden="true" />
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
