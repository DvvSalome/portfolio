# Diseño del portafolio

Este archivo manda sobre cualquier cambio visual. Si un agente de IA edita el sitio, que lo lea primero,
que siga la skill `.claude/skills/sin-estilo-ia` y que corra `npm run lint:ia` (debe dar 0) antes de terminar.

## Tema y escena
- Quién lo ve: un reclutador, un cliente o alguien que la vio en una charla. Abre el link desde Instagram o
  LinkedIn, casi siempre en el celular y de día, y quiere saber en diez segundos quién es Salome, qué ha hecho
  y cómo escribirle.
- Por eso: tema claro, texto grande y legible, nada que haya que descubrir con hover.

## Material real
- Foto de Salome en la hackatón Build with AI (Barranquilla). Cuando haya retrato propio, va en `portrait.src`.
- Capturas reales de 14 proyectos en `public/proyectos/`.
- Nada de métricas, logos o testimonios inventados. Lo pendiente se marca con `Pending` hasta confirmarlo.

## Color
| Nombre | Hex | Trabajo |
|---|---|---|
| papel | #fafaf8 | fondo |
| tinta | #1f1d29 | texto y reglas gruesas |
| tinta-2 | #575466 | texto secundario (7:1 sobre papel) |
| línea | #dddbe3 | divisores finos |
| marcador | #f4c430 | subrayado de links y la franja de contacto |
| marcador-suave | #fbe7a1 | fondo de hover y de "por confirmar" |

El amarillo sale de la escarapela de la foto de la hackatón. Estrategia: contenida en casi todo (subrayados y
hover) con un momento comprometido: la sección de Grover inunda la pantalla de amarillo. El cierre de cada página
es una franja de tinta, para que los dos bloques de color no se repitan.

## Firma
Grover en ocho barras: la idea de su charla de computación cuántica convertida en una pieza que se toca. Cada barra
es la amplitud de un estado de 3 qubits; se elige cuál buscar, se aplica el oráculo (voltea el signo) y la difusión
(lo amplifica). Si se itera de más, la probabilidad baja, como en el algoritmo real. Solo un proyecto de alguien que
da charlas de cuántica tendría esto.

## Tipografía
- Una sola familia: Archivo (variable, con eje de ancho).
- Nombre: ancho 125 %, peso 800, enorme. Es lo memorable de la página.
- Títulos: ancho 112 a 118 %, peso 700 a 800. Texto: ancho 100 %, 17 px, interlineado 1.6.
- Escala: 17, 22, 30, 52 px (razón ~1.33). Sin mayúsculas sostenidas, sin itálicas decorativas, sin monospace.

## Layout
```
Salome Arboleda              Sobre mí  Proyectos  Trayectoria  Contacto

SALOME                      (nombre a todo el ancho, expandido)
ARBOLEDA
texto (5 col)          |  foto real 4:5 (6 col), sube un poco hacia el nombre
                       |  pie de foto
Proyectos
[captura grande Certitradición, 7 col]   [FourG inmersivo]
                                         [PokeMonad]
tabla con el resto de destacados
[bloque amarillo a todo el ancho: texto 5 col | Grover interactivo 7 col]
Trabajo: filas con periodo (cronología real)
Charlas: dos columnas de texto (forma distinta a Trabajo)
Hackatones: dos frases
[franja de tinta: Para un proyecto, una charla o un puesto, escríbeme.]
```
Alineado a la izquierda. Asimetría en el hero (texto estrecho, foto grande). Tablas y filas en lugar de tarjetas.

## Principios
1. Si algo es una lista, se ve como lista. Tarjetas solo para cosas que se accionan por separado.
2. Cada frase nombra algo real: un cliente, una ciudad, un año, un premio.
3. Sin motion de entrada. El movimiento responde a lo que hace la persona: las barras de Grover, el hover de los
   links y un leve zoom en las capturas (solo con mouse).

## Lo que no vamos a hacer
Degradados, texto con degradado, brillos, glassmorphism, tema oscuro por defecto, etiquetas encima de los
títulos, pastillas con punto pulsante, numeración 01/02/03, filas de estadísticas, grillas de tarjetas con
ícono, palabras en itálica dentro de títulos, cadenas con punto medio, flechas en cada link, rayas (—),
menú ⌘K, barra de progreso de scroll, cursor personalizado.
