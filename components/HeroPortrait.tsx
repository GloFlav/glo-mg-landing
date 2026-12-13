"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

const portrait = "/hero/glo-portrait.jpg";
const zoomDuration = 340;
const displacementScale = 0.65;

function Portrait({ description = "" }: { description?: string }) {
  return (
    <div className="hero-portrait">
      <Image
        src={portrait}
        alt={description}
        fill
        preload={Boolean(description)}
        sizes="(min-width: 768px) 70vw, 100vw"
        className="object-cover object-[67%_center]"
      />
    </div>
  );
}

export default function HeroPortrait({ children, description }: { children: ReactNode; description: string }) {
  const radiusMarker = useRef<HTMLDivElement>(null);
  const map = useRef<SVGFEImageElement>(null);
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const frame = useRef(0);
  const radius = useRef(0);
  const strength = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function positionLens(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    if (!map.current || !displacement.current || !radiusMarker.current) return;

    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    radius.current = radiusMarker.current.getBoundingClientRect().width / 2;

    element.style.setProperty("--lens-x", `${x}px`);
    element.style.setProperty("--lens-y", `${y}px`);
    map.current.setAttribute("x", String(x - radius.current));
    map.current.setAttribute("y", String(y - radius.current));
    map.current.setAttribute("width", String(radius.current * 2));
    map.current.setAttribute("height", String(radius.current * 2));

    if (element.dataset.lensActive) return;
    element.dataset.lensActive = "true";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      strength.current = 1;
      displacement.current.setAttribute("scale", String(radius.current * displacementScale));
      return;
    }

    const start = performance.now();
    function ramp(now: number) {
      const progress = Math.min(1, (now - start) / zoomDuration);
      strength.current = 1 - (1 - progress) ** 3;
      displacement.current?.setAttribute("scale", String(radius.current * displacementScale * strength.current));
      if (progress < 1) frame.current = requestAnimationFrame(ramp);
    }
    frame.current = requestAnimationFrame(ramp);
  }

  function hideLens(event: PointerEvent<HTMLElement>) {
    delete event.currentTarget.dataset.lensActive;
    cancelAnimationFrame(frame.current);
    strength.current = 0;
    displacement.current?.setAttribute("scale", "0");
  }

  return (
    <section
      id="top"
      data-logo-color="blue"
      className="hero-stage hero-interactive bg-white"
      onPointerMove={positionLens}
      onPointerLeave={hideLens}
      onPointerCancel={hideLens}
    >
      <Portrait description={description} />
      {children}
      <svg className="hero-lens-definitions" aria-hidden="true">
        <filter id="glo-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feFlood floodColor="#808080" result="neutral" />
          <feImage ref={map} href="/hero/lens-map.png" width="1" height="1" preserveAspectRatio="none" result="coordinates" />
          <feMerge result="coordinateMap">
            <feMergeNode in="neutral" />
            <feMergeNode in="coordinates" />
          </feMerge>
          <feDisplacementMap ref={displacement} in="SourceGraphic" in2="coordinateMap" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="hero-lens" aria-hidden="true" inert>
        <div className="hero-stage hero-lens-scene">
          <Portrait />
          {children}
        </div>
      </div>
      <div ref={radiusMarker} className="hero-lens-rim" aria-hidden="true" />
    </section>
  );
}
