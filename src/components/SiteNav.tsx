"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links, menuLinks, site } from "@/data/content";

/**
 * Encabezado: el nombre a la izquierda y, flotando arriba al centro, dos pastillas:
 * Menú (abre las páginas) y Escríbeme (va directo a Instagram).
 */
export function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header className={path === "/" ? "top top--cover" : "top"}>
      <Link href="/" className="top__name">
        {site.name}
      </Link>
      <div className="pill" ref={box}>
        <button
          type="button"
          className="pill__menu"
          aria-expanded={open}
          aria-controls="menu-paginas"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
        <a className="pill__go" href={links.instagram} target="_blank" rel="noopener">
          Escríbeme
        </a>
        <nav id="menu-paginas" aria-label="Principal" className="pill__panel" hidden={!open}>
          <ul>
            {menuLinks.map((l) => {
              const current = l.href === "/" ? path === "/" : path === l.href || path.startsWith(`${l.href}/`);
              return (
                <li key={l.href}>
                  <Link href={l.href} aria-current={current ? "page" : undefined}>
                    <span className="pill__label">{l.label}</span>
                    <span className="pill__hint">{l.hint}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
