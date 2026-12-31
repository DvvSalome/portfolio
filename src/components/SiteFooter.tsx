import { links, site } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="foot">
      <p className="foot__mark" aria-hidden="true">
        salome<span>.</span>
      </p>
      <div className="foot__row">
        <p>
          {site.name}, {site.city}. Actualizado en diciembre de {site.year}.
        </p>
        <p className="foot__links">
          <a href={links.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
