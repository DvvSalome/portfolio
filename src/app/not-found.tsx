import Link from "next/link";
import { Portrait } from "@/components/v2/Portrait";
import { PageChrome } from "@/components/PageChrome";

export default function NotFound() {
  return (
    <main id="contenido" className="subpage lost">
      <div className="lost__inner">
        <div className="lost__avatar">
          <Portrait />
        </div>
        <div className="lost__text">
          <p className="about__eyebrow">
            <span className="pulse" aria-hidden="true" />
            Error 404
          </p>
          <h1 className="about__title">Página no encontrada.</h1>
          <p className="subhead__lede">
            Esta página no existe o cambió de lugar. Vuelve al inicio o mira mis proyectos.
          </p>
          <div className="dcta__btns lost__btns">
            <Link className="dbtn dbtn--primary" href="/">
              Volver al inicio
            </Link>
            <Link className="dbtn" href="/proyectos">
              Ver proyectos
            </Link>
          </div>
        </div>
      </div>
      <PageChrome />
    </main>
  );
}
