import Image from "next/image";

/**
 * Una captura pequeña entre dos palabras que crece hasta llenar la pantalla al bajar.
 * Sin soporte de scroll-timeline, o con movimiento reducido, se ve ya grande y quieta.
 */
export function ZoomShot({ src, alt, left, right }: { src: string; alt: string; left: string; right: string }) {
  return (
    <section className="zoom" aria-label={`${left} ${right}`}>
      <div className="zoom__stick">
        <p className="zoom__word zoom__word--l" aria-hidden="true">
          {left}
        </p>
        <div className="zoom__frame">
          <Image src={src} alt={alt} fill sizes="100vw" />
        </div>
        <p className="zoom__word zoom__word--r" aria-hidden="true">
          {right}
        </p>
      </div>
    </section>
  );
}
