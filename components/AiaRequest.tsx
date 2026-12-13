"use client";

import type { FormEvent } from "react";

export default function AiaRequest() {
  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`AIA — ${fields.get("service")}`);
    const body = encodeURIComponent(`Quartier ou commune : ${fields.get("area")}\n\n${fields.get("request")}`);
    window.location.href = `mailto:flavien@glo.mg?subject=${subject}&body=${body}`;
  }

  return (
    <div className="aia-request" id="demande">
      <div>
        <h3>Quel service recherchez-vous ?</h3>
        <p>Décrivez le besoin pour nous aider à préparer le lancement dans votre quartier.</p>
        <a className="brand-text-link" href="mailto:flavien@glo.mg?subject=AIA%20%E2%80%94%20Artisan%20partenaire">
          Vous êtes artisan ? Présentez votre activité ↗
        </a>
      </div>
      <form onSubmit={prepareRequest}>
        <label>Service souhaité
          <select name="service" required defaultValue="">
            <option value="" disabled>Choisir un service</option>
            <option>Plomberie</option>
            <option>Électricité</option>
            <option>Serrurerie</option>
            <option>Petits travaux</option>
            <option>Autre</option>
          </select>
        </label>
        <label>Quartier ou commune <input name="area" required maxLength={120} /></label>
        <label>Votre besoin <textarea name="request" required rows={3} maxLength={1200} /></label>
        <button type="submit" className="brand-button">Préparer mon message <span aria-hidden="true">↗</span></button>
      </form>
    </div>
  );
}
