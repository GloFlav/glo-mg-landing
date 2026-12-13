"use client";

import Image from "next/image";
import type { PointerEvent, ReactNode } from "react";

const portrait = "/hero/glo-portrait.jpg";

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
  function positionLens(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--lens-x", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--lens-y", `${event.clientY - bounds.top}px`);
    element.dataset.lensActive = "true";
  }

  function hideLens(event: PointerEvent<HTMLElement>) {
    delete event.currentTarget.dataset.lensActive;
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
      <div className="hero-lens" aria-hidden="true" inert>
        <div className="hero-stage hero-lens-scene">
          <Portrait />
          {children}
        </div>
      </div>
      <div className="hero-lens-refraction" aria-hidden="true" inert>
        <div className="hero-stage hero-lens-scene">
          <Portrait />
          {children}
        </div>
      </div>
      <div className="hero-lens-rim" aria-hidden="true" />
    </section>
  );
}
