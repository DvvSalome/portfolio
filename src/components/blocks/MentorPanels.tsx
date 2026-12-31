"use client";

import { useState } from "react";
import { mentoring } from "@/data/content";

/**
 * Formatos de mentoría como paneles que se despliegan: cerrados muestran el nombre de lado,
 * abierto muestra duración, qué incluye y precio. En celular se apilan como acordeón.
 */
export function MentorPanels() {
  const [open, setOpen] = useState(1);
  return (
    <ul className="panels">
      {mentoring.offers.map((o, i) => (
        <li key={o.name} className={i === open ? "panel is-open" : "panel"} onPointerEnter={() => setOpen(i)}>
          <button type="button" className="panel__head" aria-expanded={i === open} onClick={() => setOpen(i)}>
            <span className="panel__name">{o.name}</span>
          </button>
          <div className="panel__body" hidden={i !== open}>
            <p className="panel__price">{o.price}</p>
            <p className="panel__len">{o.length}</p>
            <p className="panel__text">{o.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
