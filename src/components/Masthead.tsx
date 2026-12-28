import Link from "next/link";
import { hero, links } from "@/data/content";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./icons";
import { LocalTime } from "./v2/LocalTime";
import { Pending } from "./v2/Pending";
import { Portrait } from "./v2/Portrait";

/** Hero: presentación a la izquierda y foto a la derecha, con datos verificables. */
export function Masthead() {
  return (
    <header className="hero2">
            <div className="hero2__inner">
        <div className="hero2__text">
          <p className="eyebrow">
            <span className="pulse" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 className="hero2__title">
            Salome
            <br />
            <span className="hero2__last">Arboleda</span>
          </h1>
          <p className="hero2__lede">
            {hero.lede[0]} <em>{hero.lede[1]}</em>
            {hero.lede[2]}
          </p>

          <ul className="hero2__now" aria-label="Dónde trabajo hoy">
            {hero.now.map((n) => (
              <li key={n.org}>
                <span className="hero2__nowdot" aria-hidden="true" />
                {n.label} en <b>{n.org}</b>
                <Pending what={n.pending} />
              </li>
            ))}
          </ul>

          <div className="hero2__actions">
            <Link className="dbtn dbtn--primary" href="/proyectos">
              Ver proyectos <span aria-hidden="true">→</span>
            </Link>
            <Link className="dbtn" href="/contacto">
              Hablemos
            </Link>
            <span className="hero2__social">
              <a className="hero2__icon" href={links.github} target="_blank" rel="noopener" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a className="hero2__icon" href={links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a className="hero2__icon" href={links.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </span>
          </div>

          <p className="hero2__meta">
            <span>Medellín, Colombia</span>
            <span aria-hidden="true">·</span>
            <span>
              <LocalTime /> hora local
            </span>
          </p>
        </div>

        <div className="hero2__media">
          <Portrait priority />
          <ul className="hero2__badges" aria-label="Destacados">
            {hero.badges.map((b, i) => (
              <li key={b.v} className={`hero2__badge hero2__badge--${i}`}>
                <b>{b.k}</b>
                <span>{b.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
