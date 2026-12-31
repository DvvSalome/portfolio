"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/data/content";
import { projectState } from "./Lists";

/** Carrusel horizontal de los mejores proyectos: cada tarjeta es la captura real del sitio. */
export function ProjectCarousel({ list }: { list: Project[] }) {
  const track = useRef<HTMLOListElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <div className="carousel">
      <ol className="carousel__track" ref={track}>
        {list.map((p) => (
          <li key={p.id} className="carousel__card">
            <Link href={`/proyectos/${p.id}`} className="carousel__link">
              <span className="carousel__shot">
                <Image src={p.image!} alt="" width={1280} height={800} sizes="(max-width: 860px) 82vw, 560px" />
              </span>
              <span className="carousel__name">{p.title}</span>
              <span className="carousel__meta">
                {p.description.split(":")[0]!.replace(/\.$/, "")}. <strong>{projectState(p)}</strong>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="carousel__nav">
        <button type="button" onClick={() => move(-1)} aria-label="Proyecto anterior">
          ←
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Proyecto siguiente">
          →
        </button>
      </div>
    </div>
  );
}
