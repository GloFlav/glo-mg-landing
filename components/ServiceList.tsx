import { servicesFor } from "@/app/services";
import type { Language } from "@/app/languages";

export default function ServiceList({ language }: { language: Language }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {servicesFor(language).map(({ name, description }) => (
        <li key={name} data-motion-item className="site-card">
          <h3 className="text-h3 mb-4">{name}</h3>
          <p className="text-body">{description}</p>
        </li>
      ))}
    </ul>
  );
}
