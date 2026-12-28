import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), "src/assets/fonts", file));

/** Tarjeta para redes (Open Graph): papel, tinta y la franja amarilla del sitio. */
export async function ogCard({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  const [regular, wide] = await Promise.all([font("archivo-400.ttf"), font("archivo-expanded-800.ttf")]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafaf8",
          color: "#1f1d29",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 80px 0" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#575466" }}>{kicker}</div>
          <div style={{ display: "flex", marginTop: 20, fontFamily: "Archivo Wide", fontSize: title.length > 18 ? 84 : 112, lineHeight: 0.95, letterSpacing: -3 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 34, maxWidth: 960, color: "#3b3947" }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", height: 28, background: "#f4c430" }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo", data: regular, weight: 400, style: "normal" },
        { name: "Archivo Wide", data: wide, weight: 800, style: "normal" },
      ],
    },
  );
}
