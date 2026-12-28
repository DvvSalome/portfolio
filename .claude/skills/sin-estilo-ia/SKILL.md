---
name: sin-estilo-ia
description: Diseña, rediseña o audita páginas y apps web para que no se vean hechas por IA. Úsala siempre que vayas a crear o cambiar la parte visual de una web (landing, portafolio, dashboard, componente), cuando alguien diga que algo "se ve hecho con IA", "genérico", "vibe coded" o "plantilla", o cuando pidan una auditoría de diseño. Incluye un catálogo de las señales del estilo IA (2024–2026), un proceso de diseño con plan previo y un linter (scripts/slop-lint.mjs) que falla el build si encuentra esas señales.
---

# Sin estilo IA

El estilo IA no es "feo". Es **lo más probable**: el modelo elige lo que más aparece en sus datos de entrenamiento (shadcn, Tailwind, plantillas, tutoriales), y miles de sitios terminan iguales sin que nadie haya decidido nada. Una señal sola no prueba nada; cinco juntas sí.

La meta no es cambiar un default por otro (cuando el morado se volvió señal, apareció el "slop v2": fondo crema + serif grande + acento terracota). La meta es que **cada decisión salga del tema, del cliente y del contenido real**, y que alguien que vea la página se pregunte cómo se hizo, no qué IA la hizo.

## Regla de oro

Antes de escribir CSS, responde por escrito estas cuatro cosas. Si una respuesta serviría igual para otro proyecto, está mal.

1. **Tema y público.** ¿De qué es la página, para quién y cuál es su único trabajo principal?
2. **Material real.** ¿Qué fotos, capturas, logos, colores de marca, nombres, cifras y frases reales hay? El material real es la señal humana más fuerte. Si falta, se pide; nunca se inventa (ni métricas, ni testimonios, ni logos).
3. **La escena.** Una frase sobre quién lo ve, dónde y con qué luz. Esa frase decide claro u oscuro; el tema oscuro nunca es el default.
4. **Lo memorable.** El único elemento en el que se gasta la audacia. Todo lo demás queda quieto y disciplinado.

## Proceso

### 1. Lee lo que ya existe
Fuentes, colores, componentes, motion y framework del proyecto. Si hay `DESIGN.md`, manda sobre esta skill. Conserva la marca existente (logo, colores, fotos).

### 2. Plan de diseño (antes de código)
Escribe un plan corto y guárdalo como `DESIGN.md` en la raíz del proyecto:
- **Color:** 4 a 6 colores con nombre y hex (u OKLCH) y el trabajo de cada uno. Elige una estrategia (ver `references/alternativas.md`): contenida, comprometida, paleta completa o inundada. No uses #000 ni #fff puros; tiñe los neutros hacia el color de marca.
- **Tipografía:** una o dos familias con su rol y una escala con razón mínima de 1.25 entre pasos. Si son dos, que se distingan claramente.
- **Layout:** concepto en una frase + wireframe ASCII del hero y de 2 secciones. Alineación decidida por bloque.
- **Principios:** 3 reglas propias de este proyecto.
- **Lo que NO vamos a hacer:** las señales de `references/senales.md` que este tipo de página tiende a repetir.

### 3. Revisa el plan contra el default
Pregúntate: "si me pidieran una página parecida para otro cliente, ¿llegaría a lo mismo?". Cada parte que responda que sí se cambia, y se anota qué cambió y por qué.

### 4. Construye
- Tokens con nombre (variables CSS) para todo color, fuente, radio y sombra. Nada de valores sueltos.
- Copy real escrito antes del layout. Frases concretas que solo sirven para este proyecto.
- Calidad mínima sin anunciarla: responsive desde 320 px, foco visible, `prefers-reduced-motion`, contraste AA (4.5:1 en texto), áreas táctiles de 44 px.

