import { about, interests, talks, toolbox } from "@/data/content";
import { joinEs } from "./blocks/Lists";
import { Photo } from "./blocks/Photo";

export function About() {
  return (
    <>
      <section className="page" aria-labelledby="sobre-mi">
        <h1 id="sobre-mi">Sobre mí</h1>
        <div className="split">
          <div className="split__aside">
            <Photo priority sizes="(max-width: 860px) 92vw, 36vw" />
          </div>
          <div className="prose prose--lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              {talks.text}{" "}
              <a href={talks.last.href} target="_blank" rel="noopener">
                Aquí está la más reciente
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="estudio">
        <h2 id="estudio">Lo que estudio y uso</h2>
        <dl className="defs">
          {interests.map((i) => (
            <div key={i.title}>
              <dt>{i.title}</dt>
              <dd>{i.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="block" aria-labelledby="herramientas">
        <h2 id="herramientas">Herramientas</h2>
        <dl className="defs">
          {toolbox.map((t) => (
            <div key={t.group}>
              <dt>{t.group}</dt>
              <dd>{joinEs(t.items)}.</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
