import { CONFIRMAR_VISIBLE } from "@/data/content";

/** Etiqueta "confirmar" para datos que falta revisar. Se apaga con CONFIRMAR_VISIBLE = false. */
export function Pending({ what }: { what?: string }) {
  if (!what || !CONFIRMAR_VISIBLE) return null;
  return (
    <span className="pending" title={`Confirmar: ${what}`}>
      confirmar: {what}
    </span>
  );
}
