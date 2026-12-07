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

**Secciones:** la landing está vacía. Los textos de la v1 están en `docs/contenido-landing.md`.

## Estructura

- `src/pages/index.astro` es la home: template **Flowy** (MIT, `/home/megatron/Downloads/flowy-astro-template-main`) con los textos de WDI en `src/content/home.ts`, tipografía Inter y el fondo del hero de Cloudy (`HeroLeads` con `wash` y `underHeader`). Lleva además secciones de **Cloudy**: `StatsBand`, `IntegrationGrid` (herramientas de desarrollo con iconos de `simple-icons`), `ToolCards` y `CtaBanner`. El contacto es el `ContactPanel` de Flowy (formulario a Formspree vía fetch); por ahora va **oculto** (`<div hidden>` en `index.astro`), no se borra. Todos los botones de acción ("Solicita tu diagnóstico", header, hero, banner CTA, etc.) van a `whatsappHref` de `src/data/site.ts` (wa.me a `APP_CONTACT_PHONE` con mensaje en español; se abren en otra pestaña desde `Effects.astro`). Los enlaces "Contacto" del footer usan `mailtoHref` (`APP_CONTACT_EMAIL`). Van dentro de `<div class="cloudy">`, que les da sus tokens (`src/styles/cloudy-scope.css`, claro y oscuro); sus textos están en `src/cloudy/content/pages/home.ts` y `src/cloudy/data/site.ts`.
- Color principal de WDI: token `--color-brand` (`#175967`, el verde azulado del logo; `#5fb894` en oscuro), en `src/styles/theme.css` y `src/cloudy/styles/theme.css`. Lo usan las etiquetas de sección (eyebrows como "Cómo trabajamos") y todo componente repetido de ese tipo.
- Botones (regla de la home): los negros (`--color-night`/`--color-ink`/`--color-dark`) hacen hover a un negro más claro (`color-mix` con 78–80% del color y blanco o `--color-bg`) y llevan el bloque lima desplazado (clase `btn-lime` de `src/styles/global.css`, o el `CtaButton` de Flowy); los grises y secundarios usan `--color-secondary` y hacen hover a `--color-brand` con texto `--color-brand-ink`. No hay botones naranjas.
- Cifras con count-up: toda cifra visible de la home lleva `data-countup` (lo anima `src/components/CountUp.astro`, montado en `SiteLayout`; lógica en `src/lib/count-up.ts`, que también usa la banda de cifras con `data-count`). Si el elemento no está dentro de un mockup `aria-hidden`, va `aria-hidden` con el valor final para lectores de pantalla.
- Efectos: `src/styles/effects.css` (CSS puro, respeta reduced motion): `fx-float` (mockups flotando), `fx-drift` (manchas del hero), `fx-lift` (tarjetas en hover), `fx-zoom` (fotos en hover) y `fx-progress` (barra de lectura Aurora en `SiteLayout`), además de `fx-unveil` (fotos que se destapan con el scroll) y `fx-expand` (bandas oscuras que crecen). `src/lib/fx.ts` (montado por `src/components/Effects.astro` en `SiteLayout`) parte los h1/h2 de `<main>` en palabras que suben una a una, hace magnéticos los botones `.btn-lime`/`[data-fx-magnetic]` (con brillo al hover, `fx-shine`) y pone un foco de luz que sigue al cursor en las `.fx-lift`. Animan `transform`, que las entradas al scroll (`translate`/`scale`) no usan. Todo componente nuevo de este tipo debe llevar su clase.
- Énfasis Aurora (Magic UI aurora-text, en CSS puro): en los títulos, el texto entre asteriscos (`mejorar *tu empresa*`) se pinta con el degradado (fijo, con un pulso suave de opacidad). Lo resuelve `src/components/Emphasis.astro` (`onDark` sobre bandas oscuras); estilos y paleta, con su versión oscura, en `src/styles/aurora.css`. Todo título nuevo debe llevar su énfasis.
- Header de Flowy: con `overlayHeader` en `SiteLayout` va fijo y transparente sobre el hero; al hacer scroll toma el color de fondo y una sombra (`data-scrolled`, script en `SiteHeader.astro`). Sin overlay es sticky.
- Dark mode de Cloudy: tokens en `:root.dark` de `src/cloudy/styles/theme.css`; el fondo del hero, el banner CTA, la banda de cifras y el fondo de los mockups llevan variantes `dark:` propias. En oscuro `--color-dark` (botones) se vuelve claro y `--color-accent-ink` oscuro. El toggler va por el slot `actions` del header de Cloudy.
- Espaciado entre secciones (regla de la home): un solo token, `--section-space` (112px; 88px bajo 900px; 72px bajo 560px), en `src/styles/sections.css`. Las secciones llevan `margin-block` con ese valor y sin padding vertical (los márgenes vecinos se colapsan). Las bandas (fondo propio a todo el ancho: DarkSplit, AppGrid, AiScroll, AiCore) van sin margen y con el mismo padding por dentro, así dos bandas seguidas se tocan, sin franja blanca, y los fondos se intercalan. No pongas `pt-*`/`pb-*` propios en una sección nueva: si es banda, agrégala a la regla de bandas de ese archivo.
- Sección de IA (`src/sections/ai-scroll/AiScroll.astro`, textos en `aiScroll` de `src/content/home.ts`, después de `AppGrid`): mano robótica que avanza cuadro por cuadro con el scroll (97 WebP en `public/images/ai-hand/`, sacados del video de `public/images/originals/ai-hand/`), motor en `src/lib/frame-scroll.ts` (canvas, LERP, carga progresiva, paneo de la mano al lado contrario del texto en escritorio). Cinco capítulos: IA, n8n, Claude Code, agentes y diagnóstico, con una barra por tramos que se llena con el scroll. Banda blanca (los cuadros se aclararon a blanco puro, así el canvas y la banda son del mismo color). Esta sección no tiene modo oscuro: siempre va clara (tokens claros fijados en `.ai-scroll`, sin clases `dark:`); el resto de la home sí. Fondos intercalados: `AppGrid` gris (`sunken`), mano blanca, núcleo de IA gris; las tres son bandas en `sections.css`. Los cuadros vienen retocados (sin los tornillos de la palma ni el reflejo bajo la muñeca); el canvas solo desvanece un poco los bordes (`FADE`/`FADE_BOTTOM`).
- Núcleo de IA (`src/sections/ai-core/AiCoreSection.astro`, después de `AiScroll`, textos en `aiCore` de `src/content/home.ts`): texto a la izquierda y el núcleo interactivo a la derecha (`AiCore.tsx` + `ai-core.css`, isla React con `motion`), adaptado del bloque "syntra" de Motion UI Kit con la paleta WDI: al hover se abre en cinco capas con tarjetas. No va dentro de la sección de la mano. Las tarjetas son claras con texto oscuro en los dos modos. En móvil (bajo md) no caben alrededor del núcleo: van debajo en un carrusel que avanza solo (`StageCarousel`, 3.2 s, puntos y deslizar).
- Visión, misión y fortalezas (`src/sections/value-tabs/`, textos en `testimonials` de `home.ts`): pestañas a la izquierda y render a la derecha (`ValueTabs.tsx`, adaptado del FeatureSection de karaui). Avanza cada 6 s con fundido y riel de avance (sin botón de pausa: se detiene con el puntero o el foco encima); los paneles van apilados en la misma celda para que el alto no cambie. `TestimonialCards` queda en el repo pero ya no se usa en la home.
- `/home2` (`src/pages/home2.astro`, `noindex`): la home completa del template **Cloudy** (MIT, `/home/megatron/Downloads/cloudy-astro-template-main`) con textos de WDI, para comparar. Su código vive en `src/cloudy/` (layouts, secciones, tokens con `:root.dark`, `data/site.ts`, `data/photos.ts` con fotos locales, `lib/nav.ts`, `content/pages/home.ts`).
- Páginas interiores (SEO): `/fondos-de-gobierno-innovacion-nuevo-leon` (guía), `/automatizacion-ia-monterrey` (servicio) y `/financiamiento-proyectos-ia` (guía). Textos, SEO y JSON-LD en `src/content/pages.ts` (lista `pages`); cada archivo de `src/pages/` solo elige su entrada y usa `src/layouts/InnerPageLayout.astro`, que arma `PageHero` (banda gris en `sections.css`), `GuideBody` (índice fijo, bloques con párrafos/viñetas/pasos/tarjetas/nota y fuentes; `[texto](/ruta)` es enlace), `FaqList` (acordeón `<details>`) y el `CtaBanner` de Cloudy. Para una página nueva: agrega la entrada a `pages` y su archivo en `src/pages/`; el footer (columna "Recursos" y fila corta del footer oscuro, desde `SiteLayout`), `/sitemap.xml` y `/llms.txt` la toman solos. Solo datos verificables con su fuente oficial, sin precios ("cotizamos por alcance") y sin afirmar una dirección o sede.
- JSON-LD: `SeoHead.astro` pone en todas las páginas un `@graph` con la organización (`ProfessionalService`, datos de `site`, `contact` y `organization` de `src/data/site.ts`), el `WebSite` en la home y lo que pase la página por el prop `jsonLd` (las interiores: `Article` o `Service`, `FAQPage` y `BreadcrumbList`, de `pageJsonLd`).
- Para buscadores y LLMs: `/llms.txt` y `/llms-full.txt` (formato llmstxt.org, generados en `src/lib/llms.ts`), `/sitemap.xml` y `/robots.txt` (endpoints en `src/pages/`, sin `/home2`). El `<head>` enlaza `/llms.txt`.
- Los mockups de la home no llevan nombres de personas ficticias: usan roles genéricos ("Líder de proyecto", "Comité directivo").
- `src/layouts/BaseLayout.astro` (head vía `src/components/SeoHead.astro`, skip link) y `SiteLayout.astro` (header y footer).
- `src/data/site.ts` guarda la configuración (`site`) y los textos. Los componentes no llevan textos escritos a mano.
- `docs/contenido-landing.md`: todos los textos de la landing v1 (fuente de contenido para la nueva).
- Design system de Flowy: tokens en `src/styles/theme.css` (Tailwind v4 `@theme static`), base en `src/styles/global.css`. `src/styles/tokens.css` y `DESIGN.md` son el sistema anterior de WDI y no se usan en la home.
- Fotos: `src/data/photos.ts` apunta a `public/images/flowy/*.webp` (originales en `public/images/originals/flowy/`). Créditos en `docs/flowy-photo-credits.md`.
- Configuración del template (marca, menú, footer, contacto): `src/data/site.ts`.
- Dark mode: clase `.dark` en `<html>`, puesta por el script inline de `BaseLayout.astro` (sigue al sistema hasta que el usuario elige; la elección va en `localStorage.theme`). Tokens oscuros en `:root.dark` de `theme.css`. Botón: `src/components/AnimatedThemeToggler.tsx` (Magic UI), pasado al header por el slot `actions` desde `SiteLayout`. Sobre `bg-ink` usa `text-bg`, no `text-on-night` (en oscuro ambos son claros).
- `src/pages/site.webmanifest.ts` genera el manifest a partir de las variables de entorno.

## Variables de entorno (obligatorio)

- La configuración (marca, URL, locale, color de tema, fuentes, contacto y formulario) vive en `.env.local`, con prefijo `APP_` (por ejemplo `APP_NAME`). La plantilla es `.env.example`.
- El tipado está en `astro.config.mjs` con `env.schema` (`envField`). En el código se importan desde `astro:env/client` y en ningún otro lado.
- Nunca escribas a mano en el código el nombre, la URL, el correo, el teléfono, el endpoint ni el color de tema. Tampoco los repitas.
- Para agregar una variable, actualiza estos tres lugares: `.env.local`, `.env.example` y el schema de `astro.config.mjs`.
- `.env.local` está en `.gitignore`.

- Íconos de línea: `src/components/icons.tsx` (SVG en línea con los trazos de Lucide, ISC). No uses `lucide-react`: se quitó porque en desarrollo Vite carga el paquete entero (unos 4.5 MB). Para un ícono nuevo, copia su trazo a ese archivo.

## Stack

- Astro 7 (`src/pages`, componentes `.astro`), Tailwind CSS v4 (`@tailwindcss/vite`) y React 19 (`@astrojs/react`) para las islas del template.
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
