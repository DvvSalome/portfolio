import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/blocks/ContactBand";
import { Grover } from "@/components/blocks/Grover";
import { Hackathons, Jobs, ProjectIndex, TalkGrid } from "@/components/blocks/Lists";
import { BookLine, OfferList } from "@/components/blocks/Mentoring";
import { Pending } from "@/components/blocks/Pending";
import { Photo } from "@/components/blocks/Photo";
import { hero, links, mentoring, projects } from "@/data/content";

const byId = (id: string) => projects.find((p) => p.id === id)!;
const lead = byId("certitradicion");
const side = [byId("fourg-inmersivo"), byId("pokemonad")];
const rest = projects.filter((p) => p.featured && p.id !== lead.id && !side.includes(p));
const live = projects.filter((p) => p.status === "produccion").length;

export default function Home() {
  return (
    <main id="contenido">
      <section className="hero" aria-labelledby="nombre">
        <h1 className="hero__name" id="nombre">
          Salome
          <br />
          Arboleda
        </h1>
        <div className="hero__body">
          <div className="hero__text prose">
            <p className="hero__intro">{hero.intro}</p>
            <p>
              Ahora trabajo en {hero.now[0]!.org} <Pending what={hero.now[0]!.pending} /> y en {hero.now[1]!.org}.{" "}
              {hero.origin}
            </p>
            <p>
              Para trabajo o charlas, escríbeme por{" "}
              <a href={links.instagram} target="_blank" rel="noopener">
                Instagram
              </a>{" "}
              o{" "}
              <a href={links.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
              . Mi código está en{" "}
              <a href={links.github} target="_blank" rel="noopener">
                GitHub
              </a>
              .
            </p>
          </div>
          <div className="hero__photo">
            <Photo priority sizes="(max-width: 860px) 92vw, 44vw" />
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="proyectos">
        <h2 id="proyectos">Proyectos</h2>
        <p className="block__lede">
          Tengo {projects.length} publicados. {live} están en producción con clientes; los demás salieron de hackatones y de
          cosas que quise entender por dentro.
        </p>

        <div className="work">
          <article className="lead" aria-labelledby="lead-title">
            <Link href={`/proyectos/${lead.id}`} className="shot" tabIndex={-1} aria-hidden="true">
              <Image src={lead.image!} alt="" width={1280} height={800} sizes="(max-width: 860px) 92vw, 58vw" />
            </Link>
            <h3 id="lead-title">
              <Link href={`/proyectos/${lead.id}`}>{lead.title}</Link>
            </h3>
            <p>{lead.description}</p>
            <p className="muted">
              {lead.context}, {lead.year}. En producción en{" "}
              <a href={lead.links.demo} target="_blank" rel="noopener">
                certitradicion.com
              </a>
              .
            </p>
          </article>
          <div className="work__side">
            {side.map((p) => (
              <article key={p.id} aria-labelledby={`${p.id}-t`}>
                <Link href={`/proyectos/${p.id}`} className="shot" tabIndex={-1} aria-hidden="true">
                  <Image src={p.image!} alt="" width={1280} height={800} sizes="(max-width: 860px) 92vw, 34vw" />
                </Link>
                <h3 id={`${p.id}-t`}>
                  <Link href={`/proyectos/${p.id}`}>{p.title}</Link>
                </h3>
                <p>{p.award ? `${p.description.split(":")[0]}. ${p.award}.` : p.description}</p>
              </article>
            ))}
          </div>
        </div>

        <ProjectIndex list={rest} />
        <p className="block__more">
          <Link href="/proyectos">Ver los {projects.length} proyectos</Link>
        </p>
      </section>

      <section className="lab" aria-labelledby="grover">
        <div className="lab__inner">
          <div className="lab__text">
            <h2 id="grover">Grover, en ocho barras</h2>
            <p>
              En AI After Hours conté cómo corrí mi primer algoritmo cuántico en un computador de IBM. Esta es la idea de
              esa charla: buscar un estado entre ocho, haciendo que su probabilidad crezca.
            </p>
            <p>
              El laboratorio completo, con esfera de Bloch y medición con ruido, está en{" "}
              <Link href="/proyectos/laboratorio-grover">Laboratorio Grover</Link>.
            </p>
          </div>
          <Grover />
        </div>
      </section>

      <section className="block mentor" aria-labelledby="mentorias">
        <div className="mentor__head">
          <h2 id="mentorias">Mentorías</h2>
          <p className="block__lede">{mentoring.lede}</p>
        </div>
        <div className="mentor__body">
          <OfferList />
          <BookLine />
          <p className="block__more">
            <Link href="/mentorias">Temas y cómo funciona</Link>
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="trabajo">
        <h2 id="trabajo">Trabajo</h2>
        <Jobs />
      </section>

      <section className="block" aria-labelledby="charlas">
        <h2 id="charlas">Charlas</h2>
        <TalkGrid />
      </section>

      <section className="block" aria-labelledby="hackatones">
        <h2 id="hackatones">Hackatones</h2>
        <Hackathons />
      </section>

      <ContactBand />
    </main>
  );
}
