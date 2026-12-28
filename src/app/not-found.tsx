import Link from "next/link";

export default function NotFound() {
  return (
    <main id="contenido">
      <section className="page" aria-labelledby="lost">
        <h1 id="lost">Esta página no existe</h1>
        <p className="page__lede">
          Puede que haya cambiado de lugar. Vuelve al <Link href="/">inicio</Link> o mira mis{" "}
          <Link href="/proyectos">proyectos</Link>.
        </p>
      </section>
    </main>
  );
}
