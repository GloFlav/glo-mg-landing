"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function BrandMotion({ children, brand, className = "" }: { children: ReactNode; brand: string; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(root.querySelectorAll("[data-brand-intro]"), { y: 22, opacity: 0.45 }, {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity",
      });
      const cover = root.querySelector("[data-brand-cover]");
      if (cover) {
        gsap.fromTo(cover, { yPercent: -3, scale: 1.07 }, {
          yPercent: 3, ease: "none",
          scrollTrigger: { trigger: cover.closest(".brand-hero"), start: "top top", end: "bottom top", scrub: 0.25 },
        });
      }
      root.querySelectorAll("[data-brand-group]").forEach((group) => {
        gsap.fromTo(group.querySelectorAll("[data-brand-item]"), { y: 20, opacity: 0.55 }, {
          y: 0, opacity: 1, duration: 0.55, stagger: 0.09, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        });
      });
    });
    return () => media.revert();
  }, { scope });

  return <div ref={scope} className={`brand-page brand-${brand} ${className}`}>{children}</div>;
}
