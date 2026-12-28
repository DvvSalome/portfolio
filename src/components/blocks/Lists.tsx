import Link from "next/link";
import { awards, career, events, statusLabel, talkList, type Project } from "@/data/content";
import { Pending } from "./Pending";

/** Trabajo: es una cronología, así que va en filas con su periodo. */
export function Jobs() {
  return (
    <ol className="rows">
      {career.jobs.map((j) => (
        <li key={j.org} className="row">
          <span className="row__when">{j.period}</span>
          <div className="row__what">
            <h3>
              {j.role} en {j.org}
            </h3>
            <p>{j.text}</p>
            <Pending what={j.pending} />
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Talks() {
  return (
    <ol className="rows">
      {talkList.map((t) => (
        <li key={t.date} className="row">
          <span className="row__when">{t.date}</span>
          <div className="row__what">
            <h3>{t.title}</h3>
            <p>
              {t.event}, {t.place}.
            </p>
            <Pending what={t.pending} />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Charlas en el inicio: tarjetas de texto en dos columnas, con la fecha arriba. */
export function TalkGrid() {
  return (
    <ul className="talks">
      {talkList.map((t) => (
        <li key={t.date}>
          <p className="talks__when">{t.date}</p>
          <h3>{t.title}</h3>
          <p className="muted">
            {t.event}, {t.place}.
          </p>
          <Pending what={t.pending} />
        </li>
      ))}
    </ul>
  );
}

export function Hackathons() {
  return (
    <div className="prose">
      {awards.map((a) => (
        <p key={a.title}>
          <a href={a.href} target="_blank" rel="noopener">
            {a.place} en {a.title}
          </a>
          , {a.text}.
        </p>
      ))}
      <p>También he competido en {joinEs(events)}.</p>
    </div>
  );
}

/** Índice de proyectos en tabla: nombre, qué es y de dónde salió. */
export function ProjectIndex({ list }: { list: Project[] }) {
  return (
    <table className="index">
      <thead>
        <tr>
          <th scope="col">Proyecto</th>
          <th scope="col">Qué es</th>
          <th scope="col">Estado</th>
        </tr>
      </thead>
      <tbody>
        {list.map((p) => (
          <tr key={p.id}>
            <th scope="row">
              <Link href={`/proyectos/${p.id}`}>{p.title}</Link>
            </th>
            <td>{p.description}</td>
            <td className="index__state">{projectState(p)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function projectState(p: Project) {
  if (p.award) return p.award;
  if (p.status) return statusLabel[p.status];
  return p.context ?? "";
}

export function joinEs(list: readonly string[]) {
  if (list.length < 2) return list.join("");
  return `${list.slice(0, -1).join(", ")} y ${list[list.length - 1]}`;
}
