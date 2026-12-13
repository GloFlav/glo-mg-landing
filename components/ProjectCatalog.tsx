"use client";

import { localize, translate, type Language } from "@/app/languages";
import Image from "next/image";
import { useRef, useState } from "react";

type Project = { name: string; tag: string; year: string; logo?: string };

export default function ProjectCatalog({ projects, language }: { projects: Project[]; language: Language }) {
  const t = translate.bind(null, language);
  const contribution = t("Glo contribution", "Contribution de Glo", "Fandraisan’anjaran’i Glo");
  const credits = t(
    "Glo contributed to the development of these sites or products. The projects were created with other contributors.",
    "Glo a participé à la création de ces sites ou produits. Les projets ont été réalisés avec d’autres contributeurs.",
    "Nandray anjara tamin’ny fanamboarana ireo tranonkala na vokatra ireo i Glo. Nisy mpandray anjara hafa niara-niasa tamin’ireo tetikasa ireo.",
  );
  const [query, setQuery] = useState("");
  const [project, setProject] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const search = query.trim().toLocaleLowerCase("fr");
  const visible = projects.filter(({ name, tag, year }) =>
    [name, tag, year].some((value) => value.toLocaleLowerCase("fr").includes(search)),
  );

  function move(direction: number) {
    const track = list.current;
    const card = track?.firstElementChild;
    if (track && card) {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({
        left: direction * (card.getBoundingClientRect().width + gap),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  return (
    <>
      <p className="text-body mb-5 max-w-[65ch]">{credits}</p>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <label className="grid w-full max-w-sm gap-2 text-sm font-medium">
          {t("Search projects", "Rechercher un projet", "Hitady tetikasa")}
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (list.current) list.current.scrollLeft = 0;
            }}
            placeholder={t("Name, sector or year", "Nom, secteur ou année", "Anarana, sehatra na taona")}
            className="w-full rounded-lg border border-current/25 px-4 py-3"
          />
        </label>
        <div className="flex items-center gap-3">
          <span role="status" className="text-sm">
            {visible.length} {visible.length === 1 ? t("project", "projet", "tetikasa") : t("projects", "projets", "tetikasa")}
          </span>
          <button type="button" aria-label={t("Scroll left", "Faire défiler vers la gauche", "Ahodino miankavia")} aria-controls="project-list" onClick={() => move(-1)} className="catalog-arrow">←</button>
          <button type="button" aria-label={t("Scroll right", "Faire défiler vers la droite", "Ahodino miankavanana")} aria-controls="project-list" onClick={() => move(1)} className="catalog-arrow">→</button>
        </div>
      </div>
      <ul id="project-list" ref={list} tabIndex={0} aria-label={t("Projects", "Projets", "Tetikasa")} className="project-track">
        {visible.map(({ name, tag, year, logo }) => (
          <li key={name} className="project-card">
            <button
              type="button"
              className="project-card-button"
              onClick={() => {
                setProject({ name, tag, year });
                dialog.current?.showModal();
              }}
            >
              <span className="text-caption">{tag}</span>
              <span aria-hidden="true" className="project-card-arrow">↗</span>
              {logo && (
                <span className="project-logo">
                  <Image src={logo} alt="" fill sizes="160px" />
                </span>
              )}
              <span>
                <span className="text-h2 block break-words">{name}</span>
                <span className="text-caption">{year} · {contribution}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title">
        <form method="dialog">
          <button type="submit" aria-label={t("Close project details", "Fermer la fiche projet", "Hidio ny antsipirian’ny tetikasa")} className="catalog-arrow">×</button>
        </form>
        {project && (
          <div className="px-6 pb-8">
            <p className="text-caption mb-3">{project.tag} · {project.year}</p>
            <h2 id="project-title" className="text-h2 mb-4">{project.name}</h2>
            <p className="text-body mb-6">{credits}</p>
            <a href={localize("/contact/", language)} className="site-link">{t("Discuss a similar project", "Parler d’un projet similaire", "Hiresaka tetikasa mitovy")} ↗</a>
          </div>
        )}
      </dialog>
      {visible.length === 0 && <p className="py-8">{t("No projects match your search.", "Aucun projet ne correspond à cette recherche.", "Tsy misy tetikasa mifanaraka amin’ny fikarohana.")}</p>}
    </>
  );
}
