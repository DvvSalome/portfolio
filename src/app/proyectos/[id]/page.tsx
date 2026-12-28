import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/blocks/ContactBand";
import { joinEs } from "@/components/blocks/Lists";
import { projects, site, statusLabel } from "@/data/content";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  return p ? { title: `${p.title}, un proyecto de ${site.name}`, description: p.description } : {};
}

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const i = projects.findIndex((x) => x.id === id);
  const p = projects[i];
  if (!p) notFound();
  const next = projects[(i + 1) % projects.length]!;
  const facts = [p.context, p.year].filter(Boolean).join(", ");

  return (
    <main id="contenido">
      <article className="page case" aria-labelledby="case-title">
        <p className="case__back">
          <Link href="/proyectos">Todos los proyectos</Link>
        </p>
        <h1 id="case-title">{p.title}</h1>
        <p className="page__lede">{p.description}</p>
        <p className="muted">
          {[facts, p.award ?? (p.status ? statusLabel[p.status] : "")].filter(Boolean).join(". ")}.
        </p>

        {p.image && (
          <figure className="case__shot">
            <Image src={p.image} alt={`Captura de ${p.title}`} width={1280} height={800} priority sizes="(max-width: 1100px) 92vw, 1040px" />
          </figure>
        )}

        <div className="split split--case">
          <div className="prose">
            <h2>Qué hace</h2>
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <dl className="defs defs--stack">
            <div>
              <dt>Hecho con</dt>
              <dd>{joinEs(p.tags)}.</dd>
            </div>
            {p.links.demo && (
              <div>
                <dt>En vivo</dt>
                <dd>
                  <a href={p.links.demo} target="_blank" rel="noopener">
                    {host(p.links.demo)}
                  </a>
                </dd>
              </div>
            )}
            {p.links.code && (
              <div>
                <dt>Código</dt>
                <dd>
                  <a href={p.links.code} target="_blank" rel="noopener">
                    {host(p.links.code)}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <p className="case__next">
          Siguiente proyecto: <Link href={`/proyectos/${next.id}`}>{next.title}</Link>
        </p>
      </article>
      <ContactBand />
    </main>
  );
}
