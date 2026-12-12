import Hero from "@/components/Hero";

const PROJECTS = [
  { name: "Gasy Mind", tag: "SaaS · RH IA", year: "2026" },
  { name: "Lexia-IA", tag: "SaaS · Juridique", year: "2025" },
  { name: "HelloSoins", tag: "Marketplace · Santé", year: "2025" },
  { name: "APIQA", tag: "Web · Refonte", year: "2026" },
  { name: "uaceem.mg", tag: "Web · Éducation", year: "2025" },
  { name: "mada-geo-data", tag: "Lib · Open-source", year: "2025" },
  { name: "resto.glo.mg", tag: "SaaS · Restauration", year: "2026" },
  { name: "drop.glo.mg", tag: "Tool · E-commerce", year: "2026" },
];

const AUDIENCES = [
  {
    label: "For Startups",
    title: "Launch something that feels inevitable.",
    description:
      "On conçoit, code et déploie la V1 qui vous positionne — landing, produit, back-office.",
    cta: "Start a project",
  },
  {
    label: "For Agencies",
    title: "The tech partner your clients will love.",
    description:
      "On vient en renfort sur vos projets — direction technique, dev frontend/backend, 3D web.",
    cta: "Become a partner",
  },
];

const NEWS = [
  {
    date: "Dec 12, 2026",
    title: "Gasy Mind — RH platform shipped.",
    excerpt: "Phase 0 livrée : multi-tenant, 5 modules IA, infrastructure complète.",
  },
  {
    date: "Oct 02, 2026",
    title: "APIQA refonte — demo live.",
    excerpt: "Proposition externe à l'agence APIQA Antananarivo : glass morphism + GSAP.",
  },
  {
    date: "Jul 15, 2025",
    title: "Lexia-IA — SaaS juridique en production.",
    excerpt: "Suite d'outils IA pour avocats, notaires, experts-comptables.",
  },
];

export default function Home() {
  return (
    <main className="pt-[34px]">
      <Hero />

      {/* Portfolio section — cards projets */}
      <section id="work" className="bg-white py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <div className="mb-[clamp(2rem,4vw,4rem)] flex items-end justify-between gap-6">
            <div>
              <p className="text-caption mb-4 text-[color:var(--color-field)]">
                01 / Our work
              </p>
              <h2 className="text-h2 max-w-[22ch]">
                Products we built,<br />
                clients we helped ship.
              </h2>
            </div>
            <a
              href="#news"
              className="hidden shrink-0 text-sm text-[color:var(--color-navy)] underline underline-offset-4 transition hover:text-[color:var(--color-field)] md:inline"
            >
              See all work →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PROJECTS.map((p) => (
              <article
                key={p.name}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-[color:var(--color-ice)] p-5 transition hover:bg-[color:var(--color-deep)] hover:text-white"
              >
                <p className="text-caption text-[color:var(--color-field)] transition group-hover:text-white/80">
                  {p.tag}
                </p>
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                  <h3 className="text-h3 text-[color:var(--color-fg)] transition group-hover:text-white">
                    {p.name}
                  </h3>
                  <span className="text-caption text-[color:var(--color-navy)]/60 transition group-hover:text-white/70">
                    {p.year}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Audiences — comme Nova "For Patients / For Professionals" */}
      <section id="about" className="bg-[color:var(--color-ice)] py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <p className="text-caption mb-4 text-[color:var(--color-field)]">
            02 / Who we work with
          </p>
          <h2 className="text-h2 mb-[clamp(2rem,5vw,4rem)] max-w-[20ch]">
            Two audiences,<br />
            one studio.
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {AUDIENCES.map((a) => (
              <article
                key={a.label}
                className="flex flex-col justify-between rounded-2xl bg-white p-8 transition hover:shadow-lg md:p-10"
              >
                <div>
                  <p className="text-caption mb-4 text-[color:var(--color-field)]">{a.label}</p>
                  <h3 className="text-h2 mb-6 max-w-[16ch]">{a.title}</h3>
                  <p className="text-body max-w-[42ch] text-[color:var(--color-navy)]/70">
                    {a.description}
                  </p>
                </div>
                <a
                  href="mailto:flavien@glo.mg"
                  className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[color:var(--color-field)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[color:var(--color-deep)]"
                >
                  {a.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12H19M13 6L19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* News feed */}
      <section id="news" className="bg-white py-[clamp(4rem,8vw,8rem)]">
        <div className="container-x">
          <div className="mb-[clamp(2rem,4vw,4rem)] flex items-end justify-between gap-6">
            <div>
              <p className="text-caption mb-4 text-[color:var(--color-field)]">
                03 / News
              </p>
              <h2 className="text-h2 max-w-[20ch]">
                Latest from the studio.
              </h2>
            </div>
            <a
              href="#"
              className="hidden shrink-0 text-sm text-[color:var(--color-navy)] underline underline-offset-4 transition hover:text-[color:var(--color-field)] md:inline"
            >
              All posts →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS.map((n) => (
              <article
                key={n.title}
                className="group flex flex-col gap-4 border-t border-[color:var(--color-hairline)] pt-6"
              >
                <p className="text-caption text-[color:var(--color-navy)]/60">{n.date}</p>
                <h3 className="text-h3 transition group-hover:text-[color:var(--color-field)]">
                  {n.title}
                </h3>
                <p className="text-body text-[color:var(--color-navy)]/70">{n.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="bg-[color:var(--color-deep)] py-[clamp(3rem,6vw,5rem)] text-white"
      >
        <div className="container-x">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-caption mb-4 text-white/60">04 / Let&rsquo;s talk</p>
              <h2 className="text-h1 max-w-[18ch] text-white">
                Updates on brands, products and partnerships.
              </h2>
            </div>
            <a
              href="mailto:flavien@glo.mg"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-medium text-[color:var(--color-deep)] transition hover:bg-[color:var(--color-ice)]"
            >
              flavien@glo.mg
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-caption text-white/60">
            <span>© 2026 Glo studio · Antananarivo</span>
            <a href="https://flavien.glo.mg" className="transition hover:text-white">
              Founded by Flavien ↗
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
