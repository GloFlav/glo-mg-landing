"use client";

import type { FormEvent } from "react";
import { translate, type Language } from "@/app/languages";
import ActionLabel from "./ActionLabel";

export default function ContactForm({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  function composeEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(fields.get("topic")));
    const message = encodeURIComponent(
      `${fields.get("message")}\n\n${fields.get("name")}\n${fields.get("email")}`,
    );
    window.location.href = `mailto:flavien@glo.mg?subject=${subject}&body=${message}`;
  }

  return (
    <form onSubmit={composeEmail} className="site-card grid gap-5">
      <label className="contact-field">{t("Subject", "Sujet", "Lohahevitra")}
        <select name="topic" required>
          <option>{t("New project", "Nouveau projet", "Tetikasa vaovao")}</option>
          <option>{t("Partnership", "Partenariat", "Fiaraha-miasa")}</option>
          <option>{t("Careers", "Carrière", "Asa")}</option>
          <option>{t("Other request", "Autre demande", "Fangatahana hafa")}</option>
        </select>
      </label>
      <label className="contact-field">{t("Name", "Nom", "Anarana")} <input name="name" autoComplete="name" required /></label>
      <label className="contact-field">{t("Email address", "Adresse e-mail", "Adiresy mailaka")} <input type="email" name="email" autoComplete="email" required /></label>
      <label className="contact-field">{t("Message", "Message", "Hafatra")} <textarea name="message" rows={5} required /></label>
      <button className="site-cta w-fit" type="submit"><ActionLabel label={t("Open in my email app", "Ouvrir dans ma messagerie", "Sokafy amin’ny fampiharana mailaka")} /></button>
    </form>
  );
}
