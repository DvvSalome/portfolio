import Image from "next/image";
import Link from "next/link";
import hackaton from "@/assets/sobre-mi/hackaton-barranquilla.webp";
import { ContactBand } from "@/components/blocks/ContactBand";
import { Grover } from "@/components/blocks/Grover";
import { Jobs, joinEs, TalkGrid } from "@/components/blocks/Lists";
import { BookLine, OfferList } from "@/components/blocks/Mentoring";
import { Pending } from "@/components/blocks/Pending";
import { WorkList } from "@/components/blocks/WorkList";
import { awards, events, hero, mentoring, projects } from "@/data/content";

const pick = ["certitradicion", "gestiones-electricas", "fourg-inmersivo", "pokemonad", "pokeworld-flight", "laboratorio-grover", "innova-social"];
const shown = pick.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
const live = projects.filter((p) => p.status === "produccion").length;

export default function Home() {
  return (
    <main id="contenido">
      <section className="cover" aria-labelledby="nombre">
        <div className="cover__photo">
          <Image
            src={hackaton}
            alt="Salome con su portátil en la hackatón Build with AI de Barranquilla, rodeada de otros participantes."
            priority
            placeholder="blur"
            sizes="(max-width: 860px) 100vw, 46vw"
          />
        </div>
        <p className="cover__place">
          Medellín,
          <br />
          Colombia
        </p>
        <p className="cover__role">
          Desarrolladora de software
          <br />y speaker
        </p>
        <p className="cover__caption">{hero.photoCaption}</p>
        <p className="cover__sticker">
          <span>1.º</span> en Techcaribe Show 2026
        </p>
        <h1 className="cover__name" id="nombre">
          <span className="cover__line">
            <span>Salome</span>
          </span>{" "}
          <span className="cover__line">
            <span>Arboleda</span>
          </span>
        </h1>
      </section>

      <section className="intro" aria-label="Quién soy">
        <p className="intro__big">
          Hago sitios y apps que hoy usan negocios reales, gano hackatones y explico computación cuántica en tarima.
        </p>
        <div className="intro__side">
          <p>
            Ahora trabajo en {hero.now[0]!.org} <Pending what={hero.now[0]!.pending} /> y en {hero.now[1]!.org}.{" "}
            {hero.origin}
          </p>
          <Link href="/sobre-mi" className="blob blob--ink">
            Sobre mí
          </Link>
        </div>
      </section>

      <section className="block" aria-labelledby="proyectos">
        <div className="block__top">
          <h2 id="proyectos">Proyectos</h2>
          <p className="block__count">
            {projects.length} publicados, {live} en producción con clientes
          </p>
        </div>
        <WorkList list={shown} />
        <p className="block__more">
          <Link href="/proyectos" className="blob blob--line">
            Ver los {projects.length}
          </Link>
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

      <section className="wins" aria-labelledby="hackatones">
        <h2 id="hackatones">Hackatones</h2>
        <ol className="wins__list">
          {awards.map((a, i) => (
            <li key={a.title}>
              <span className="wins__place" aria-hidden="true">
                {i + 1}.º
              </span>
              <p>
                <a href={a.href} target="_blank" rel="noopener">
                  {a.title}
                </a>
                , {a.text}.
              </p>
            </li>
          ))}
        </ol>
        <p className="wins__also">
          También he competido en {joinEs(events)}.
        </p>
      </section>

      <section className="mentor mentor--color" aria-labelledby="mentorias">
        <div className="mentor__wrap">
          <div className="mentor__head">
            <h2 id="mentorias">Mentorías</h2>
            <p className="block__lede">{mentoring.lede}</p>
            <p className="block__more">
              <Link href="/mentorias">Temas y cómo funciona</Link>
            </p>
          </div>
          <div className="mentor__body">
            <OfferList />
            <BookLine />
          </div>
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

      <ContactBand />
    </main>
  );
}
