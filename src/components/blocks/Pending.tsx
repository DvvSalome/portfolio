import { CONFIRMAR_VISIBLE } from "@/data/content";

/** Marca temporal para datos que falta revisar. Se apaga con CONFIRMAR_VISIBLE = false. */
export function Pending({ what }: { what?: string }) {
  if (!what || !CONFIRMAR_VISIBLE) return null;
  return <mark className="pending">por confirmar: {what}</mark>;
}
