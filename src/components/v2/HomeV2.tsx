import Link from "next/link";
import { career, process, projects, talkList, talks } from "@/data/content";
import { Pending } from "./Pending";

/** Franja de prueba: cifras que salen de los datos del sitio, no inventadas. */
export function Proof() {
  const items = [
    { v: projects.length, l: "proyectos publicados" },
    { v: projects.filter((p) => p.status === "produccion").length, l: "en producción con clientes" },
    { v: projects.filter((p) => p.award).length, l: "premios en hackatons" },
    { v: talkList.length, l: "charlas en 2026" },
  ];
  return (
    <section className="proof" aria-label="En cifras">
      <ul className="proof__list">
        {items.map((i) => (
          <li key={i.l} className="reveal">
            <b>{i.v}</b>
            <span>{i.l}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Experiencia en formato línea de tiempo. */
export function Experience() {
  return (
    <section className="hsec" aria-labelledby="xp-title">
      <div className="hsec__inner">
        <div className="hhead reveal">
          <div>
            <p className="hhead__path">experiencia</p>
            <h2 className="hhead__title" id="xp-title">
              Dónde trabajo
            </h2>
          </div>
          <Link className="hhead__link" href="/trayectoria">
            Trayectoria completa <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ol className="xp">
          {career.jobs.map((j) => (
            <li key={j.org} className="xp__item reveal">
              <span className="xp__period">{j.period}</span>
              <div className="xp__body">
                <h3>
                  {j.role} <span className="xp__org">· {j.org}</span>
                </h3>
                <p>{j.text}</p>
                <ul className="pcard__tags" aria-label="Tecnologías">
                  {j.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <Pending what={j.pending} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Cómo trabajo: el ciclo con agentes de IA, revisión y pruebas. */
export function Process() {
  return (
    <section className="hsec hsec--tint" aria-labelledby="process-title">
      <div className="hsec__inner">
        <div className="hhead reveal">
          <div>
            <p className="hhead__path">cómo trabajo</p>
            <h2 className="hhead__title" id="process-title">
              Rápido con IA, con cuidado en lo que sale
            </h2>
          </div>
        </div>
        <ol className="process">
          {process.map((s) => (
            <li key={s.n} className="process__step reveal">
              <span className="process__n" aria-hidden="true">
                {s.n}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Charlas recientes. */
export function Talks() {
  return (
    <section className="hsec" aria-labelledby="talks-title">
      <div className="hsec__inner">
        <div className="hhead reveal">
          <div>
            <p className="hhead__path">charlas</p>
            <h2 className="hhead__title" id="talks-title">
              Donde he hablado
            </h2>
          </div>
          <a className="hhead__link" href={talks.last.href} target="_blank" rel="noopener">
            Ver la última <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ul className="tlist">
          {talkList.map((t) => (
            <li key={t.event} className="tlist__item reveal">
              <span className="tlist__date">{t.date}</span>
              <div>
                <h3>{t.title}</h3>
                <p>
                  {t.event} · {t.place}
                </p>
                <Pending what={t.pending} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
