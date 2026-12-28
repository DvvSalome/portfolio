# Catálogo de señales del estilo IA

Cada señal tiene: qué es, cómo se detecta (`lint:` = lo atrapa `scripts/slop-lint.mjs`; `ojo:` = hay que verlo en captura) y qué hacer en su lugar.
Severidad: **alta** delata sola; **media** delata junto a otras; **baja** solo suma.

Fuentes completas en `fuentes.md`.

---

## 1. Color y superficie

| ID | Señal | Sev. | Detección | En su lugar |
|---|---|---|---|---|
| C1 | Degradado morado/violeta/índigo (o morado→rosa, morado→azul). Tailwind `indigo-500`, `violet-500`, `#8b5cf6`, `#a855f7`, `#6366f1`. | alta | lint: `purple-gradient`, `purple-token` | Color de marca con una razón (logo, foto, rubro). |
| C2 | Texto con degradado (`background-clip: text`), sobre todo en títulos o cifras. | alta | lint: `gradient-text` | Color sólido. Énfasis con peso o tamaño. |
| C3 | Brillos y blobs difuminados detrás del hero (`filter: blur(64px)`, `radial-gradient` de color). Aurora. | alta | lint: `glow-blob` | Profundidad con tipografía, contraste y niveles de superficie. |
| C4 | Sombras de color o "glow" en tema oscuro (`box-shadow: 0 0 40px rgba(139,92,246,.5)`). | alta | lint: `colored-shadow` | Sin sombra, o una sombra neutra y corta solo donde hay elevación real. |
| C5 | Tema oscuro casi negro (#09090b, #0B0B0B, #111) con un solo acento neón o ácido. | media | lint: `near-black` | Decide claro/oscuro con la frase de la escena. Si es oscuro, que sea un color, no un "negro teñido". |
| C6 | Slop v2: fondo crema (~#F4F1EA) + serif grande + acento terracota (~#D97757). | media | lint: `cream-terracotta` | Lo mismo: color derivado del tema, no del "look premium". |
| C7 | Paletas neón sin jerarquía: varios colores saturados peleando. | media | ojo | Uno dominante, un acento, neutros. |
| C8 | Texto gris medio sobre oscuro que apenas pasa contraste. | media | ojo | Mínimo 4.5:1 en texto. |
| C9 | #000 o #fff puros. | baja | lint: `pure-bw` | Neutros teñidos hacia el color de marca (croma 0.005–0.01 en OKLCH). |
| C10 | "Internet blue" o colores primarios/pastel por defecto. | baja | ojo | Color con historia. |
| C11 | Gradientes en malla o radiales "atmosféricos" como fondo (la recomendación anti-slop de 2025 que se volvió slop). | media | lint: `glow-blob`, `mesh-bg` | Fondo liso o una textura que salga del tema. |
| C12 | Grano/ruido superpuesto a toda la página para "darle calidez". | baja | lint: `noise-overlay` | Textura solo donde el tema la justifica, nunca sobre texto. |
| C13 | Editorial monocromo: papel, tinta, una sola tinta de acento y nada más (esterilidad). | media | ojo | Una firma que salga del tema; color comprometido en al menos un momento. |

## 2. Tipografía

| ID | Señal | Sev. | Detección | En su lugar |
|---|---|---|---|---|
| T1 | Inter (o Roboto, Arial, Open Sans, system-ui) como única fuente. | media | lint: `default-font` | Una familia con carácter elegida para este tema. |
| T2 | Fuentes "de moda IA": Instrument Serif, Space Grotesk, Space Mono, Geist, Geist Mono, Bricolage Grotesque, JetBrains Mono en display. | media | lint: `slop-font` | Busca fuera de la lista de las 20 más usadas en Google Fonts; prueba las palabras reales. |
| T3 | Una palabra del título en itálica serif, en otro color o con degradado ("Construyo cosas *increíbles*"). | alta | lint: `accent-word` (heurística) + ojo | Títulos romanos. Si algo se enfatiza, con peso o con un subrayado dibujado. |
| T4 | Etiquetas en MAYÚSCULAS con `letter-spacing` amplio. | alta | lint: `tracked-caps` | Sentence case. Si una etiqueta no aporta, se quita. |
| T5 | Monospace para etiquetas pequeñas, fechas o metadatos para "verse técnico". | media | lint: `mono-label` | Mono solo para código real. |
| T6 | Title Case En Cada Palabra. | baja | ojo | Solo la primera letra (en español es la norma). |
| T7 | Jerarquía plana: títulos menos de 1.2× el cuerpo, o 9 tamaños distintos sin escala. | media | ojo | Escala con razón ≥ 1.25 y 4–6 tamaños. |
| T8 | Líneas de texto de más de 80 caracteres. | baja | ojo | `max-width: 65ch` en prosa. |
| T9 | Nombre o título gigante en grotesca expandida ocupando toda la pantalla como único recurso. | baja | ojo | Está bien si hay más personalidad; solo, es el "portafolio de plantilla" de 2026. |
| T10 | Año en números romanos (© MMXXVI) u otros adornos "elegantes" sin razón. | media | lint: `roman-year` | El año normal. |
| T11 | Comillas rectas (") y tres puntos (...) en el texto visible. | baja | ojo | “ ”, « », …. |

## 3. Estructura y layout

| ID | Señal | Sev. | Detección | En su lugar |
|---|---|---|---|---|
| L1 | Pastilla con punto verde pulsante encima del H1 ("Disponible para proyectos"). | alta | lint: `pill-dot` + ojo | Si el dato importa, una frase normal. Si no, fuera. |
| L2 | Eyebrow: etiqueta pequeña encima de cada título de sección. | alta | lint: `eyebrow` (clases) + ojo | El título solo. La sección se explica con su contenido. |
| L3 | Numeración 01 / 02 / 03 en cosas que no son una secuencia. | alta | lint: `fake-numbering` | Números solo si hay orden real (pasos, cronología). |
| L4 | Fila de estadísticas: número grande + etiqueta pequeña (hero metric). | alta | ojo | La cifra dentro de una frase, o fuera. Nunca inventada. |
| L5 | Grilla de tarjetas idénticas con ícono arriba + título + una frase (3 o 6). | alta | ojo + lint: `icon-tile` | Una lista, una tabla, o una sola cosa explicada bien. |
| L6 | Tarjetas dentro de tarjetas. Todo encajonado. | alta | ojo | Agrupa con espacio, proximidad y tipografía. |
| L7 | Hero centrado con dos botones y un brillo detrás, o hero en dos columnas con "badges" flotando sobre una imagen. | alta | ojo | Hero que abre con lo más característico del tema (foto real, demo, el producto). |
| L8 | Mismo radio grande en todo (`rounded-2xl`), misma sombra suave gris en todo. | media | ojo | Radio según jerarquía, o ninguno. |
| L9 | Fondo con cuadrícula o puntos. | media | lint: `grid-bg` | Fondo liso. La textura, si existe, sale del tema. |
| L10 | Barra de navegación flotante en pastilla con blur. | media | lint: `glassmorphism` + ojo | Navegación simple, en el flujo. |
| L11 | Marcos falsos: barra de navegador, celular, ventana de código dibujados. | media | ojo | Captura real dentro de un `<figure>`, o nada. |
| L12 | Todas las secciones en el mismo orden de plantilla: hero → logos → features → stats → testimonios → pricing → CTA → footer. | media | ojo | El orden lo decide el contenido. |
| L13 | Barra de progreso de scroll, cursor personalizado, menú ⌘K en un sitio de 5 páginas. | baja | ojo | Solo si resuelven algo. |
| L14 | Iconos de una línea genéricos en todo, o emojis como íconos. | media | lint: `emoji-heading` + ojo | Un set coherente, o sin íconos si el texto basta. |
| L15 | Broadsheet: reglas finas por todas partes, radio cero, columnas tipo periódico (modo 3 de Anthropic). | media | ojo | Úsalo solo si el tema es prensa o texto; si no, dale otra forma. |
| L16 | Bento grid (bloques de tamaños distintos con cosas variadas). | media | ojo | Solo si cada bloque es un contenido real de tamaño distinto. |
| L17 | Widgets de "persona tech": hora local, "Disponible para proyectos", "Ahora escuchando", "Currently". | media | lint: `local-time` + ojo | Si importa, una frase. |
| L18 | Marquee infinito de logos o tecnologías. | media | lint: `marquee` | Lista normal, o nada. |
| L19 | Paleta de comandos (⌘K), barra de progreso de scroll, cursor personalizado en sitios chicos. | media | lint: `cmdk`, `scroll-progress`, `custom-cursor` | Solo si el sitio es grande o el cursor es la firma. |
| L20 | Header pegajoso con blur y bordes redondeados flotando. | media | lint: `glassmorphism` | Header simple en el flujo. |
| L21 | Secciones etiquetadas como ruta o código ("/proyectos", "// about", "<Section />"). | media | ojo | Título normal. |
| L22 | Hero con más de ~12 palabras de frase, o más de 2 botones. | baja | ojo | Titular corto, una frase, una o dos acciones (Hallmark). |
| L23 | Dos secciones seguidas con la misma estructura (título + grilla, título + grilla). | media | ojo | Cambia la forma de cada sección. |

## 4. Efectos y motion

| ID | Señal | Sev. | Detección | En su lugar |
|---|---|---|---|---|
| M1 | Glassmorphism por defecto (`backdrop-filter: blur`). | alta | lint: `glassmorphism` | Superficies opacas. Blur solo en overlays del sistema. |
| M2 | Borde de color a un lado (`border-left: 3px solid` acento). | alta | lint: `side-stripe` | Borde completo fino, fondo teñido o nada. |
| M3 | Fade + slide-up en cada sección al hacer scroll. | media | lint: `reveal-everywhere` + ojo | Un solo momento orquestado, o ninguno. |
| M4 | Hover que agranda cada tarjeta (`scale(1.02)`), tilt 3D. | media | lint: `hover-scale` | Hover que comunica algo (subrayado, cambio de color). |
| M5 | Easing con rebote/elástico. | baja | lint: `bounce-easing` | Ease-out exponencial: `cubic-bezier(0.16, 1, 0.3, 1)`. |
| M6 | `transition: all` y animar width/height/margin. | baja | lint: `transition-all` | Solo `transform` y `opacity`. |
| M7 | Bordes animados con `conic-gradient` girando. | media | lint: `conic-spin` | Nada. |
| M8 | Entradas desde `scale(0)` o con `ease-in`. | baja | lint: `scale-zero`, `ease-in` | Desde 0.95 + opacidad; `ease-out`. |
| M9 | Animaciones sin versión `prefers-reduced-motion`. | media | lint: `no-reduced-motion` | Quitar movimiento y dejar opacidad. |
| M10 | Hover con resorte, rotación o tilt 3D que sigue el mouse en tarjetas. | media | lint: `hover-scale` + ojo | Hover que informa. |
| M11 | Contadores que suben de 0 al número al hacer scroll. | media | lint: `count-up` | El número quieto. (De paso: si el contador arranca de un valor raro, se ven números negativos.) |

## 5. Texto (copy)

| ID | Señal | Sev. | Detección | En su lugar |
|---|---|---|---|---|
| W1 | Cadenas con punto medio: "Medellín · 2026 · Next.js". | media | lint: `middle-dot` | Una frase, o una lista real. |
| W2 | Flecha → o ↗ pegada a cada link y botón. | media | lint: `arrow-suffix` | El texto del link basta. ↗ solo para enlaces externos, si acaso. |
| W3 | Raya (—) en el texto. | media | lint: `em-dash` | Coma, dos puntos o punto. |
| W4 | Frases que sirven para cualquier producto: "potencia", "transforma", "sin fricción", "de punta a punta", "experiencias que impactan", "seamless", "unleash", "elevate". | alta | lint: `generic-copy` | Nombra el cliente, el resultado, la ciudad, el año. |
| W5 | CTA genérico: "Hablemos", "Empezar", "Saber más", "Get started". | media | lint: `generic-cta` | El botón dice exactamente qué pasa: "Escríbeme por Instagram". |
| W6 | Títulos de sección de plantilla: "Lo que me define", "En qué te puedo ayudar", "Cómo trabajo". | media | ojo | Títulos con información. |
| W7 | Explicar lo obvio en la interfaz ("Haz clic para ver más"). | baja | ojo | Quitar. |
| W8 | Métricas, testimonios o logos inventados. | alta | ojo | Datos reales o un marcador visible "[pendiente]". |
| W9 | Copy que resume en vez de decir: "Apasionada por la tecnología", "Me encanta resolver problemas". | media | lint: `generic-copy` | Un hecho concreto en su lugar. |
| W10 | Tríadas por reflejo ("rápido, accesible y bonito"; "diseño, código y despliegue"). | baja | ojo | Una cosa dicha bien. |

## 6. Señales de "vibe coded" fuera del diseño (se revisan con `oficio.md`)

No son estéticas pero delatan igual: favicon del framework, título de pestaña de la plantilla, previsualización vacía al compartir el link, páginas internas sin estilo, footer con links muertos, errores en consola, scroll horizontal en celular, sin foco visible al usar teclado, `alert()` para errores.
