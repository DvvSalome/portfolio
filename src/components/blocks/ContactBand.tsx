import { links } from "@/data/content";

/** Cierre de cada página: la franja amarilla (el amarillo de la escarapela de la foto). */
export function ContactBand() {
  return (
    <section className="band" aria-labelledby="escribeme">
      <h2 id="escribeme">¿Tienes un proyecto o una charla en mente?</h2>
      <p>
        Escríbeme por{" "}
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
