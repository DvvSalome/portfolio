import type { Metadata } from "next";
import { ContactBand } from "@/components/blocks/ContactBand";
import { Hackathons, Jobs, Talks } from "@/components/blocks/Lists";
import { career, site } from "@/data/content";

export const metadata: Metadata = {
  title: `Trayectoria, ${site.name}`,
  description: "Dónde trabaja Salome Arboleda, sus charlas, sus hackatones y lo que está aprendiendo.",
};

export default function Trayectoria() {
  return (
    <main id="contenido">
      <section className="page" aria-labelledby="trayectoria-title">
        <h1 id="trayectoria-title">Trayectoria</h1>
        <p className="page__lede">{career.intro}</p>
      </section>
      <section className="block" aria-labelledby="trabajo">
        <h2 id="trabajo">Trabajo</h2>
        <Jobs />
      </section>
      <section className="block" aria-labelledby="charlas">
        <h2 id="charlas">Charlas</h2>
        <Talks />
      </section>
      <section className="block" aria-labelledby="hackatones">
        <h2 id="hackatones">Hackatones</h2>
        <Hackathons />
      </section>
      <section className="block" aria-labelledby="aprendiendo">
        <h2 id="aprendiendo">Lo que estoy aprendiendo</h2>
        <dl className="defs">
          {career.learning.map((l) => (
            <div key={l.title}>
              <dt>{l.title}</dt>
              <dd>{l.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ContactBand />
    </main>
  );
}
