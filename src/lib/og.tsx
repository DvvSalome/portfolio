import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const fontPath = (w: number) =>
  join(process.cwd(), "node_modules/@fontsource/bitter/files", `bitter-latin-${w}-normal.woff`);

/** Tarjeta para redes (Open Graph) con la paleta del inicio. */
export async function ogCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  const [regular, bold] = await Promise.all([readFile(fontPath(400)), readFile(fontPath(700))]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 90px",
          background: "radial-gradient(900px 500px at 75% -10%, rgba(139,92,246,0.55), transparent 70%), #09080d",
          fontFamily: "Bitter",
          position: "relative",
        }}
      >
        <svg width="520" height="150" viewBox="0 0 520 150" style={{ position: "absolute", right: 0, bottom: 0 }}>
          <defs>
            <pattern id="st" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="11" fill="rgba(180,124,255,0.18)" />
            </pattern>
          </defs>
          <rect width="520" height="150" fill="url(#st)" />
        </svg>
        <div
          style={{
            position: "absolute",
            right: 90,
            top: 70,
            width: 110,
            height: 110,
            borderRadius: 26,
            background: "linear-gradient(120deg, #c084fc, #f472b6, #fb923c)",
            boxShadow: "0 20px 60px rgba(244,114,182,0.5)",
            color: "#0b0a10",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          SA
        </div>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#b47cff", fontWeight: 700, textTransform: "uppercase" }}>
          {eyebrow}
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 92, lineHeight: 1.05, fontWeight: 700, color: "#f5f3f8", maxWidth: 900 }}>
          {title}
          <span style={{ color: "#ff7ac6" }}>.</span>
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#b9b3c6", maxWidth: 900 }}>{subtitle}</div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bitter", data: regular, weight: 400, style: "normal" },
        { name: "Bitter", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
