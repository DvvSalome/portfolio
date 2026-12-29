"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuLinks, site } from "@/data/content";

/** Encabezado: nombre a la izquierda y las páginas a la derecha, en texto. */
export function SiteNav() {
  const path = usePathname();
  const items = menuLinks.filter((l) => l.href !== "/");
  return (
    <header className={path === "/" ? "top top--cover" : "top"}>
      <Link href="/" className="top__name">
        {site.name}
      </Link>
      <nav aria-label="Principal" className="top__nav">
        {items.map((l) => {
          const current = path === l.href || path.startsWith(`${l.href}/`);
          return (
            <Link key={l.href} href={l.href} aria-current={current ? "page" : undefined}>
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
