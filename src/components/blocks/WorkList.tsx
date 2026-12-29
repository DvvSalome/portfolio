"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/content";
import { projectState } from "./Lists";

/**
 * Proyectos como filas grandes. Con mouse, una sola captura flota junto al cursor y cambia
 * según la fila: así se ve el proyecto sin abrirlo. En pantallas táctiles la captura va
 * dentro de cada fila, siempre visible.
 */
export function WorkList({ list }: { list: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLOListElement>(null);
  const float = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const fl = float.current;
    if (!el || !fl) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const loop = () => {
      // la captura llega al cursor con un poco de retraso, sin rebote
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      fl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };
    const enter = (e: PointerEvent) => {
      move(e);
      x = tx;
      y = ty;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    raf = requestAnimationFrame(loop);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol className="wl" ref={box} onPointerLeave={() => setActive(null)} data-active={active !== null}>
      {list.map((p, i) => (
        <li key={p.id} className="wl__item" onPointerEnter={() => setActive(i)}>
          <Link
            href={`/proyectos/${p.id}`}
            className="wl__link"
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          >
            {p.image ? (
              <span className="wl__img" aria-hidden="true">
                <Image src={p.image} alt="" width={1280} height={800} sizes="92vw" />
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
      <div className="wl__float" ref={float} aria-hidden="true">
        {list.map((p, i) =>
          p.image ? (
            <Image
              key={p.id}
              src={p.image}
              alt=""
              width={1280}
              height={800}
              sizes="380px"
              className={i === active ? "is-on" : undefined}
            />
          ) : null,
        )}
      </div>
    </ol>
  );
}
