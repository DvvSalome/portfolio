---
name: sin-estilo-ia
description: Diseña, rediseña o audita páginas y apps web para que no se vean hechas por IA, ni por exceso (degradados, brillos, tarjetas, badges) ni por defecto (minimalismo estéril sin personalidad). Úsala SIEMPRE que vayas a crear o cambiar la parte visual de una web, landing, portafolio, dashboard o componente, cuando alguien diga que algo "se ve hecho con IA", "genérico", "plantilla", "vibe coded", "muy plano" o "sin personalidad", o cuando pidan una auditoría de diseño. Trae un proceso con plan previo, catálogo de 68 señales, direcciones de diseño, piso de oficio y un linter (scripts/slop-lint.mjs) que falla el build si encuentra las señales.
---

# Sin estilo IA (v2)

Hay dos maneras de que una web se vea hecha por IA:

1. **Slop:** se llenan con el promedio los ejes que nadie decidió (Inter, morado, hero centrado, tres tarjetas con ícono, brillos, badges, "·" y flechas).
2. **Esterilidad:** se borran los defaults sin decidir nada nuevo. Queda papel, tinta y reglas finas: limpio, correcto y de nadie. También es un default de IA (el "broadsheet" de la lista de Anthropic).

La meta es el medio: **específico y hecho a mano.** Cada decisión sale del tema, hay **una firma** memorable, y el resto es **oficio**: detalles resueltos que se sienten sin verse.

Antes de empezar lee `references/por-que-la-ia-converge.md`. Explica cómo decide un modelo y dónde se cuela el default aunque ya conozcas las señales.

## Regla de oro

Ningún eje se deja libre. Lo que el brief no fija, se decide por escrito con una razón que **solo sirva para este proyecto**. "Es legible", "es moderno", "da confianza" no son razones; sirven para cualquier cosa.

## Proceso

### 0. Lee lo que existe
`DESIGN.md` del proyecto (manda sobre esta skill), marca (logo, colores, fuentes), framework, componentes, y `.sin-ia/registro.json` si existe. Conserva lo que el cliente ya tiene.

### 1. Pregunta una vez, o infiere y dilo
En un solo mensaje: para quién es, qué tiene que lograr la página, qué tono, qué material real hay. Si no responden, infiere, escribe lo que inferiste y sigue. **Los hechos nunca se infieren:** cifras, clientes, premios, testimonios y fechas vienen de la persona o no van.

### 2. Inventario de material
Haz tres listas: material real (fotos, capturas, logos, textos, datos), material que falta (se pide y se marca en la página con un espacio visible "pendiente") y material prohibido (stock que finge ser real, logos de no-clientes, métricas sin fuente). El material real es la señal humana más fuerte de todas.

### 3. Escena, trabajo y firma
- **Escena:** una frase sobre quién lo ve, dónde, en qué aparato y con qué luz. Decide claro u oscuro.
- **Trabajo:** qué hace el visitante en los primeros 10 segundos.
- **Firma:** la única cosa memorable, sacada del tema (ver la última sección de `references/direcciones.md`). Si serviría para otro cliente, no es firma.

### 4. Dirección
Lee `references/direcciones.md`. Propón 3 direcciones (forma de página + material y tono) que encajen con el tema y que no repitan las últimas 3 del registro. Elige una con una frase de razón. Haz la **prueba del espejo**: si un proyecto vecino del mismo rubro recibiría la misma combinación, cambia una decisión y anota cuál.

### 5. Plan en DESIGN.md
Antes del código, escribe en `DESIGN.md`:
- **Color:** estrategia (contenida, comprometida, paleta completa o inundada) y 4 a 6 colores con nombre, hex y trabajo de cada uno. Siempre contenida también es un default: si el sitio es de una persona o una marca con personalidad, al menos un momento comprometido.
- **Tipografía:** una o dos familias, su rol y la escala (razón ≥ 1.25).
- **Layout:** forma de página, wireframe ASCII del hero y de 2 secciones, alineación por bloque. Dos secciones seguidas no comparten estructura.
- **Firma y oficio:** la firma y al menos 3 detalles de oficio concretos de `references/oficio.md`.
- **Lo que no vamos a hacer:** las señales de `references/senales.md` a las que este tipo de página tiende.

