import Image from "next/image";
import hackaton from "@/assets/sobre-mi/hackaton-barranquilla.webp";
import Link from "next/link";
import { about, interests, links, talks, toolbox, traits } from "@/data/content";
import { LinkedInIcon } from "./icons";
import { Portrait } from "./v2/Portrait";

const icons: Record<(typeof interests)[number]["icon"] | (typeof traits)[number]["icon"], React.ReactNode> = {
  quantum: (
    <>
      <circle cx="12" cy="12" r="2" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  code: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
      <path d="m14 4-4 16" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2M8.5 9a3 3 0 0 1 3-2" />
    </>
  ),
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
    </>
  ),
};

export function About() {
  return (
    <section className="about about--page" id="sobre-mi" aria-labelledby="sobre-mi-title">
      <div className="about__inner">
        <div className="about__grid">
          <div className="aphotos reveal">
            <Portrait sizes="(max-width: 900px) 80vw, 460px" />
            <figure className="aphotos__event">
              <Image
                src={hackaton}
                alt="Salome programando con el portátil en la hackaton Build with AI de Barranquilla."
                placeholder="blur"
                sizes="(max-width: 900px) 50vw, 240px"
              />
              <figcaption>Build with AI · Barranquilla</figcaption>
            </figure>
          </div>

          <div className="about__text reveal">
            <p className="about__eyebrow">
              <span className="pulse" aria-hidden="true" />
              Sobre mí
            </p>
            <h1 className="about__title" id="sobre-mi-title">
              {about.title}
            </h1>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="talkbox">
              <span className="talkbox__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">{icons.mic}</svg>
              </span>
              <div>
                <p>{talks.text}</p>
                <a className="talkbox__link" href={talks.last.href} target="_blank" rel="noopener">
                  {talks.last.label} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="about__btns">
              <Link className="dbtn dbtn--primary" href="/proyectos">
                Ver mis proyectos <span aria-hidden="true">→</span>
              </Link>
              <a className="dbtn" href={links.linkedin} target="_blank" rel="noopener">
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <h2 className="about__sub reveal">Lo que me define</h2>
        <ul className="traits">
          {traits.map((t, i) => (
            <li key={t.title} className="trait tilt reveal">
              <span className="trait__num" aria-hidden="true">
                0{i + 1}
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {icons[t.icon]}
              </svg>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="about__sub reveal">Áreas en las que trabajo</h2>
        <ul className="interests">
          {interests.map((it) => (
            <li key={it.title} className="interest tilt reveal">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {icons[it.icon]}
              </svg>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>

        <div className="about__duo about__duo--single">
          <section className="toolbox reveal" aria-labelledby="toolbox-title">
            <h2 className="about__sub about__sub--left" id="toolbox-title">
              Herramientas
            </h2>
            <dl>
              {toolbox.map((g) => (
                <div key={g.group}>
                  <dt>{g.group}</dt>
                  <dd>
                    <ul className="pcard__tags">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

        </div>
      </div>
    </section>
  );
}
