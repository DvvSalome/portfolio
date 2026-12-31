import Image from "next/image";
import Link from "next/link";
import hackaton from "@/assets/sobre-mi/hackaton-barranquilla.webp";
import { Grover } from "@/components/blocks/Grover";
import { Jobs, joinEs, TalkGrid } from "@/components/blocks/Lists";
import { BookLine } from "@/components/blocks/Mentoring";
import { Pending } from "@/components/blocks/Pending";
import { MentorPanels } from "@/components/blocks/MentorPanels";
import { ProjectCarousel } from "@/components/blocks/ProjectCarousel";
import { ZoomShot } from "@/components/blocks/ZoomShot";
import { awards, events, hero, links, mentoring, projects, talkList } from "@/data/content";

const pick = ["certitradicion", "gestiones-electricas", "fourg-inmersivo", "pokemonad", "pokeworld-flight", "laboratorio-grover", "innova-social"];
const shown = pick.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
const live = projects.filter((p) => p.status === "produccion").length;
/** Nombres reales, todos salen de content.ts: trabajo, clientes, hackatones y eventos donde habló. */
const been = [
  "Paystand",
  "Techcaribe Show",
  "Urpe AI Lab",
  "Certitradición",
  "Monad Blitz",
  "DevFest Cartagena",
  "Gestiones Eléctricas",
  "Build with AI",
  "Visible Builders",
  "FourG Solutions",
  "Students For Liberty",
  "Innova Social 5.0",
  "Generative UI Hackathon",
  "Caribeconf",
];

export default function Home() {
  return (
    <main id="contenido">
      <section className="cover cover--duo" aria-labelledby="nombre">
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
          Desarrolladora de software,
          <br />
          speaker y mentora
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

      <ZoomShot
        src="/proyectos/gestiones-electricas.webp"
        alt="Inicio del sitio de Gestiones Eléctricas, una firma de ingeniería eléctrica, hecho por Salome."
        left="Del código"
        right="a producción"
      />

      <section className="reel" aria-labelledby="proyectos">
        <div className="reel__top">
          <h2 id="proyectos" className="display">
            Mejores proyectos
          </h2>
          <p>
            {projects.length} publicados, {live} en producción con clientes.{" "}
            <Link href="/proyectos">Ver los {projects.length}</Link>
          </p>
        </div>
        <ProjectCarousel list={shown} />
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
        <h2 id="hackatones" className="display">
          Hackatones
        </h2>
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
        <p className="wins__also">También he competido en {joinEs(events)}.</p>
      </section>

      <section className="been" aria-labelledby="estado">
        <h2 id="estado" className="display">
          Dónde he estado
        </h2>
        <ul className="been__names" aria-label="Empresas, clientes, hackatones y eventos">
          {been.map((n, i) => (
            <li key={n} className={`been__n been__n--${i % 4}`}>
              {n}
            </li>
          ))}
        </ul>
        <dl className="been__nums">
          <div>
            <dt>proyectos publicados</dt>
            <dd>{projects.length}</dd>
          </div>
          <div>
            <dt>en producción con clientes</dt>
            <dd>{live}</dd>
          </div>
          <div>
            <dt>podios en hackatones</dt>
            <dd>{awards.length}</dd>
          </div>
          <div>
            <dt>charlas en 2026</dt>
            <dd>{talkList.length}</dd>
          </div>
        </dl>
      </section>

      <section className="mentor mentor--color" aria-labelledby="mentorias">
        <div className="mentor__wrap mentor__wrap--stack">
          <div className="mentor__head">
            <h2 id="mentorias" className="display">
              Mentorías
            </h2>
            <p className="block__lede">{mentoring.lede}</p>
          </div>
          <MentorPanels />
          <BookLine />
        </div>
      </section>

      <section className="howto" aria-labelledby="como">
        <h2 id="como" className="display">
          Cómo funciona
        </h2>
        <ol className="howto__list">
          {mentoring.steps.map((s, i) => (
            <li key={s}>
              <span className="howto__n" aria-hidden="true">
                {i + 1}
              </span>
              <p>{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="block" aria-labelledby="trabajo">
        <h2 id="trabajo">Trabajo</h2>
        <Jobs />
      </section>

      <section className="block" aria-labelledby="charlas">
        <h2 id="charlas">Charlas</h2>
        <TalkGrid />
      </section>

      <section className="ask" aria-labelledby="hablamos">
        <h2 id="hablamos" className="display">
          ¿Hablamos de tu <span>próximo proyecto?</span>
        </h2>
        <p>Una web, una charla, una mentoría o un puesto. Respondo más rápido por Instagram.</p>
        <p className="ask__actions">
          <a className="blob blob--yellow" href={links.instagram} target="_blank" rel="noopener">
            Escríbeme a @dvvsalom3
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener">
            GitHub
          </a>
        </p>
      </section>
    </main>
  );
}
