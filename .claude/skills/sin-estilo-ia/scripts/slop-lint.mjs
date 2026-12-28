#!/usr/bin/env node
// slop-lint: encuentra las señales del "estilo IA" en un proyecto web.
// Uso:  node slop-lint.mjs <carpeta|archivo> [--json] [--quiet]
// Sale con código 1 si hay hallazgos de severidad "alta".
// Ignorar una línea a propósito: escribe en esa línea o en la anterior
//   slop-lint-ignore <regla> <razón>
// Sin dependencias. Node 18+.

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("--")) ?? ".";
const asJson = args.includes("--json");
const quiet = args.includes("--quiet");

const SKIP_DIRS = new Set(["node_modules", ".next", "dist", "build", "out", ".git", ".vercel", "coverage", ".turbo"]);
const STYLE_EXT = new Set([".css", ".scss", ".sass", ".less"]);
const MARKUP_EXT = new Set([".tsx", ".jsx", ".html", ".vue", ".svelte", ".astro", ".mdx"]);
const DATA_EXT = new Set([".ts", ".js", ".mjs", ".json", ".md"]);

const RULES = {
  "purple-gradient": { sev: "alta", id: "C1", msg: "Degradado morado/violeta/índigo. Usa un color de marca con una razón." },
  "purple-token": { sev: "media", id: "C1", msg: "Color morado/violeta como token o acento. ¿De dónde sale este color?" },
  "gradient-text": { sev: "alta", id: "C2", msg: "Texto con degradado (background-clip: text). Usa color sólido; énfasis con peso o tamaño." },
  "glow-blob": { sev: "alta", id: "C3", msg: "Blob/brillo difuminado de fondo. Quítalo; la profundidad sale de la tipografía y el contraste." },
  "colored-shadow": { sev: "alta", id: "C4", msg: "Sombra de color (glow). Usa sombra neutra corta o ninguna." },
  "near-black": { sev: "media", id: "C5", msg: "Fondo casi negro de plantilla. Decide claro/oscuro con la escena; si es oscuro, que sea un color." },
  "cream-terracotta": { sev: "media", id: "C6", msg: "Slop v2: fondo crema + acento terracota." },
  "pure-bw": { sev: "baja", id: "C9", msg: "#000/#fff puros. Tiñe los neutros hacia el color de marca." },
  "default-font": { sev: "media", id: "T1", msg: "Fuente por defecto (Inter/Roboto/Arial/system-ui)." },
  "slop-font": { sev: "media", id: "T2", msg: "Fuente de moda IA (Instrument Serif, Space Grotesk/Mono, Geist, Bricolage, JetBrains Mono)." },
  "accent-word": { sev: "alta", id: "T3", msg: "Palabra acentuada dentro de un título (itálica/serif/color/degradado). Títulos romanos." },
  "tracked-caps": { sev: "alta", id: "T4", msg: "Etiqueta en MAYÚSCULAS con tracking. Sentence case, o quítala." },
  "mono-label": { sev: "media", id: "T5", msg: "Monospace pequeño para etiquetas/metadatos. Mono solo para código real." },
  "pill-dot": { sev: "alta", id: "L1", msg: "Punto pulsante / pastilla de estado. Si el dato importa, escríbelo en una frase." },
  "eyebrow": { sev: "alta", id: "L2", msg: "Eyebrow/kicker encima del título. Deja el título solo." },
  "fake-numbering": { sev: "alta", id: "L3", msg: "Numeración 01/02/03. Solo si el contenido es una secuencia real." },
  "icon-tile": { sev: "media", id: "L5", msg: "Ícono en cuadro sobre título de tarjeta (grilla de features)." },
  "grid-bg": { sev: "media", id: "L9", msg: "Fondo de cuadrícula o puntos." },
  "emoji-heading": { sev: "media", id: "L14", msg: "Emoji en título o navegación." },
  "glassmorphism": { sev: "alta", id: "M1", msg: "Glassmorphism (backdrop-filter: blur). Superficies opacas." },
  "side-stripe": { sev: "alta", id: "M2", msg: "Borde de color a un solo lado (≥2px)." },
  "reveal-everywhere": { sev: "media", id: "M3", msg: "Animación de entrada en muchas secciones. Un solo momento, o ninguno." },
  "hover-scale": { sev: "media", id: "M4", msg: "Hover que agranda o levanta tarjetas." },
  "bounce-easing": { sev: "baja", id: "M5", msg: "Easing con rebote. Usa cubic-bezier(0.16, 1, 0.3, 1)." },
  "transition-all": { sev: "baja", id: "M6", msg: "transition: all. Anima solo transform y opacity." },
  "conic-spin": { sev: "media", id: "M7", msg: "Borde con conic-gradient girando." },
  "middle-dot": { sev: "media", id: "W1", msg: "Cadena con punto medio (A · B · C). Escribe una frase." },
  "arrow-suffix": { sev: "media", id: "W2", msg: "Flecha →/↗ pegada al texto de links y botones." },
  "em-dash": { sev: "media", id: "W3", msg: "Raya (—) en el texto. Coma, dos puntos o punto." },
  "generic-copy": { sev: "alta", id: "W4", msg: "Frase genérica que serviría para cualquier producto." },
  "generic-cta": { sev: "media", id: "W5", msg: "CTA genérico. El botón debe decir exactamente qué pasa." },
  "mesh-bg": { sev: "media", id: "C11", msg: "Fondo con varios radial-gradient en capas (malla atmosférica)." },
  "noise-overlay": { sev: "baja", id: "C12", msg: "Grano/ruido superpuesto a toda la página." },
  "roman-year": { sev: "media", id: "T10", msg: "Año en números romanos. Usa el año normal." },
  "local-time": { sev: "media", id: "L17", msg: "Widget de hora local o de estado ('disponible', 'ahora escuchando')." },
  "marquee": { sev: "media", id: "L18", msg: "Marquee infinito de logos o tecnologías." },
  "cmdk": { sev: "media", id: "L19", msg: "Paleta de comandos (⌘K). Solo en sitios grandes." },
  "scroll-progress": { sev: "media", id: "L19", msg: "Barra de progreso de scroll." },
  "custom-cursor": { sev: "media", id: "L19", msg: "Cursor personalizado o que sigue al mouse." },
  "scale-zero": { sev: "baja", id: "M8", msg: "Entrada desde scale(0). Empieza en 0.95 con opacidad 0." },
  "ease-in": { sev: "baja", id: "M8", msg: "ease-in en interfaz. Usa ease-out para entrar y salir." },
  "no-reduced-motion": { sev: "media", id: "M9", msg: "Hay animaciones pero ninguna regla prefers-reduced-motion." },
  "count-up": { sev: "media", id: "M11", msg: "Contador animado que sube hasta el número." },
  "overflow-root": { sev: "baja", id: "oficio", msg: "overflow: hidden o 100vw en la raíz. Usa overflow-x: clip." },
  "outline-none": { sev: "media", id: "oficio", msg: "outline: none sin ningún :focus-visible en el proyecto." },
  "zoom-lock": { sev: "media", id: "oficio", msg: "Zoom bloqueado (user-scalable=no o maximum-scale=1)." },
  "sterile": { sev: "baja", id: "C13", msg: "Posible esterilidad: casi sin color propio ni imágenes. ¿Dónde está la firma?" },
};
const WEIGHT = { alta: 10, media: 4, baja: 1 };

