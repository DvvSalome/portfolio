import { links } from "@/data/content";

/** Cierre de cada página: la franja amarilla (el amarillo de la escarapela de la foto). */
export function ContactBand() {
  return (
    <section className="band" aria-labelledby="escribeme">
      <h2 id="escribeme">Para un proyecto, una charla, una mentoría o un puesto, escríbeme.</h2>
      <p>
        Por{" "}
        <a href={links.instagram} target="_blank" rel="noopener">
          Instagram, @dvvsalom3
        </a>
        , donde respondo más rápido, o por{" "}
        <a href={links.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
        .
      </p>
    </section>
  );
}
