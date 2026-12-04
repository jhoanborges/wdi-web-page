# wdi-page

Sitio nuevo de **WDI · Wachsen Durch Innovation**, una consultora mexicana de innovación y negocios.
Lema: "Crecer a través de la innovación". Idioma del sitio: español (es-MX).

@AGENTS.md

## Punto de partida (leer primero)

1. `docs/reference/wdi-com-mx/content.md`: todo el contenido del sitio actual (https://wdi.com.mx), descargado el 2026-12-04. Contiene servicios, proceso, valores, contacto y endpoint del formulario.
2. `DESIGN.md`: sistema de diseño (tokens en el frontmatter y reglas en prosa). Es la fuente de verdad visual.
3. `src/styles/tokens.css`: los tokens de `DESIGN.md` como CSS custom properties.
4. `docs/reference/wdi-com-mx/`: también guarda `index.html` y `styles.css` originales, `logo-wdi.svg`, `growth-line.svg` y screenshots desktop y mobile.

**El sitio actual es solo referencia.** El sitio nuevo se construye desde cero. Se conserva la identidad: verde bosque, acentos azul/salvia/naranja, logo y tono. El layout no se copia. El contenido se puede reescribir.

**Secciones:** ya están reconstruidas en una primera versión. El diseño se va a cambiar después.

## Estructura

- `src/pages/index.astro` arma la página con `src/components/*.astro`: Header, Hero, About, Services, Signals, Process, Values, Contact y Footer.
- `src/layouts/Layout.astro` contiene el `<head>` (SEO, favicons, fuentes) y el script de reveal.
- `src/data/site.ts` guarda todo el contenido y textos. Los componentes no llevan textos escritos a mano.
- `src/styles/global.css` contiene la base y las utilidades (`.wrap`, `.section`, `.eyebrow`, `.btn`, `.reveal`) e importa `tokens.css`.
- `src/pages/site.webmanifest.ts` genera el manifest a partir de las variables de entorno.

## Variables de entorno (obligatorio)

- La configuración (marca, URL, locale, color de tema, fuentes, contacto y formulario) vive en `.env.local`, con prefijo `APP_` (por ejemplo `APP_NAME`). La plantilla es `.env.example`.
- El tipado está en `astro.config.mjs` con `env.schema` (`envField`). En el código se importan desde `astro:env/client` y en ningún otro lado.
- Nunca escribas a mano en el código el nombre, la URL, el correo, el teléfono, el endpoint ni el color de tema. Tampoco los repitas.
- Para agregar una variable, actualiza estos tres lugares: `.env.local`, `.env.example` y el schema de `astro.config.mjs`.
- `.env.local` está en `.gitignore`.

## Stack

- Astro 7 (`src/pages`, componentes `.astro`).
- Yarn 4, fijado en `.yarn/releases` con `nodeLinker: node-modules`. No uses npm ni pnpm.
- Biome 2 para lint y formato, con soporte HTML/Astro activado. Indentación con tabs y comillas dobles.

## Comandos

```sh
yarn dev          # astro dev
yarn build        # astro build
yarn lint         # biome check .  (debe pasar antes de entregar)
yarn lint:fix     # biome check --write .
yarn format       # biome format --write .
# Biome formatea .astro en modo experimental y a veces necesita 2 pasadas de lint:fix.
```

## Reglas de diseño

- Usa siempre los tokens de `src/styles/tokens.css` (`var(--color-*)`, `var(--space-*)`, etc.). No uses hex sueltos.
- Si cambias un token, cámbialo primero en `DESIGN.md` y después en `tokens.css`.
- Breakpoints: `900px` y `560px`. Escríbelos literales en `@media`, porque las CSS vars no funcionan en media queries.
- Tipografías: Space Grotesk para titulares y UI, Source Serif 4 para lectura, IBM Plex Mono para eyebrows y labels.
- Contraste: Azul Río `#5FB0CF` sobre superficie `#1F4635` da 4.3:1. No lo uses para texto pequeño sobre superficie.
- Respeta `prefers-reduced-motion` y `safe-area-inset`, y mantén el anillo de foco naranja.

## Assets

- Las imágenes van en `public/images/` y se convierten a WebP. Los originales se guardan en `public/images/originals/` y nunca se borran.
- Logo **con eslogan**: `/images/logo-wdi-eslogan.webp` (original `Logotipo WDI y eslogan.png`).
- Logo **sin eslogan**: `/images/logo-wdi.webp` (original `Logotipo WDI.png`).
- Hay variantes `-800.webp` para uso web y una mini en `logo-wdi-min.webp`.
- Otros: `intro-bg.webp`, `contacto-wdi.webp`, `contacto-wdi-black.webp`.
- Favicons en `public/`: `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png` y `site.webmanifest`. Todos salen de `images/originals/favicon.png`, el isotipo W.

## Skills de diseño (`.claude/skills/`)

- `design-taste-frontend` (taste-skill): estándar anti-slop para landing pages. Trae un hook `Stop` que ejecuta `scripts/gate.mjs`.
- `ui-ux-pro-max`: guía UX/UI con búsqueda de estilos, paletas y fuentes.
- `frontend-design` (Anthropic): dirección estética.
- `design-system` y `ui-styling`: arquitectura de tokens y specs de componentes.
- Google Stitch: `extract-design-md`, `design-md` y `manage-design-system`. Con ellos se generó `DESIGN.md`. `manage-design-system` necesita el MCP de Stitch.

## Contacto (datos reales del cliente)

Ing. Guillermo Morales V. · (81) 2725-1082 · contacto@wdi.com.mx.
Formulario actual: Formspree `https://formspree.io/f/xjywleyy`.
