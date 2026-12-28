import type { Metadata } from "next";
import { About } from "@/components/About";
import { ContactCTA } from "@/components/ContactCTA";
import { PageChrome } from "@/components/PageChrome";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: `Sobre mí · ${site.name}`,
  description: "Quién es Salome Arboleda: software developer en Medellín, speaker y ganadora de hackatons. Web, IA, cuántica y ciberseguridad.",
};

export default function SobreMi() {
  return (
    <main id="contenido" className="subpage">
      <About />
      <div className="subpage__cta">
        <ContactCTA />
      </div>
      <PageChrome />
    </main>
  );
}
