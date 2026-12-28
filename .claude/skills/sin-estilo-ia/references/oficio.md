# Oficio: los detalles que se sienten sin verse

El estilo IA se nota por lo que sobra. El oficio humano se nota por lo que está resuelto. Esta lista es el piso de calidad. Fuentes: Web Interface Guidelines de Vercel, Rauno Freiberg (*Invisible Details of Interaction Design*), estándares de animación de Emil Kowalski, Impeccable y Hallmark.

## Tipografía
- Texto de cuerpo de 16 px o más, en `rem`. Nunca bloquear el zoom.
- Escala con razón ≥ 1.25; de 4 a 6 tamaños en todo el sitio.
- Prosa con `max-width` de 60 a 75 caracteres; títulos con `text-wrap: balance`, párrafos con `text-wrap: pretty`.
- Comillas tipográficas (“ ” y « »), puntos suspensivos `…`, espacios de no separación en unidades (`10 MB`).
- Números que se comparan con `font-variant-numeric: tabular-nums`.
- Nada de viudas en títulos (una palabra sola en la última línea).

## Color y superficie
- Neutros teñidos hacia el color de marca; nunca #000 ni #fff puros.
- Contraste 4.5:1 en texto y 3:1 en elementos grandes. Los estados hover, activo y foco suben el contraste, no lo bajan.
- Si hay sombras, mínimo dos capas (luz ambiente y directa) y con el tono del fondo. Si no hace falta elevación, sin sombra.
- Radios anidados: el hijo nunca tiene más radio que el padre.
- `<meta name="theme-color">` igual al fondo; `color-scheme` correcto.

## Layout
- Ritmo de espacio en 3 niveles: apretado dentro de un grupo, medio entre grupos, amplio entre secciones.
- Una cosa dominante por pantalla.
- Grillas con `minmax(0, 1fr)`; `overflow-x: clip` en `html` y `body` (nunca `hidden` ni `100vw`).
- Alineación óptica: ajustar ±1 px cuando el ojo lo pide (íconos dentro de botones, comillas colgadas).
- Contenedor con tope: en pantallas de 1920 px crecen los márgenes, no la medida del texto.
- Probar con contenido corto, normal y muy largo.

## Interacción
- Foco visible e instantáneo en todo lo que se puede usar con teclado (`:focus-visible`).
- Áreas táctiles de 44 px en celular; si el objetivo visual es chico, se agranda el área, no el dibujo.
- Los links son `<a>`: Cmd+clic, clic medio y clic derecho tienen que funcionar.
- Nada parece interactivo sin serlo, y nada es interactivo sin parecerlo.
- Estados diseñados: vacío, cargando, error, éxito, deshabilitado, hover, activo, foco.
- Gestos con alternativa por clic y teclado.
- Lo que dependa de hover tiene versión para celular.
- Volver atrás conserva el scroll.

## Motion
- Primero preguntar con qué frecuencia se ve:
  - Cientos de veces al día (atajos, paleta de comandos): sin animación.
  - Decenas de veces (hover, navegación de listas): mínima o ninguna.
  - Ocasional (modales, menús, avisos): animación normal.
  - Rara o primera vez (bienvenida, celebración): puede haber deleite.
- Solo `transform` y `opacity` (y `clip-path`). Nunca `transition: all`.
- Entrar/salir con `ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`); mover con `ease-in-out`; nunca `ease-in` en interfaz; sin rebote.
- Duraciones: presión de botón 100–160 ms; tooltips 125–200 ms; menús 150–250 ms; modales 200–500 ms. Casi todo por debajo de 300 ms.
- Nada aparece desde `scale(0)`: desde 0.95 con opacidad 0. Los popovers crecen desde su botón.
- Interrumpible: transiciones CSS antes que keyframes para lo que se dispara rápido.
- Stagger de 30 a 80 ms y que nunca bloquee.
- `prefers-reduced-motion`: se quita el movimiento y se dejan los cambios de opacidad y color.
- Hover con movimiento solo bajo `@media (hover: hover) and (pointer: fine)`.

## Texto
- El botón dice qué pasa ("Escríbeme por Instagram", no "Enviar").
- La misma acción tiene el mismo nombre en todo el flujo.
- Los errores dicen qué pasó y cómo arreglarlo, sin disculparse.
- Cada pantalla tiene un siguiente paso; no hay callejones sin salida.
- Sentence case. Sin rayas, sin "·" encadenados, sin flecha en cada link.

## Rendimiento (también es oficio)
- Imágenes con tamaño reservado (sin saltos de layout), WebP o AVIF, lazy fuera de la primera pantalla.
- Fuentes subconjuntadas y precargadas si son visibles arriba.
- LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
