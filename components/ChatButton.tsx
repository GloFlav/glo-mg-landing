"use client";

import { useRef, type FormEvent } from "react";
import { localize, translate, type Language } from "@/app/languages";

export default function ChatButton({ language }: { language: Language }) {
  const t = translate.bind(null, language);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = t("Message Glo", "Écrire à Glo", "Manorata amin’i Glo");

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = String(new FormData(event.currentTarget).get("message") ?? "").trim();
    if (!message) return;
    const subject = encodeURIComponent(t("Project enquiry", "Demande de projet", "Fanontaniana momba ny tetikasa"));
    window.location.href = `mailto:flavien@glo.mg?subject=${subject}&body=${encodeURIComponent(message)}`;
  }

  return (
    <>
      <button type="button" className="chat-launcher" aria-label={title} aria-haspopup="dialog" aria-controls="glo-chat" onClick={() => dialog.current?.showModal()}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3a7.5 7.5 0 1 1 13.5-4.5Z" />
          <path d="M9 11.5h7M9 14.5h4" />
        </svg>
      </button>
      <dialog ref={dialog} id="glo-chat" className="chat-dialog" aria-labelledby="glo-chat-title">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-h3" id="glo-chat-title">{title}</h2>
          <form method="dialog">
            <button type="submit" aria-label={t("Close", "Fermer", "Hidio")} className="catalog-arrow">×</button>
          </form>
        </div>
        <form onSubmit={compose} className="grid gap-4">
          <label className="contact-field">
            {t("How can we help?", "Comment peut-on vous aider ?", "Ahoana no hanampianay anao?")}
            <textarea name="message" rows={4} required maxLength={1500} />
          </label>
          <button type="submit" className="site-cta justify-center">
            {t("Open in my email app", "Ouvrir dans ma messagerie", "Sokafy amin’ny mailaka")}
          </button>
          <a href={localize("/contact/", language)} className="site-link text-sm">
            {t("Contact details", "Coordonnées", "Fifandraisana")} ↗
          </a>
        </form>
      </dialog>
    </>
  );
}