/* ---------- utilidades de color ---------- */
function hexToRgb(h) {
  h = h.replace("#", "");
  if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split("").map((c) => c + c).join("");
  if (h.length === 8) h = h.slice(0, 6);
  if (h.length !== 6) return null;
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return { h, s, l };
}
function colorsIn(str) {
  const out = [];
  for (const m of str.matchAll(/#([0-9a-fA-F]{3,8})\b/g)) {
    const rgb = hexToRgb(m[1]);
    if (rgb) out.push({ raw: m[0], ...rgbToHsl(rgb) });
  }
  for (const m of str.matchAll(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/g)) {
    out.push({ raw: m[0], ...rgbToHsl([+m[1], +m[2], +m[3]]) });
  }
  for (const m of str.matchAll(/oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)/g)) {
    // aproximación: hue OKLCH ~ hue HSL desplazado; suficiente para morados (OKLCH 280-330)
    const L = m[1].endsWith("%") ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
    const C = parseFloat(m[2]);
    const H = parseFloat(m[3]);
    out.push({ raw: m[0], h: H - 20, s: Math.min(1, C * 3), l: L, oklch: true });
  }
  return out;
}
const isPurple = (c) => c.s > 0.3 && c.l > 0.2 && c.l < 0.85 && c.h >= 245 && c.h <= 320;
const isSaturated = (c) => c.s > 0.3 && c.l > 0.15 && c.l < 0.9;
const TW_PURPLE = /\b(?:from|via|to|bg|text|shadow|ring|border)-(?:violet|purple|indigo|fuchsia)-\d{2,3}\b/;

