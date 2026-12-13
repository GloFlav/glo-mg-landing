"use client";

import type { FormEvent } from "react";
import ActionLabel from "./ActionLabel";

export default function ContactForm() {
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
      <label className="contact-field">Sujet
        <select name="topic" required>
          <option>Nouveau projet</option>
          <option>Partenariat</option>
          <option>Carrière</option>
          <option>Autre demande</option>
        </select>
      </label>
      <label className="contact-field">Nom <input name="name" autoComplete="name" required /></label>
      <label className="contact-field">Adresse e-mail <input type="email" name="email" autoComplete="email" required /></label>
      <label className="contact-field">Message <textarea name="message" rows={5} required /></label>
      <button className="site-cta w-fit" type="submit"><ActionLabel label="Ouvrir dans ma messagerie" /></button>
    </form>
  );
}
