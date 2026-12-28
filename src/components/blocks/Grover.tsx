"use client";

import { useState } from "react";

const N = 8;
const START = 1 / Math.sqrt(N);
const BEST = 2; // iteraciones justas para 8 estados: round(π/4 · √8) = 2
const label = (i: number) => i.toString(2).padStart(3, "0");
const pct = (a: number) => `${(a * a * 100).toLocaleString("es-CO", { maximumFractionDigits: 1 })} %`;

type Step = "oraculo" | "difusion";

/**
 * Firma del sitio: el algoritmo de Grover con 3 qubits, el tema de la charla de Salome.
 * Cada barra es la amplitud de un estado. El oráculo voltea el signo del estado buscado
 * y la difusión refleja todo alrededor del promedio, así que el buscado crece.
 */
export function Grover() {
  const [marked, setMarked] = useState(5);
  const [amps, setAmps] = useState<number[]>(() => Array(N).fill(START));
  const [next, setNext] = useState<Step>("oraculo");
  const [rounds, setRounds] = useState(0);

  const reset = (m = marked) => {
    setMarked(m);
    setAmps(Array(N).fill(START));
    setNext("oraculo");
    setRounds(0);
  };

  const apply = () => {
    if (next === "oraculo") {
      setAmps((a) => a.map((v, i) => (i === marked ? -v : v)));
      setNext("difusion");
    } else {
      setAmps((a) => {
        const mean = a.reduce((s, v) => s + v, 0) / N;
        return a.map((v) => 2 * mean - v);
      });
      setNext("oraculo");
      setRounds((r) => r + 1);
    }
  };

  const p = amps[marked]!;
  let note = `Toca una barra para elegir qué buscar. Ahora busca |${label(marked)}⟩.`;
  if (next === "difusion") note = `El oráculo marcó |${label(marked)}⟩ volteando su signo. Su probabilidad todavía no cambia.`;
  else if (rounds > 0 && rounds < BEST) note = `Después de ${rounds} iteración, |${label(marked)}⟩ ya tiene ${pct(p)} de salir al medir.`;
  else if (rounds === BEST) note = `Con ${BEST} iteraciones llega a ${pct(p)}. Es el número justo para 8 estados.`;
  else if (rounds > BEST) note = `Te pasaste: con ${rounds} iteraciones baja a ${pct(p)}. Grover tiene un número justo de pasos.`;

  return (
    <div className="grover">
      <div className="grover__plot" role="group" aria-label="Amplitudes de los 8 estados de 3 qubits">
        <span className="grover__axis" aria-hidden="true" />
        {amps.map((a, i) => (
          <button
            key={i}
            type="button"
            className={`grover__col${i === marked ? " is-marked" : ""}`}
            aria-pressed={i === marked}
            aria-label={`Buscar |${label(i)}⟩, probabilidad ${pct(a)}`}
            onClick={() => reset(i)}
          >
            <span className="grover__bar" style={{ transform: `scaleY(${a.toFixed(4)})` }} />
            <span className="grover__ket">|{label(i)}⟩</span>
          </button>
        ))}
      </div>

      <div className="grover__controls">
        <button type="button" className="grover__go" onClick={apply}>
          {next === "oraculo" ? "Aplicar el oráculo" : "Aplicar la difusión"}
        </button>
        <button type="button" className="grover__reset" onClick={() => reset()} disabled={rounds === 0 && next === "oraculo"}>
          Empezar de nuevo
        </button>
      </div>
      <p className="grover__note" aria-live="polite">
        {note}
      </p>
    </div>
  );
}
