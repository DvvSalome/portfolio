import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/content";
import { projectState } from "./Lists";

/**
 * Proyectos como filas grandes: el nombre manda y la captura aparece al pasar el cursor.
 * En pantallas táctiles la captura va siempre visible, encima del nombre.
 */
export function WorkList({ list }: { list: Project[] }) {
  return (
    <ol className="wl">
      {list.map((p) => (
        <li key={p.id} className="wl__item">
          <Link href={`/proyectos/${p.id}`} className="wl__link">
            {p.image ? (
              <span className="wl__img" aria-hidden="true">
                <Image src={p.image} alt="" width={1280} height={800} sizes="(max-width: 860px) 92vw, 380px" />
              </span>
            ) : null}
            <span className="wl__name">{p.title}</span>
            <span className="wl__meta">
              <span>{p.description.split(":")[0]}</span>
              <span className="wl__state">{projectState(p)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
