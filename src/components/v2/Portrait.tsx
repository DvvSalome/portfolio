import Image from "next/image";
import { portrait } from "@/data/content";

/**
 * Foto de Salome en un marco vertical 4:5.
 * Si todavía no hay foto (portrait.src = null), muestra un marco de espera con sus iniciales.
 */
export function Portrait({ priority = false, sizes = "(max-width: 900px) 80vw, 440px" }: { priority?: boolean; sizes?: string }) {
  return (
    <div className="portrait">
      <div className="portrait__shadow" aria-hidden="true" />
      <div className="portrait__frame">
        {portrait.src ? (
          <Image src={portrait.src} alt={portrait.alt} fill priority={priority} sizes={sizes} className="portrait__img" />
        ) : (
          <div className="portrait__empty" role="img" aria-label="Espacio para la foto de Salome">
            <span className="portrait__initials" aria-hidden="true">
              SA
            </span>
            <span className="portrait__hint">Tu foto va aquí · vertical 4:5</span>
          </div>
        )}
      </div>
    </div>
  );
}
