import type { Metadata } from "next";
import { contact, links, site } from "@/data/content";

export const metadata: Metadata = {
  title: `Contacto, ${site.name}`,
  description: "Escríbele a Salome Arboleda por Instagram, LinkedIn o GitHub.",
};

const channels = [
  { href: links.instagram, label: "Instagram", handle: "@dvvsalom3", note: "Aquí respondo más rápido." },
  { href: links.linkedin, label: "LinkedIn", handle: "Salome Arboleda", note: "Para temas de trabajo." },
  { href: links.github, label: "GitHub", handle: "DvvSalome", note: "Mi código y mis proyectos." },
];

export default function Contacto() {
  return (
    <main id="contenido">
      <section className="page" aria-labelledby="contacto-title">
        <h1 id="contacto-title">{contact.title}</h1>
        <p className="page__lede">{contact.lede}</p>
        <ul className="channels">
          {channels.map((c) => (
            <li key={c.label}>
              <a href={c.href} target="_blank" rel="noopener">
                <span className="channels__label">{c.label}</span>
                <span className="channels__handle">{c.handle}</span>
              </a>
              <p>{c.note}</p>
            </li>
          ))}
        </ul>
        <p className="muted">Vivo en {site.city}, Colombia.</p>
      </section>
    </main>
  );
}
