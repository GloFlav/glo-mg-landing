import { ImageResponse } from "next/og";
import type { Language } from "./languages";

export const ogSize = { width: 1200, height: 630 } as const;
export const ogContentType = "image/png" as const;

const logoSvg = `<svg width="270" height="180" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="square" stroke-linejoin="miter"><circle cx="58" cy="78" r="35"/><path d="M 58 143 A 35 35 0 0 1 93 178"/><rect x="121.5" y="17" width="13" height="102" fill="#ffffff" stroke="none"/><path d="M 185.457122 45.324685 A 35 35 0 1 1 163.430908 72.524794" stroke-linecap="butt"/></svg>`;
const logoDataUrl = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;

const copy = {
  en: {
    alt: "Glo — creative studio in Antananarivo",
    line1: "Creative studio,",
    line2: "built from Madagascar.",
    sub: "Web, AI agents, digital animation, automation and training.",
    place: "Antananarivo · Madagascar",
  },
  fr: {
    alt: "Glo — studio créatif à Antananarivo",
    line1: "Studio créatif,",
    line2: "depuis Madagascar.",
    sub: "Web, agents IA, animation numérique, automatisation et formation.",
    place: "Antananarivo · Madagascar",
  },
  mg: {
    alt: "Glo — studio famoronana eto Antananarivo",
    line1: "Studio famoronana,",
    line2: "avy eto Madagasikara.",
    sub: "Tranonkala, agent AI, sarimiaina nomerika, automatisation, fiofanana.",
    place: "Antananarivo · Madagasikara",
  },
} as const;

export function renderOgImage(language: Language) {
  const t = copy[language];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #001d7c 0%, #0056f8 100%)",
          color: "#e5eef9",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoDataUrl} width={270} height={180} alt="" style={{ display: "block" }} />
          <span
            style={{
              fontSize: 22,
              padding: "10px 22px",
              borderRadius: 999,
              border: "1px solid rgba(229,238,249,0.35)",
              color: "#e5eef9",
            }}
          >
            glo.mg
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>{t.line1}</span>
            <span>{t.line2}</span>
          </div>
          <div style={{ fontSize: 30, color: "#cbd9ef", maxWidth: 940, lineHeight: 1.3 }}>{t.sub}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: 22, color: "#a9c0e8" }}>
          <span>{t.place}</span>
          <span>EN · FR · MG</span>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}

export function altFor(language: Language) {
  return copy[language].alt;
}
