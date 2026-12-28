import { links, mentoring } from "@/data/content";
import { Pending } from "./Pending";

/** Lista de formatos como una carta: nombre y duración a la izquierda, precio a la derecha. */
export function OfferList() {
  return (
    <ul className="menu">
      {mentoring.offers.map((o) => (
        <li key={o.name} className="menu__item">
          <p className="menu__line">
            <span className="menu__name">
              {o.name} <span className="menu__len">{o.length}</span>
            </span>
            <span className="menu__dots" aria-hidden="true" />
            <span className="menu__price">{o.price}</span>
          </p>
          <p className="menu__text">{o.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function BookLine() {
  return (
    <p className="book">
      Para agendar,{" "}
      <a href={links.instagram} target="_blank" rel="noopener">
        escríbeme por Instagram
      </a>{" "}
      y cuéntame qué quieres lograr. <Pending what={mentoring.pending} />
    </p>
  );
}
