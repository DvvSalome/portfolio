import type { Metadata } from "next";
import { ContactBand } from "@/components/blocks/ContactBand";
import { BookLine, OfferList } from "@/components/blocks/Mentoring";
import { mentoring, site } from "@/data/content";

export const metadata: Metadata = {
  title: `Mentorías, ${site.name}`,
  description:
    "Mentorías 1:1 con Salome Arboleda: empezar en programación, React y Next.js, construir con agentes de IA y preparar hackatones y charlas.",
};

export default function Mentorias() {
  return (
    <main id="contenido">
      <section className="page page--big" aria-labelledby="mentorias-title">
        <h1 id="mentorias-title">Mentorías</h1>
        <p className="page__lede">{mentoring.lede}</p>
      </section>

      <section className="block mentor" aria-labelledby="formatos">
        <div className="mentor__head">
          <h2 id="formatos">Formatos</h2>
          <p className="block__lede">Todas son por videollamada. Si estás en Colombia pagas en pesos; si no, en dólares.</p>
          <ul className="proof" aria-label="Lo que traigo">
            {mentoring.proof.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="mentor__body">
          <OfferList />
          <BookLine />
        </div>
      </section>

      <section className="block" aria-labelledby="temas">
        <h2 id="temas">Temas</h2>
        <dl className="defs">
          {mentoring.topics.map((t) => (
            <div key={t.title}>
              <dt>{t.title}</dt>
              <dd>{t.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="block" aria-labelledby="como">
        <h2 id="como">Cómo funciona</h2>
        <ol className="steps">
          {mentoring.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      <ContactBand />
    </main>
  );
}
