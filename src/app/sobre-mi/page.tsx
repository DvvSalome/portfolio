import type { Metadata } from "next";
import { About } from "@/components/About";
import { ContactBand } from "@/components/blocks/ContactBand";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: `Sobre mí, ${site.name}`,
  description: "Quién es Salome Arboleda: desarrolladora de software en Medellín, speaker y ganadora de hackatones.",
};

export default function SobreMi() {
  return (
    <main id="contenido">
      <About />
      <ContactBand />
    </main>
  );
}
