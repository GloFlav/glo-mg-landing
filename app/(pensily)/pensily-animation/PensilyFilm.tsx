"use client";

import { useEffect, useRef, useState } from "react";
import { paintScene } from "./scene";

const chapters = [
  { name: "Les racines", text: "Entre les baobabs et les ravinalas, le paysage s’éveille." },
  { name: "Le vivant", text: "Un maki bondit. Les zébus tracent leur chemin." },
  { name: "L’horizon", text: "Les chemins partent de Madagascar et se croisent au-delà de l’île." },
];
const secondsPerChapter = 6;

export default function PensilyFilm() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLElement>(null);
  const time = useRef(0);
  const displayedChapter = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const node = canvas.current;
    const player = stage.current;
    const context = node?.getContext("2d");
    if (!node || !context || !player) return;

    let frame = 0;
    let visible = false;
    let last = 0;

    function draw() {
      if (node && context) paintScene(context, node.width, node.height, displayedChapter.current, time.current);
    }

    function stop() {
      cancelAnimationFrame(frame);
      last = 0;
    }

    function tick(now: number) {
      time.current += last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (time.current >= secondsPerChapter * chapters.length) {
        finished.current = true;
        setPlaying(false);
        return;
      }
      const scene = Math.floor(time.current / secondsPerChapter);
      if (displayedChapter.current !== scene) {
        displayedChapter.current = scene;
        setChapter(scene);
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    function update() {
      stop();
      draw();
      if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    const size = new ResizeObserver(([entry]) => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      node.width = Math.max(1, Math.round(entry.contentRect.width * dpr));
      node.height = Math.max(1, Math.round(entry.contentRect.height * dpr));
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    size.observe(node);
    intersection.observe(player);
    document.addEventListener("visibilitychange", update);
    update();

    return () => {
      stop();
      size.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [playing, chapter]);

  function select(index: number) {
    finished.current = false;
    displayedChapter.current = index;
    time.current = index * secondsPerChapter;
    setPlaying(false);
    setChapter(index);
  }

  function togglePlayback() {
    if (finished.current) {
      select(0);
      setPlaying(true);
      return;
    }
    setPlaying(!playing);
  }

  return (
    <section id="film" ref={stage} className="pensily-stage" data-chapter={chapter} aria-label="Film interactif">
      <div className="pensily-landscape" />
      <canvas ref={canvas} className="pensily-canvas" aria-hidden="true" />
      <div className="pensily-frame">
        <div className="pensily-copy">
          <p>Studio d’animation · Madagascar</p>
          <h1>Pensily<br />Animation<span>.</span></h1>
          <p className="pensily-caption" aria-live={playing ? "off" : "polite"}>{chapters[chapter].text}</p>
        </div>
        <div className="pensily-player">
          <button type="button" className="pensily-play" onClick={togglePlayback}>
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span> {playing ? "Pause" : "Lire le film"}
          </button>
          <div className="pensily-chapters" aria-label="Tableaux du film">
            {chapters.map(({ name }, index) => (
              <button type="button" key={name} aria-pressed={chapter === index} onClick={() => select(index)}>{name}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
