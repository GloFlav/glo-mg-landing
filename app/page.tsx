import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Manifesto — placeholder */}
      <section id="manifesto" className="section-y">
        <div className="container-x">
          <p className="text-mono-xs text-[color:var(--color-muted)] mb-10">
            02 / Thesis
          </p>
          <h2 className="text-display-lg max-w-[20ch]">
            The web is tired of being flat. We give it <em className="italic">weight</em>.
          </h2>
        </div>
      </section>

      {/* Work — placeholder */}
      <section
        id="work"
        className="section-y bg-[color:var(--color-bg-contrast)] text-[color:var(--color-fg-on-contrast)]"
      >
        <div className="container-x">
          <p className="text-mono-xs opacity-60 mb-10">03 / Our work</p>
          <h2 className="text-display-lg max-w-[18ch]">Case studies coming next session.</h2>
        </div>
      </section>

      {/* Services — placeholder */}
      <section id="services" className="section-y">
        <div className="container-x">
          <p className="text-mono-xs text-[color:var(--color-muted)] mb-10">04 / Services</p>
          <h2 className="text-display-lg max-w-[20ch]">Four crafts, one studio.</h2>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="section-y bg-[color:var(--color-bg-contrast)] text-[color:var(--color-fg-on-contrast)]"
      >
        <div className="container-x">
          <p className="text-mono-xs opacity-60 mb-10">05 / Contact</p>
          <h2 className="text-display-lg max-w-[22ch]">
            Let&rsquo;s build something that moves.
          </h2>
          <a
            href="mailto:flavien@glo.mg?subject=Start%20a%20project"
            className="mt-10 inline-block text-display-lg underline-offset-8 hover:underline"
          >
            flavien@glo.mg
          </a>
        </div>
      </section>

      <footer className="border-t border-[color:var(--color-hairline)]">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-[color:var(--color-muted)]">
          <span>© {new Date().getFullYear()} Glo studio · Antananarivo</span>
          <a href="https://flavien.glo.mg" className="hover:text-[color:var(--color-fg)]">
            Founded by Flavien ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
