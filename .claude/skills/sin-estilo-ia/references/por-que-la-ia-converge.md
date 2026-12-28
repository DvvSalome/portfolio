# Por qué una IA diseña siempre lo mismo (análisis desde adentro)

Escrito por Claude, analizando cómo decide cuando le piden una web. Sirve para saber dónde se cuela el estilo IA aunque uno ya conozca la lista de señales.

## 1. Lo probable gana cuando nadie decide
Un modelo predice lo más probable dado el contexto. En diseño web, lo más probable es lo que más se repite en sus datos: plantillas, tutoriales, shadcn, Tailwind UI, landings de SaaS. Anthropic lo llama **convergencia distribucional**. Si el brief no fija un eje (fuente, color, layout), el modelo lo llena con el promedio. El promedio no es feo: es de nadie.

Consecuencia práctica: **cada eje que el brief deja libre es un eje donde va a aparecer el default.** La skill obliga a fijarlos todos por escrito antes de escribir código.

## 2. El modelo justifica el default como "seguro"
Cuando una IA elige Inter, dice "es legible y neutral". Cuando centra el hero, dice "enfoca la atención". Las razones suenan bien y no tienen nada que ver con el tema. El estudio *Design Theater* (2026) midió esto: las herramientas dan razones de diseño seguras y bien escritas, y una de cada cuatro no se cumple en el resultado. Regla: **una razón que serviría para otro proyecto no es una razón.**

## 3. Completar el patrón, no resolver el problema
Una landing en los datos casi siempre trae: hero → logos → 3 features → estadísticas → testimonios → precios → CTA → footer. El modelo completa esa secuencia aunque la página no la necesite. Lo mismo pasa a escala pequeña: cada título "pide" un eyebrow, cada tarjeta "pide" un ícono, cada link "pide" una flecha. Son autocompletados visuales.

## 4. Decorar para parecer trabajado
Un hero vacío se siente "sin esfuerzo", así que el modelo agrega brillo, cuadrícula, punto pulsante, badge, contador. Cada adorno es barato de generar y da sensación de producción. El resultado es ruido sin información.

## 5. Corregir un default produce otro default
Cuando el morado se volvió señal, apareció el "slop v2": crema + serif + terracota. Cuando ese se volvió señal, apareció el "editorial monocromo": papel, tinta, reglas finas, cero radio, columnas de periódico (está en la lista de la skill oficial de Anthropic). Las propias guías anti-slop se convierten en el nuevo promedio: en 2025 la guía de Anthropic recomendaba "display + monospace" y "fondos con gradientes en capas", y hoy esas dos cosas están en las listas de señales.

**Mi propio error en este proyecto:** al quitar el estilo IA del portafolio, lo llevé a papel, tinta, tablas y reglas finas. Pasó el linter con 0/100, pero cayó en el modo 3 de la lista de Anthropic (broadsheet) y quedó demasiado plano. Lista de señales sin dirección propia = esterilidad.

## 6. Sin memoria, sin variedad
Un diseñador humano recuerda lo que hizo la semana pasada y busca algo distinto. El modelo empieza de cero cada vez, así que repite. El estudio *One Tool, One Taste* (2026) encontró que 73 sitios hechos con Lovable por personas distintas, para negocios distintos, se agrupaban en unos 12 diseños realmente distintos, y que la gente se sentía igual de creativa sin importar qué tan genérico quedara su sitio. Por eso la skill lleva un registro (`.sin-ia/registro.json`) de las direcciones ya usadas.

## 7. Lo que la IA no puede inventar
No puede inventar el material real (fotos de la persona, capturas del producto, nombres, fechas, resultados), ni el punto de vista (qué quiere que sienta el visitante), ni la decisión rara pero sostenida que hace reconocible un sitio. Esos tres vienen de la persona. Si faltan, se piden. Si se inventan, la página miente, y se nota.

## Conclusión: dos maneras de fallar
| | Slop | Esterilidad |
|---|---|---|
| Qué es | Defaults decorados | Defaults borrados |
| Se ve | Brillos, degradados, tarjetas, badges | Papel, tinta, reglas finas, nada más |
| Por qué pasa | El modelo llena ejes libres con el promedio | El modelo solo quitó cosas, no decidió nada |
| Arreglo | Quitar lo que no informa | Agregar una firma que salga del tema |

La meta está en el medio: **específico y hecho a mano.** Cada decisión sale del tema, hay una cosa memorable, y el resto es oficio (detalles que se sienten sin verse).
