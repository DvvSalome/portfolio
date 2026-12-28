import Image from "next/image";
import hackaton from "@/assets/sobre-mi/hackaton-barranquilla.webp";
import { hero, portrait } from "@/data/content";

/**
 * Foto principal. Si hay retrato (portrait.src), se usa ese; si no, la foto real
 * de la hackatón Build with AI. Nunca un marco vacío.
 */
export function Photo({ priority = false, sizes }: { priority?: boolean; sizes: string }) {
  if (portrait.src) {
    return (
      <figure className="photo">
        <Image src={portrait.src} alt={portrait.alt} width={960} height={1200} priority={priority} sizes={sizes} />
      </figure>
    );
  }
  return (
    <figure className="photo">
      <Image
        src={hackaton}
        alt="Salome con su portátil en la hackatón Build with AI de Barranquilla, rodeada de otros participantes."
        priority={priority}
        sizes={sizes}
        placeholder="blur"
      />
      <figcaption>{hero.photoCaption}</figcaption>
    </figure>
  );
}
