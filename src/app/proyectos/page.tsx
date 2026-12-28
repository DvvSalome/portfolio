import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/blocks/ContactBand";
import { ProjectIndex, projectState } from "@/components/blocks/Lists";
import { groups, links, projects, site } from "@/data/content";

export const metadata: Metadata = {
  title: `Proyectos, ${site.name}`,
  description: "Proyectos de Salome Arboleda: sitios para clientes, hackatones y experimentos.",
};

const sections = groups
  .map((g) => ({ ...g, list: projects.filter((p) => p.group === g.id) }))
  .filter((s) => s.list.length);

export default function Proyectos() {
  return (
    <main id="contenido">
      <section className="page" aria-labelledby="proyectos-title">
        <h1 id="proyectos-title">Proyectos</h1>
        <p className="page__lede">
          {projects.length} proyectos, cada uno con su sitio en vivo o su código. Los sitios para clientes los hice casi
          todos con FourG Solutions.
        </p>
      </section>

      {sections.map((s) => {
        const withShot = s.list.filter((p) => p.image);
        const noShot = s.list.filter((p) => !p.image);
        return (
          <section key={s.id} className="block" aria-labelledby={`g-${s.id}`}>
            <h2 id={`g-${s.id}`}>{s.title}</h2>
            <p className="block__lede">{s.sub}</p>
            {withShot.length > 0 && (
              <ul className="shots">
                {withShot.map((p) => (
                  <li key={p.id}>
                    <Link href={`/proyectos/${p.id}`} className="shot">
                      <Image src={p.image!} alt="" width={1280} height={800} sizes="(max-width: 760px) 92vw, 44vw" />
                      <span className="shot__title">{p.title}</span>
                    </Link>
                    <p>{p.description}</p>
                    <p className="muted">{projectState(p)}</p>
                  </li>
                ))}
              </ul>
            )}
            {noShot.length > 0 && <ProjectIndex list={noShot} />}
          </section>
        );
      })}

      <section className="block">
        <p>
          El resto de mi código está en{" "}
          <a href={links.github} target="_blank" rel="noopener">
            github.com/DvvSalome
          </a>
          .
        </p>
      </section>
      <ContactBand />
    </main>
  );
}
