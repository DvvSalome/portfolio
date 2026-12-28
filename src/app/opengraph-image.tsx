import { ogCard, ogSize } from "@/lib/og";

export const alt = "Salome Arboleda, desarrolladora de software en Medellín";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Desarrolladora de software en Medellín",
    title: "Salome Arboleda",
    subtitle: "Sitios y apps para negocios reales, hackatones y charlas sobre computación cuántica e IA.",
  });
}
