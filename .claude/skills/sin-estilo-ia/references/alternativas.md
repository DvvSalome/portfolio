# Qué hacer en su lugar

## Color

Elige primero la **estrategia**, después los colores:

| Estrategia | Regla | Cuándo |
|---|---|---|
| Contenida | Neutros teñidos + un acento en ≤ 10 % de la superficie | Producto, herramientas. No la uses siempre: siempre contenida también es un default. |
| Comprometida | Un color saturado en 30–60 % de la superficie | Marca personal, sitios con identidad. |
| Paleta completa | 3–4 colores con rol | Campañas, datos. |
| Inundada | La superficie es el color | Heroes de marca. |

De dónde sacar el color, en este orden:
1. La marca real (logo, colores corporativos). Innova Social usa el azul y el verde de su logo.
2. Una foto real del proyecto: toma los colores que más área ocupan.
3. El material del rubro: cartas náuticas, planos eléctricos, papel de notaría, señalización vial.
4. Una decisión escrita con razón. "Morado porque se ve tech" no es razón.

Escribe los colores en OKLCH, tiñe los neutros hacia el acento y verifica contraste (4.5:1 texto, 3:1 elementos grandes).

## Tipografía

- Una familia bien usada vale más que dos pareadas por moda. Las familias variables con eje de ancho (`wdth`) dan display y texto con una sola fuente: ancho expandido y peso alto para el nombre, ancho normal para leer.
- Fuera de la lista de señales, opciones con carácter (prueba siempre con el texto real): Archivo (con `wdth`), Schibsted Grotesk, Hanken Grotesk, Libre Franklin, Newsreader, Source Serif 4, Literata, Fraunces (con moderación), IBM Plex Sans (si el tema es IBM o ingeniería). Para una marca seria, una fuente de pago o local (Söhne, Untitled Sans, Neue Montreal) es la salida más clara del default.
- Escala: razón ≥ 1.25. Títulos con `text-wrap: balance`, prosa con `text-wrap: pretty` y `max-width: 65ch`.
- Énfasis: peso o tamaño. Itálica solo para lo que en un texto impreso iría en itálica (títulos de obras, palabras extranjeras).

## Layout

- **El hero abre con lo más característico del tema.** Para una persona: su cara y su nombre. Para un producto: el producto funcionando. Para un programa social: la gente real.
- **Rompe la simetría una vez,** con intención: columna de texto estrecha a la izquierda y una imagen grande que se sale de la retícula; una sección que cambia el ritmo.
- **Listas y tablas antes que tarjetas.** Si el contenido es "año, nombre, qué es, estado", es una tabla. Las tarjetas son para cosas que se accionan por separado.
- **Una cosa explicada bien** vale más que seis tarjetas de una frase. Un proyecto destacado con captura grande y tres frases concretas, y el resto en un índice.
- **Espaciado con ritmo:** apretado dentro de un bloque, amplio entre bloques. No el mismo `py-24` en todo.
- **Radio según jerarquía:** las fotos pueden tener radio pequeño; los botones otro; la página no tiene que ser una colección de rectángulos redondeados.

## Motion

- Un momento: la carga inicial del hero, o una transición entre páginas. No en cada sección.
- Motion que responde: abrir, expandir, confirmar.
- `cubic-bezier(0.16, 1, 0.3, 1)`, 200–400 ms, solo `transform` y `opacity`, y siempre `@media (prefers-reduced-motion: reduce)`.

## Copy

- Escribe el copy antes del layout.
- Nombra cosas: el cliente, la ciudad, el año, el resultado medible y verificable.
- Un botón dice qué pasa: "Escríbeme por Instagram", "Ver el sitio de Certitradición".
- Quita etiquetas que repiten el título, explicaciones de lo obvio y frases que funcionarían con otro nombre.
- Sin rayas (—), sin cadenas con punto medio, sin flecha en cada link.

## Señales humanas que suman

- Fotos reales de la persona en su contexto (un evento, su escritorio).
- Detalles con fecha y lugar: "Grover en un computador de IBM, AI After Hours, Medellín, octubre de 2026".
- Imperfección deliberada y coherente: una decisión rara pero sostenida en toda la página vale más que diez efectos.
- Firma: quién lo hizo, cuándo se actualizó, cómo contactar.

## Cuando quedó demasiado plano (esterilidad)

Quitar señales no es diseñar. Si después de limpiar la página se ve correcta pero de nadie:
1. **Busca la firma en el tema** (ver `direcciones.md`). En el portafolio de Salome fue Grover: la idea de su charla de cuántica convertida en ocho barras que se tocan.
2. **Dale un momento comprometido al color:** una sección donde el color de marca ocupe la pantalla.
3. **Cambia la forma de las secciones:** si dos seguidas son "título + lista", convierte una en otra cosa (dos columnas, una pieza grande con dos chicas, una franja de color).
4. **Cierra distinto a como abriste:** si el hero es claro, el cierre puede ser oscuro.
5. **Pon más material real a la vista:** capturas grandes, fotos con pie, enlaces a lo que existe.
6. **Motion que responde:** una sola interacción bien hecha vale más que diez animaciones de scroll.
