import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact · Glo" };

export default function ContactPage() {
  return (
    <InteriorPage title="Contact">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-h2 mb-5">Parlons de votre projet.</h2>
          <a className="site-link" href="mailto:flavien@glo.mg">flavien@glo.mg</a>
          <p className="text-body mt-4">Antananarivo, Madagascar</p>
        </div>
        <ContactForm />
      </div>
    </InteriorPage>
  );
}
