import { groups, projects } from "@/data/content";
import { ProjectCard } from "./ProjectCard";

const featured = projects.filter((p) => p.featured);

const sections = [
  { id: "destacados", title: "Destacados", sub: "Lo que más vale la pena ver.", list: featured, big: true },
  ...groups.map((g) => ({
    id: g.id === "cliente" ? "clientes" : g.id === "hackaton" ? "hackatons" : "experimentos",
    title: g.title,
    sub: g.sub,
    list: projects.filter((p) => p.group === g.id && !p.featured),
    big: false,
  })),
].filter((s) => s.list.length);

/** Proyectos organizados por secciones, con índice para saltar. */
export function ProjectGrid() {
  return (
    <>
      <nav className="pjump" aria-label="Secciones de proyectos">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="pfilter">
            {s.title}
            <span className="pfilter__count">{s.list.length}</span>
          </a>
        ))}
      </nav>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="psec" aria-labelledby={`${s.id}-title`}>
          <header className="psec__head reveal">
            <h2 id={`${s.id}-title`}>{s.title}</h2>
            <p>{s.sub}</p>
          </header>
          <div className={s.big ? "pgrid pgrid--big" : "pgrid"}>
            {s.list.map((p, i) => (
              <ProjectCard key={p.id} project={p} featured={s.big} priority={s.big && i < 2} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
