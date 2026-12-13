"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const content = root.current;
    if (!content) return;
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        if (conditions?.reduce) return;

        const desktop = conditions?.desktop;
        const hero = content.querySelector("#top");

        if (hero) {
          gsap.fromTo(
            hero,
            { "--hero-photo-shift": "0%", "--hero-photo-scale": 1, "--hero-copy-shift": "0%" },
            {
              "--hero-photo-shift": desktop ? "8%" : "4%",
              "--hero-photo-scale": desktop ? 1.18 : 1.1,
              "--hero-copy-shift": desktop ? "4%" : "0%",
              ease: "none",
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.24 },
            },
          );
        }

        content.querySelectorAll("[data-reveal]").forEach((section) => {
          const items = section.querySelectorAll("[data-motion-item]");
          if (!items.length) return;

          gsap.fromTo(
            items,
            { opacity: 0.48, y: desktop ? 30 : 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: { amount: desktop ? 0.3 : 0.18 },
              ease: "power2.out",
              clearProps: "opacity,transform",
              scrollTrigger: { trigger: section, start: "top 88%", once: true },
            },
          );
        });
      },
    );

    return () => media.revert();
  }, { scope: root });

  return <main ref={root}>{children}</main>;
}