### 5. Audita
1. Corre el linter: `node <ruta-de-la-skill>/scripts/slop-lint.mjs <carpeta-src>`. Debe salir con 0 hallazgos de severidad `alta`. Cada `media` se justifica o se arregla.
2. Toma capturas en escritorio (1440) y celular (375) y revísalas con `references/senales.md` en la mano. El linter es un piso, no un diseño.
3. **Prueba del entrecerrar los ojos:** si al desenfocar solo ves "hero oscuro con brillo + botón + 3 tarjetas", la plantilla sigue ahí.
4. **Prueba de Chanel:** antes de entregar, quita un adorno.
5. Califica de 1 a 5: Especificidad, Jerarquía, Contención, Ejecución, Honestidad del contenido. Menos de 3 en cualquiera = otra vuelta.

## Las señales más fuertes (resumen)

El catálogo completo, con cómo detectarlas y qué hacer en su lugar, está en `references/senales.md`. Estas son las que más delatan:

- **Color:** degradado morado→azul/rosa, texto con degradado (`background-clip: text`), brillos y blobs difuminados detrás del hero, sombras de color en tema oscuro, casi-negro (#0B0B0B, #09090b) con un acento neón.
- **Tipografía:** Inter/Geist/Space Grotesk por defecto; Instrument Serif en itálica para "acentuar" una palabra del título; monospace para etiquetas pequeñas; etiquetas en MAYÚSCULAS con tracking; Title Case en cada palabra.
- **Estructura:** pastilla ("pill") con punto verde encima del H1; etiqueta pequeña (eyebrow) encima de cada título; numeración 01 / 02 / 03 sin que sea una secuencia; fila de estadísticas (número grande + etiqueta); grillas de tarjetas idénticas con ícono arriba; tarjetas dentro de tarjetas; hero centrado o de dos columnas con "badges" flotando.
- **Efectos:** glassmorphism (`backdrop-filter: blur`) por todas partes; borde de color a un lado (`border-left` ≥ 2px); fondo con cuadrícula; animación de entrada fade+slide en cada sección; hover que agranda cada tarjeta; easing con rebote.
- **Texto:** cadenas con punto medio ("A · B · C"); flecha → pegada a cada link y botón; raya (—) en todo; frases que sirven para cualquier producto ("Construyo experiencias que impactan", "potencia tu flujo"); CTA genérico ("Hablemos", "Empezar"); explicaciones de lo obvio.
- **Contenido:** métricas inventadas, testimonios de gente que no existe, logos de clientes que no son clientes, marcos falsos de navegador o de celular, emojis como íconos.

## Qué sí hacer (resumen)

Detalles en `references/alternativas.md`.

- **Material real primero:** fotos reales de la persona, el equipo o el producto; capturas legibles del producto. Es lo que más rápido saca a una página del "look IA" (caso Innova Social: la foto de los emprendedores reales hace más que cualquier efecto).
- **Color con una razón:** sale del logo, de una foto, del material del rubro. Cada color tiene un solo trabajo.
- **Tipografía como diseño:** una familia con carácter, usada con intención (ancho, peso, tamaño). Énfasis con peso o tamaño, nunca con itálica decorativa ni con degradado.
- **Estructura que es información:** números solo si hay orden real; bordes y divisores solo si separan cosas distintas; listas y tablas en lugar de tarjetas cuando el contenido es una lista.
- **Asimetría deliberada:** romper la simetría una vez, con intención. Espaciado variado: más apretado dentro de un bloque, más amplio entre bloques.
- **Un momento de motion,** no veinte. Motion que responde a lo que hace la persona.
- **Copy que solo sirve aquí:** nombra el cliente, la ciudad, el año, el resultado. Botones que dicen exactamente qué pasa.

## Cuando te piden una auditoría

No edites nada. Corre el linter, toma capturas y entrega una lista ordenada: primero lo que más delata (color y tipografía, porque están en todas las pantallas), luego estructura, luego copy. Para cada hallazgo: dónde está (archivo:línea o sección), por qué delata y qué hacer en su lugar.

## Cuando te piden un rediseño

Conserva rutas, contenido e intención. Cambia la capa visual siguiendo el proceso completo. Al final, muestra el antes y el después del linter.
