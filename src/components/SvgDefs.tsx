/** Patrones, clip paths y formas compartidas por todos los SVG de la página. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="var(--fill)" />
          <circle cx="5.5" cy="5.5" r="1.5" fill="var(--fill)" />
        </pattern>
        <pattern id="dotsDk" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="var(--subtext)" />
          <circle cx="5.5" cy="5.5" r="1.6" fill="var(--subtext)" />
        </pattern>
      </defs>
    </svg>
  );
}