/* ---------- recorrer archivos ---------- */
function walk(p, acc = []) {
  const st = fs.statSync(p);
  if (st.isFile()) { acc.push(p); return acc; }
  for (const e of fs.readdirSync(p)) {
    if (SKIP_DIRS.has(e) || e.startsWith(".")) continue;
    walk(path.join(p, e), acc);
  }
  return acc;
}

const findings = [];
const projectFlags = { cream: [], terracotta: [], reveals: [], animates: false, reduced: false, focus: false, outlineNone: [], hues: new Set(), images: 0 };
function add(rule, file, line, snippet) {
  findings.push({ rule, ...RULES[rule], file, line, snippet: snippet.trim().slice(0, 140) });
}
function ignored(lines, i, rule) {
  const here = lines[i] ?? "", prev = lines[i - 1] ?? "";
  const re = new RegExp(`slop-lint-ignore\\s+(${rule}|all)\\b`);
  return re.test(here) || re.test(prev);
}
const isComment = (l) => /^\s*(\/\/|\*|\/\*|<!--)/.test(l);

/* ---------- reglas de CSS (por bloque) ---------- */
function lintCss(file, text) {
  const lines = text.split("\n");
  const lineOf = (idx) => text.slice(0, idx).split("\n").length;
  // por línea
  lines.forEach((l, i) => {
    const n = i + 1;
    const chk = (rule, cond) => { if (cond && !ignored(lines, i, rule)) add(rule, file, n, l); };
    const cols = colorsIn(l);
    chk("purple-gradient", /gradient\(/.test(l) && cols.some(isPurple));
    chk("purple-token", !/gradient\(/.test(l) && /^\s*--[\w-]+\s*:/.test(l) && cols.some(isPurple));
    chk("gradient-text", /background-clip\s*:\s*text/.test(l));
    const blur = l.match(/(?<!backdrop-)filter\s*:\s*blur\(\s*(\d+)px/);
    chk("glow-blob", blur && +blur[1] >= 30);
    chk("colored-shadow", /box-shadow|drop-shadow|text-shadow/.test(l) && cols.some(isSaturated));
    chk("pure-bw", /:\s*[^;]*#(?:000|000000|fff|ffffff)\b/i.test(l));
    chk("default-font", /font-family\s*:\s*["']?(Inter|Roboto|Arial|Open Sans|system-ui|-apple-system)\b/i.test(l));
    chk("slop-font", /(Instrument Serif|Space Grotesk|Space Mono|Geist|Bricolage|JetBrains Mono)/i.test(l) && /font|family|--f/.test(l));
    chk("glassmorphism", /backdrop-filter\s*:\s*blur/.test(l));
    const side = l.match(/border-(?:left|right|inline-start|inline-end)(?:-width)?\s*:\s*(\d+)px/);
    chk("side-stripe", side && +side[1] >= 2);
    chk("transition-all", /transition\s*:\s*all\b/.test(l));
    const cb = l.match(/cubic-bezier\(([^)]+)\)/);
    chk("bounce-easing", cb && cb[1].split(",").map(Number).some((v, k) => (k === 1 || k === 3) && (v > 1 || v < 0)));
    chk("conic-spin", /conic-gradient/.test(l) && /var\(--[\w-]*(ang|angle|rot)/.test(text));
    chk("scale-zero", /scale\(\s*0\s*\)/.test(l));
    chk("ease-in", /(transition|animation)[^;]*\bease-in\b(?!-out)/.test(l) || /--ease-in\s*:/.test(l) === false && /timing-function\s*:\s*ease-in\b(?!-out)/.test(l));
    chk("overflow-root", /^\s*(html|body)\b[^{]*\{[^}]*(overflow(-x)?\s*:\s*hidden|width\s*:\s*100vw)/.test(l));
    chk("custom-cursor", /cursor\s*:\s*(none|url\()/.test(l));
    chk("noise-overlay", /(noise|grain)/i.test(l) && /(background|url|feTurbulence)/.test(l));
    if ((l.match(/radial-gradient\(/g) || []).length >= 2) chk("mesh-bg", true);
    if (/@keyframes|animation\s*:|transition\s*:/.test(l)) projectFlags.animates = true;
    if (/prefers-reduced-motion/.test(l)) projectFlags.reduced = true;
    if (/:focus-visible/.test(l)) projectFlags.focus = true;
    if (/outline\s*:\s*(none|0)\b/.test(l)) projectFlags.outlineNone.push(`${file}:${n}`);
    for (const c of cols) if (isSaturated(c) && c.l > 0.25) projectFlags.hues.add(Math.round(c.h / 30));
    chk("grid-bg", /linear-gradient\([^)]*1px\s*,\s*transparent\s+1px/.test(l) || /radial-gradient\([^)]*1px\s*,\s*transparent/.test(l));
    if (cols.some((c) => c.l > 0.9 && c.h >= 30 && c.h <= 60 && c.s > 0.15 && c.s < 0.6)) projectFlags.cream.push(`${file}:${n}`);
    if (cols.some((c) => c.h >= 8 && c.h <= 25 && c.s > 0.45 && c.l > 0.45 && c.l < 0.65)) projectFlags.terracotta.push(`${file}:${n}`);
    // casi-negro como fondo
    if (/^\s*(--(bg|background|surface|base)[\w-]*|background(-color)?)\s*:/.test(l)) {
      const dark = cols.find((c) => c.l < 0.09 && !/#000\b|#000000\b/i.test(c.raw));
      chk("near-black", !!dark);
    }
  });
  // por bloque { }
  for (const m of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1].replace(/\/\*[\s\S]*?\*\//g, "").trim(), body = m[2];
    const n = lineOf(m.index + m[1].length);
    const lnIdx = n - 1;
    const chk = (rule, cond) => { if (cond && !ignored(lines, lnIdx, rule)) add(rule, file, n, sel); };
    const ls = body.match(/letter-spacing\s*:\s*([\d.]+)(em|px|rem)/);
    const lsBig = ls && ((ls[2] === "em" && +ls[1] >= 0.04) || (ls[2] === "px" && +ls[1] >= 1) || (ls[2] === "rem" && +ls[1] >= 0.04));
    chk("tracked-caps", /text-transform\s*:\s*uppercase/.test(body) && lsBig);
    const mono = /(monospace|--f-mono|--font-mono|Mono\b)/.test(body);
    const fs_ = body.match(/font(?:-size)?\s*:[^;]*?(\d+(?:\.\d+)?)(px|rem)/);
    const small = fs_ && ((fs_[2] === "px" && +fs_[1] <= 14) || (fs_[2] === "rem" && +fs_[1] <= 0.875));
    chk("mono-label", mono && small);
    chk("hover-scale", /:hover/.test(sel) && /(scale\(1\.0?[1-9]|scale\(1\.1|translateY\(-|translate3d\([^,]+,\s*-)/.test(body));
    chk("eyebrow", /(eyebrow|kicker|overline|pretitle|supertitle)/i.test(sel));
    chk("pill-dot", /(pulse|live-dot|status-dot|__dot\b|ping)/i.test(sel) && /(border-radius\s*:\s*(50%|999|9999)|animation)/.test(body));
    chk("icon-tile", /(feature|service|card|benefit)[\w-]*__icon|icon-(wrap|tile|box)/i.test(sel) && /(width|height)/.test(body) && /background/.test(body));
    chk("accent-word", /h[1-3][^,{]*\s(em|i)\b|title[^,{]*\s(em|i)\b|__last|--accent-word/.test(sel) && /(font-style\s*:\s*italic|--f-serif|serif|background-clip)/.test(body));
  }
}

/* ---------- reglas de markup / copy ---------- */
const GENERIC_COPY = [
  /\bpotencia(r|mos|n)?\b/i, /\btransforma(r|mos|mos tu)?\b/i, /sin fricci[oó]n/i, /de punta a punta/i,
  /experiencias? (únicas?|que impactan|increíbles?|memorables?|inolvidables?|digitales? de alto impacto)/i,
  /soluciones innovadoras/i, /al siguiente nivel/i, /revoluciona(r|mos)?/i, /lleva(r)? tu (negocio|idea|marca)/i,
  /\bseamless(ly)?\b/i, /\bunleash\b/i, /\belevate\b/i, /\bsupercharge\b/i, /\bempower(s|ing)?\b/i,
  /cutting[- ]edge/i, /next[- ]level/i, /game[- ]?changer/i, /world[- ]class/i, /\beffortless(ly)?\b/i,
  /build faster/i, /ship (faster|smarter)/i, /pixel[- ]perfect/i, /llegan a producci[oó]n/i,
];
const GENERIC_CTA = /(>|["'`]\s*|label:\s*["'`])\s*(Hablemos|Empecemos|Empezar|Comenzar|Saber más|Ver más|Contáctame|Contrátame|Get started|Learn more|Let's talk|Contact me)\s*[.!]?\s*(<|["'`])/;
const EMOJI = /\p{Extended_Pictographic}/u;

function lintMarkup(file, text, ext) {
  const lines = text.split("\n");
  const isData = DATA_EXT.has(ext);
  lines.forEach((l, i) => {
    const n = i + 1;
    if (isComment(l)) return;
    const chk = (rule, cond) => { if (cond && !ignored(lines, i, rule)) add(rule, file, n, l); };
    // estilos en línea / Tailwind
    if (!isData) {
      chk("purple-gradient", TW_PURPLE.test(l) && /(bg-gradient|from-|via-)/.test(l));
      chk("gradient-text", /\bbg-clip-text\b|backgroundClip:\s*["']text/.test(l));
      chk("glassmorphism", /\bbackdrop-blur(-\w+)?\b|backdropFilter:\s*["']blur/.test(l));
      chk("glow-blob", /\bblur-(2xl|3xl|\[\d{2,}px\])\b/.test(l));
      chk("colored-shadow", /\bshadow-(violet|purple|indigo|fuchsia|pink|cyan|emerald|blue)-\d{2,3}/.test(l));
      chk("tracked-caps", /\buppercase\b/.test(l) && /\btracking-(wide|wider|widest|\[)/.test(l));
      chk("side-stripe", /\bborder-[lr]-(2|4|8|\[\d+px\])\b/.test(l));
      chk("hover-scale", /\bhover:(scale-1\d\d|-translate-y)/.test(l));
      chk("transition-all", /\btransition-all\b/.test(l));
      chk("eyebrow", /className=["'`{][^"'`]*\b(eyebrow|kicker|overline|pretitle)\b/.test(l));
      chk("pill-dot", /className=["'`{][^"'`]*\b(pulse|animate-ping|animate-pulse|live-dot|status-dot)\b/.test(l));
      chk("fake-numbering", />\s*0[1-9]\s*</.test(l) || /padStart\(\s*2\s*,\s*["']0["']\s*\)/.test(l));
      chk("default-font", /from\s+["']@fontsource(-variable)?\/(inter|roboto)["']|\bInter\(\{|next\/font\/google["'][\s\S]*\bInter\b/.test(l));
      chk("slop-font", /@fontsource(-variable)?\/(instrument-serif|space-grotesk|space-mono|geist|bricolage-grotesque|jetbrains-mono)/.test(l) || /\b(Instrument_Serif|Space_Grotesk|Space_Mono|Geist|Geist_Mono|Bricolage_Grotesque|JetBrains_Mono)\b/.test(l));
      if (/\b(reveal|fade-up|fade-in-up|data-aos|whileInView|animate-fade)/.test(l)) projectFlags.reveals.push(`${file}:${n}`);
      chk("local-time", /(LocalTime|hora local|local time|timeZone:\s*["'][A-Za-z_]+\/|Disponible para|Available for (work|hire)|now playing|ahora escuchando)/i.test(l));
      chk("marquee", /\b(marquee|Marquee|ticker|infinite-scroll|logo-cloud|LogoCloud)\b/.test(l));
      chk("cmdk", /\b(CommandMenu|CommandPalette|cmdk|⌘K)\b/.test(l));
      chk("scroll-progress", /(scroll-progress|ScrollProgress|scrollYProgress|reading-progress)/.test(l));
      chk("custom-cursor", /(CustomCursor|cursor-follower|cursorFollower|MagneticCursor)/.test(l));
      chk("count-up", /(CountUp|countUp|AnimatedNumber|NumberTicker|useCountUp)/.test(l));
      chk("zoom-lock", /user-scalable\s*=\s*no|maximumScale:\s*1\b|maximum-scale\s*=\s*1\b/.test(l));
      chk("ease-in", /ease:\s*["']easeIn["']/.test(l));
      chk("scale-zero", /scale:\s*0\s*[,}]/.test(l));
      if (/(<img\b|<Image\b|<video\b|\.(webp|avif|jpe?g|png)["'`])/.test(l)) projectFlags.images++;
      if (/(animate=|whileInView|motion\.|@keyframes|animation:)/.test(l)) projectFlags.animates = true;
      if (/prefers-reduced-motion|useReducedMotion/.test(l)) projectFlags.reduced = true;
      chk("emoji-heading", /<(h[1-3]|nav|a)\b[^>]*>[^<]*\p{Extended_Pictographic}/u.test(l));
    }
    chk("roman-year", /\b(MM[XVI]{1,6}|MCM[XCLVI]+)\b/.test(l));
    // copy (markup y datos)
    const strip = l.replace(/className=["'`][^"'`]*["'`]/g, "").replace(/(href|src|url)\s*[:=]\s*["'`][^"'`]*["'`]/g, "");
    const hasText = />[^<{]*\S/.test(strip) || /["'`][^"'`]*\s[^"'`]*["'`]/.test(strip);
    if (!hasText) return;
    if (!/^\s*(title|description)\s*:/.test(l)) chk("middle-dot", / · /.test(strip) || /["'`]\s*·\s*["'`]/.test(strip) || />\s*·\s*</.test(strip));
    chk("arrow-suffix", /[→↗➜➔⟶]/.test(strip));
    chk("em-dash", /\S\s?—\s?\S/.test(strip));
    if (GENERIC_COPY.some((re) => re.test(strip))) chk("generic-copy", true);
    chk("generic-cta", GENERIC_CTA.test(strip));
  });
  // título con palabra acentuada (multilínea)
  if (!isData) {
    for (const m of text.matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/g)) {
      const inner = m[2];
      if (/<(em|i)\b|className=["'`{][^"'`}]*(italic|serif|grad|accent|highlight|__last)/.test(inner)) {
        const n = text.slice(0, m.index).split("\n").length;
        if (!ignored(lines, n - 1, "accent-word")) add("accent-word", file, n, m[0].replace(/\s+/g, " "));
      }
    }
  }
}

/* ---------- correr ---------- */
let files;
try { files = walk(path.resolve(target)); } catch (e) { console.error(`No encuentro ${target}`); process.exit(2); }
for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  if (!STYLE_EXT.has(ext) && !MARKUP_EXT.has(ext) && !DATA_EXT.has(ext)) continue;
  if (/package(-lock)?\.json$|tsconfig|\.d\.ts$|LICENSE|CHANGELOG/i.test(f)) continue;
  const text = fs.readFileSync(f, "utf8");
  const rel = path.relative(process.cwd(), f);
  if (STYLE_EXT.has(ext)) lintCss(rel, text);
  else {
    lintMarkup(rel, text, ext);
    // CSS dentro de <style> o styled-components
    for (const m of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>|css`([\s\S]*?)`/g)) lintCss(rel, m[1] ?? m[2]);
  }
}
if (projectFlags.cream.length && projectFlags.terracotta.length)
  add("cream-terracotta", projectFlags.cream[0].split(":")[0], +projectFlags.cream[0].split(":")[1], "crema + terracota en el mismo proyecto");
if (projectFlags.animates && !projectFlags.reduced)
  add("no-reduced-motion", ".", 0, "el proyecto anima pero no tiene prefers-reduced-motion");
if (projectFlags.outlineNone.length && !projectFlags.focus)
  add("outline-none", projectFlags.outlineNone[0].split(":")[0], +projectFlags.outlineNone[0].split(":")[1], "outline: none sin :focus-visible");
if (projectFlags.hues.size <= 1 && projectFlags.images < 3)
  add("sterile", ".", 0, `${projectFlags.hues.size} tono(s) de color propio y ${projectFlags.images} imagen(es)`);
if (projectFlags.reveals.length > 5)
  add("reveal-everywhere", projectFlags.reveals[0].split(":")[0], +projectFlags.reveals[0].split(":")[1], `${projectFlags.reveals.length} elementos con animación de entrada`);

/* ---------- reporte ---------- */
const byRule = {};
for (const f of findings) (byRule[f.rule] ??= []).push(f);
const rulesHit = Object.keys(byRule);
const score = Math.min(100, rulesHit.reduce((s, r) => s + WEIGHT[RULES[r].sev], 0));
const count = (sev) => findings.filter((f) => f.sev === sev).length;
const summary = { score, rules: rulesHit.length, alta: count("alta"), media: count("media"), baja: count("baja"), files: files.length };

if (asJson) {
  console.log(JSON.stringify({ summary, findings }, null, 2));
} else {
  const order = { alta: 0, media: 1, baja: 2 };
  const sorted = rulesHit.sort((a, b) => order[RULES[a].sev] - order[RULES[b].sev] || byRule[b].length - byRule[a].length);
  for (const r of sorted) {
    const list = byRule[r];
    const { sev, id, msg } = RULES[r];
    console.log(`\n[${sev.toUpperCase()}] ${id} ${r} (${list.length})\n  ${msg}`);
    if (!quiet) for (const f of list.slice(0, 6)) console.log(`  ${f.file}:${f.line}  ${f.snippet}`);
    if (!quiet && list.length > 6) console.log(`  ... y ${list.length - 6} más`);
  }
  const verdict = score >= 60 ? "se ve hecho por IA" : score >= 25 ? "tiene varias señales de IA" : score > 0 ? "pocas señales; revisa en captura" : "sin señales detectables; revisa en captura igual";
  console.log(`\nPuntaje IA: ${score}/100 (${verdict})`);
  console.log(`Reglas: ${summary.rules}  Hallazgos: ${summary.alta} altos, ${summary.media} medios, ${summary.baja} bajos  Archivos: ${files.length}`);
  console.log("El linter es un piso, no un diseño: revisa también capturas en escritorio y celular.");
}
process.exit(summary.alta > 0 ? 1 : 0);
