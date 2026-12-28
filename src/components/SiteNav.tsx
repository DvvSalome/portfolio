"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links, menuLinks } from "@/data/content";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./icons";

/** Barra flotante tipo cápsula: logo, secciones, "Contrátame" y menú en celular. */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.classList.remove("menu-open");
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="nav__bar">
        <Link className="nav__logo" href="/" aria-label="Salome Arboleda, volver al inicio">
          <span className="nav__mark" aria-hidden="true">
            SA
          </span>
          <span className="nav__name">Salome Arboleda</span>
        </Link>

        <nav className="nav__links" aria-label="Principal">
          {menuLinks
            .filter((l) => l.href !== "/contacto")
            .map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "is-active" : undefined} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
        </nav>

        <Link className="nav__cta" href="/contacto">
          Contrátame
        </Link>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mainMenu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav className="nav__sheet" id="mainMenu" aria-label="Menú principal">
        <ul>
          {menuLinks.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
              <Link href={l.href} onClick={() => setOpen(false)}>
                <span className="nav__sheetnum">0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav__sheetsocial">
          <a href={links.github} target="_blank" rel="noopener" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={links.instagram} target="_blank" rel="noopener" aria-label="Instagram">
            <InstagramIcon />
          </a>
        </div>
      </nav>
    </header>
  );
}
