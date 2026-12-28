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

El amarillo sale de la escarapela de la foto de la hackatón. Es el único color: subrayados en todo el sitio
y una franja comprometida al final de cada página.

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
[captura grande Certitradición, 7 col]  [nombre, qué es, dónde está]
tabla: proyecto | qué es | estado
Trabajo / Charlas: filas con fecha a la izquierda (son cronologías reales)
Hackatones: dos frases
[franja amarilla: ¿Tienes un proyecto o una charla en mente?]
```
Alineado a la izquierda. Asimetría en el hero (texto estrecho, foto grande). Tablas y filas en lugar de tarjetas.

## Principios
1. Si algo es una lista, se ve como lista. Tarjetas solo para cosas que se accionan por separado.
2. Cada frase nombra algo real: un cliente, una ciudad, un año, un premio.
3. Sin motion de entrada. El único movimiento es el hover de los links (fondo amarillo suave).

## Lo que no vamos a hacer
Degradados, texto con degradado, brillos, glassmorphism, tema oscuro por defecto, etiquetas encima de los
títulos, pastillas con punto pulsante, numeración 01/02/03, filas de estadísticas, grillas de tarjetas con
ícono, palabras en itálica dentro de títulos, cadenas con punto medio, flechas en cada link, rayas (—),
menú ⌘K, barra de progreso de scroll, cursor personalizado.