### 6. Construye
- Tokens con nombre para todo color, fuente, radio, sombra, duración y easing.
- Copy real escrito antes del layout. Titular de hasta 7 palabras, frase de apoyo de hasta 12, una o dos acciones. Unas 80 palabras por pantalla.
- La firma se construye primero y se revisa en captura antes de seguir.
- Piso de oficio: `references/oficio.md` completo.

### 7. Audita
1. Linter: `node <skill>/scripts/slop-lint.mjs <src>`. Cero hallazgos `alta`; cada `media` se arregla o se ignora a propósito con `slop-lint-ignore <regla> <razón>`.
2. Capturas a 1440 y 375 px. Revísalas con `references/senales.md` abierto: el linter no ve el layout.
3. **Prueba del entrecerrar los ojos:** si al desenfocar ves "hero + botón + 3 tarjetas", la plantilla sigue ahí. Si ves "papel con líneas", te pasaste a la esterilidad.
4. **Prueba de la pestaña cerrada:** describe el sitio en una frase sin leer el texto. Si la frase serviría para otro sitio, falta firma.
5. **Prueba de Chanel:** quita un adorno antes de entregar.
6. Califica de 1 a 5: Especificidad, Firma, Jerarquía, Contención, Oficio, Honestidad. Menos de 3 en cualquiera = otra vuelta.
7. Agrega la dirección usada a `.sin-ia/registro.json` (`{fecha, proyecto, forma, material, fuentes, colores, firma}`).

## Las señales más fuertes

Catálogo completo de 68 señales en `references/senales.md`, con cómo detectarlas y qué hacer en su lugar.

- **Color:** degradado morado/índigo/rosa, texto con degradado, brillos y blobs, sombras de color, casi-negro con neón, crema + terracota, malla de gradientes, grano sobre todo.
- **Tipografía:** Inter/Geist/Space Grotesk; Instrument Serif en itálica para una palabra del título; mono para etiquetas; MAYÚSCULAS con tracking; año en números romanos.
- **Estructura:** pastilla con punto verde; eyebrow encima de cada título; 01/02/03 sin secuencia; fila de estadísticas; tarjetas idénticas con ícono; tarjetas dentro de tarjetas; bento; broadsheet; marquee de logos; widgets de hora local y "disponible"; ⌘K, barra de progreso y cursor propio en sitios chicos.
- **Motion:** fade+slide en cada sección; hover que agranda; contadores desde 0; rebote; `transition: all`; sin `prefers-reduced-motion`.
- **Texto:** "·" encadenados, flecha en cada link, rayas, "Hablemos", "apasionada por la tecnología", tríadas por reflejo, cifras o testimonios inventados.

## Personalidad sin slop

La esterilidad se arregla **agregando decisiones**, no adornos:
- **Una firma del tema** (demo real, foto con historia, idea del oficio hecha interacción, color radical sostenido).
- **Un momento de color comprometido:** una sección o pieza donde el color de marca ocupa 30 a 60 % de la superficie.
- **Voz:** frases con datos de la persona (nombres, lugares, años, anécdotas reales) en vez de adjetivos.
- **Ritmo:** secciones con formas distintas; una ruptura deliberada de la retícula.
- **Motion que responde:** a lo que hace la persona (tocar, arrastrar, abrir), nunca solo al scroll.

## Cuando te piden una auditoría
No edites. Linter + capturas + lista ordenada: primero lo que más delata (color y tipografía, están en todas las pantallas), después estructura, motion y copy. Diagnostica también la esterilidad: ¿hay firma? ¿hay un momento de color? ¿hay voz? Para cada hallazgo: dónde, por qué delata, qué hacer en su lugar.

## Cuando te piden un rediseño
Conserva rutas, contenido e intención. Sigue el proceso completo. Al final muestra el linter de antes y después, la firma elegida y la frase de la prueba de la pestaña cerrada.
