import Image from "next/image";
import cara from "@/assets/sobre-mi/salome-cara.webp";
import { links } from "@/data/content";

/** Cierre de cada página: en tinta, con la cara de la foto de la hackatón y un botón redondo. */
export function ContactBand() {
  return (
    <section className="band" aria-labelledby="escribeme">
      <div className="band__inner">
        <div className="band__head">
          <Image src={cara} alt="" className="band__face" width={120} height={120} />
          <h2 id="escribeme">
            <a href={links.instagram} target="_blank" rel="noopener">
              @dvvsalom3
            </a>
          </h2>
        </div>
        <p className="band__text">
          Ese es mi Instagram, donde respondo más rápido. Escríbeme para un proyecto, una charla, una mentoría o un puesto.
        </p>
        <div className="band__actions">
          <a className="blob blob--yellow" href={links.instagram} target="_blank" rel="noopener">
            Escríbeme por Instagram
          </a>
          <p className="band__links">
            <a href={links.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
