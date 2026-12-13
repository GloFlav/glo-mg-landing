import type { ReactNode } from "react";

export default function InteriorPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main data-logo-color="blue" className="bg-white pb-24 pt-40">
      <div className="container-x">
        <a href="/" className="site-link mb-8 inline-block">← Accueil</a>
        <h1 className="hero-copy text-h1 mb-12 text-field">{title}</h1>
        {children}
      </div>
    </main>
  );
}
