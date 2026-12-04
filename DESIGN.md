---
name: WDI · Wachsen Durch Innovation
colors:
  background: '#17382A'
  on-background: '#FFFFFF'
  surface: '#17382A'
  on-surface: '#FFFFFF'
  surface-container: '#1F4635'
  surface-container-low: '#1B3F2F'
  surface-container-lowest: '#0F2A1E'
  on-surface-variant: '#C3D9C9'
  outline: 'rgba(255,255,255,0.2)'
  outline-variant: 'rgba(255,255,255,0.12)'
  primary: '#FFFFFF'
  on-primary: '#17382A'
  secondary: '#A9D18E'
  on-secondary: '#17382A'
  tertiary: '#F0A15C'
  on-tertiary: '#17382A'
  accent-blue: '#5FB0CF'
  accent-sage: '#8DB77C'
  focus-ring: '#F0A15C'
  brand-teal: '#185968'
  brand-olive: '#789C3E'
  error: '#F2B8B5'
  on-error: '#3B0A08'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: clamp(40px, 7.2vw, 84px)
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: clamp(30px, 4.6vw, 46px)
    fontWeight: '700'
    lineHeight: '1.08'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  title-md:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1.25'
    letterSpacing: -0.02em
  title-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.35'
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Source Serif 4
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1'
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.3'
  eyebrow:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.12em
    textTransform: uppercase
rounded:
  none: 0px
  DEFAULT: 2px
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  section: 88px
  section-mobile: 64px
  container-max: 1120px
breakpoints:
  md: 900px
  sm: 560px
---

# Design System: WDI · Wachsen Durch Innovation

> Fuente: extraído del sitio actual (`docs/reference/wdi-com-mx/`) con el flujo del skill
> `extract-design-md` (Google Stitch Skills), en modo source (CSS plano + render local).
> Es la **base de marca v1** del sitio nuevo. El sitio nuevo no copia layouts del actual:
> conserva identidad (verde bosque, paleta de acentos, logo, tono serio-consultivo) y
> evoluciona composición, motion y fotografía. Cambios a tokens se hacen aquí primero y
> luego en `src/styles/tokens.css`.

## 1. Visual Theme & Atmosphere

WDI se presenta como una consultora mexicana de innovación con raíz alemana en el nombre:
ordenada, sobria y confiable, pero con energía de crecimiento. Todo el sitio vive sobre un
**verde bosque profundo** que funciona como "papel oscuro"; el texto blanco y los verdes
claros le dan lectura nítida y un aire editorial, más cercano a un informe estratégico bien
impreso que a una startup. La densidad es media: secciones amplias (88px de aire vertical),
retículas regulares de 3 columnas y separadores de línea fina que ordenan la información
como un documento técnico.

El carácter viene de tres gestos: la **mezcla tipográfica** (grotesca geométrica para
titulares, serif humanista para lectura, mono en mayúsculas para etiquetas), una **franja
tricolor sesgada** (azul, salvia, naranja) que actúa como firma de marca, y la **línea de
crecimiento** que sube en diagonal con un degradado azul → verde → naranja. Las esquinas son
casi rectas (2px) y no hay sombras: la jerarquía se construye con superficies tonales,
bordes de 1px y acentos de color en el borde superior o izquierdo de las tarjetas.

**Brand assets:** logo vectorial en `docs/reference/wdi-com-mx/logo-wdi.svg` (letras WDI en
degradados verde hoja → verde profundo, hoja sobre la "i", tagline "Crecer a través de la
Innovación"). Línea de crecimiento en `growth-line.svg`.

## 2. Color Palette & Roles

### Primary Foundation

- **Verde Bosque Profundo** (`#17382A`): fondo global, header, hero. Es la marca.
- **Verde Musgo Superficie** (`#1F4635`): tarjetas, bandas alternas de sección, formulario.
- **Verde Noche** (`#0F2A1E`): bloque de contacto y cierres; la superficie más baja.
- **Línea Neblina** (`rgba(255,255,255,0.2)`): bordes hairline, divisores, separadores de lista.

### Accent & Interactive

- **Blanco Puro** (`#FFFFFF`): botón primario (fondo blanco, texto verde bosque). Contraste 12.8:1.
- **Verde Brote** (`#A9D18E`): énfasis en titulares (`<em>` del H1), iconos, hover de tarjetas, texto de éxito. 7.5:1 sobre fondo.
- **Salvia** (`#8DB77C`): borde izquierdo de valores, círculos de checklist. 5.6:1.
- **Azul Río** (`#5FB0CF`): acento frío; borde superior de tarjeta "Visión", inicio de degradados. 5.3:1 sobre fondo, **4.3:1 sobre superficie: no usar para texto pequeño ahí**.
- **Naranja Ámbar** (`#F0A15C`): acento cálido; anillo de foco, borde superior del formulario y de "Misión", fin de degradados. 6.1:1.
- **Franja de marca**: tres barras 44×6px sesgadas −30° en orden azul, salvia, naranja.
- **Degradado de crecimiento**: `#1D5C73 → #7C9C6B → #C9701F` (versión oscura de azul/salvia/naranja, para la línea del hero). Las barras de proceso usan azul → salvia → naranja.

### Logo oficial (solo para marca, no para UI)

Archivos oficiales en `public/images/` (originales en `public/images/originals/`):

- **Con eslogan:** `logo-wdi-eslogan.webp` (3225×2485; `-800.webp` para web). Incluye "CRECER A TRAVÉS DE LA INNOVACIÓN".
- **Sin eslogan:** `logo-wdi.webp` (3225×2485; `-800.webp`). Versión mini: `logo-wdi-min.webp` (100×65).
- **Isotipo "W":** `favicon.webp`, base de los favicons.
- Colores del logo oficial: **Teal WDI** `#185968` (W, D, hoja) y **Oliva WDI** `#789C3E` (pliegues, i).
- El logo es teal/oliva sobre transparente y **tiene poco contraste sobre el verde bosque**. Sobre fondos oscuros hay que ponerlo en una placa clara o pedir una versión en negativo.
- El SVG del sitio actual (`docs/reference/wdi-com-mx/logo-wdi.svg`, en verdes) **no es el logo oficial**. No lo uses.

### Typography & Text Hierarchy

- **Primario**: Blanco `#FFFFFF`: titulares y cuerpo principal.
- **Secundario**: Verde Neblina `#C3D9C9`: leads, descripciones, items de lista, navegación en reposo. 8.6:1.
- **Etiqueta/eyebrow**: `#C3D9C9` (o `#BFD8C6` en hero/contacto) en mono mayúsculas.

### Functional States

- **Éxito**: Verde Brote `#A9D18E` (mensaje de formulario enviado).
- **Foco**: anillo de 3px Naranja Ámbar, offset 3px.
- **Error / warning / info**: no existen en el sitio actual. Propuesta: error `#F2B8B5`; validar contraste antes de usar.

## 3. Typography Rules

Fuentes de Google Fonts: **Space Grotesk** (500, 700), **Source Serif 4** (400, 600),
**IBM Plex Mono** (500).

- **Space Grotesk**: grotesca geométrica con rasgos técnicos. Titulares, navegación, botones, labels e items cortos ("statements"). Siempre `letter-spacing: -0.02em` en titulares; la marca "WDI" va a −0.06em.
- **Source Serif 4**: serif humanista de lectura. Párrafos, leads, inputs. Da el tono editorial y confiable.
- **IBM Plex Mono**: solo para eyebrows, numeración de pasos y etiquetas de datos (Cel., Correo). 12px, mayúsculas, `letter-spacing: 0.12em`.

### Hierarchy & Weights

| Rol                   | Fuente         | Tamaño                   | Peso | Line-height       |
| --------------------- | -------------- | ------------------------ | ---- | ----------------- |
| Display (H1 hero)     | Space Grotesk  | clamp(40px, 7.2vw, 84px) | 700  | 1.0, máx 13ch     |
| Headline (H2 sección) | Space Grotesk  | clamp(30px, 4.6vw, 46px) | 700  | 1.08, máx 18ch    |
| Card title (H3)       | Space Grotesk  | 26px                     | 700  | —                 |
| Service title         | Space Grotesk  | 20px                     | 700  | —                 |
| Statement / item      | Space Grotesk  | 18–19px                  | 500  | 1.35              |
| Lead                  | Source Serif 4 | 20px (hero) / 18px       | 400  | 1.6, máx 56ch     |
| Body                  | Source Serif 4 | 18px                     | 400  | 1.6               |
| Body small            | Source Serif 4 | 15–15.5px                | 400  | 1.5               |
| Nav                   | Space Grotesk  | 15px                     | 500  | —                 |
| Botón                 | Space Grotesk  | 16px                     | 700  | —                 |
| Eyebrow               | IBM Plex Mono  | 12px                     | 500  | uppercase, 0.12em |

### Spacing Principles

- Eyebrow → H2: 12px. H2 → lead: 20px. Lead → contenido: 40–52px.
- Titulares con medida corta (13–18ch) para cortes de línea intencionales.
- Cuerpo serif con line-height generoso (1.6) y medida ≤ 56ch.

## 4. Component Stylings

### Buttons

- **Primario**: fondo blanco, texto Verde Bosque, borde 2px blanco, radio 2px, padding 14px 26px, Space Grotesk 700 16px.
- **Ghost**: transparente, texto y borde 2px blancos.
- **Hover**: sube 2px (`translateY(-2px)`), transición 150ms. Sin cambio de color.
- **Mobile (<560px)**: ancho completo, texto centrado.

### Cards & Containers

- **Card de declaración** (Visión/Misión): superficie musgo, borde 1px neblina, **borde superior 4px** de acento (azul, naranja), padding 32px, sin sombra.
- **Card de servicio**: fondo bosque sobre banda musgo, borde 1px, padding 26px. Hover: borde Verde Brote y sube 3px (200ms). Lista interna con divisores punteados.
- **Card de valor**: superficie musgo, **borde izquierdo 4px Salvia**, padding 24px, texto Space Grotesk 500 18px.
- Regla general: el color del acento va en **un solo borde** (superior o izquierdo), nunca en relleno.

### Navigation

- Header sticky de 68px, fondo bosque, divisor inferior hairline.
- Marca a la izquierda ("WDI" en Verde Brote + nombre completo). Links Space Grotesk 500 15px en Verde Neblina, hover a blanco; gap 28px. Botón primario a la derecha.
- Mobile (<900px): links ocultos, queda marca + CTA. (Sin menú hamburguesa en el sitio actual: el nuevo debe resolverlo.)

### Inputs & Forms

- Formulario sobre superficie musgo, padding 30px, **borde superior 4px Naranja**.
- Labels Space Grotesk 500 14px arriba del campo (gap 6px).
- Inputs: Source Serif 4 16px, padding 12px, borde 1px neblina, fondo bosque, radio 2px.
- Foco: anillo naranja global. Sin estados de error visuales (pendiente en el nuevo).

### Domain-Specific Components

- **Línea de proceso**: 5 pasos en fila unidos por una línea de 2px con degradado azul → salvia → naranja; cada paso con círculo de 40px (borde Verde Brote, número en mono). En mobile se vuelve vertical, con la línea a la izquierda.
- **Checklist de señales**: lista a 2 columnas, cada ítem con check dibujado en CSS (círculo Salvia + palomita Verde Brote) y divisor inferior.
- **Fortalezas**: retícula de 3 columnas sin cajas, solo divisores; icono lineal 28px en Verde Brote (stroke 1.8) sobre el texto.
- **Franja tricolor** bajo el lead del hero.

## 5. Layout Principles

### Grid & Structure

- Contenedor máx **1120px**, padding lateral 24px, centrado.
- Retículas: hero 1.5fr / 1fr; cards de 2 columnas; servicios 3 columnas (gap 18px); valores 4 columnas; proceso 5 columnas; contacto 2 columnas (gap 56px).
- Ritmo de bandas: fondo bosque y banda musgo con bordes hairline arriba/abajo, alternados.

### Whitespace Strategy

- Unidad base 4px (valores observados: 6, 10, 12, 14, 18, 24, 26, 28, 32, 40, 44, 52, 56).
- Sección: 88px vertical (64px en ≤900px).
- Gaps internos de retícula: 18–28px; separación título → contenido: 40–52px.

### Alignment & Visual Balance

- Todo alineado a la izquierda, incluido el hero. Nada centrado salvo botones en mobile.
- Logo como contrapeso a la derecha en hero y contacto.

### Responsive Behavior & Touch

- Desktop-first con dos cortes: **900px** (retículas a 1–2 columnas, proceso vertical, nav oculta) y **560px** (todo a 1 columna, botones full-width).
- `prefers-reduced-motion`: sin scroll suave, sin animación de línea ni reveal.
- Respeta `safe-area-inset` (notch) en header y padding.
- Motion: reveal al hacer scroll (opacity 0 → 1, translateY 18px → 0, 600ms) y dibujo de la línea de crecimiento (2.4s ease-out).

## 6. Design System Notes for Stitch Generation

### Language to Use

"Consultoría seria y editorial sobre verde bosque profundo; titulares grotescos apretados,
cuerpo serif cálido, etiquetas mono en mayúsculas; esquinas casi rectas, sin sombras,
acentos de color en un solo borde; firma tricolor azul-salvia-naranja."

### Color References

Verde Bosque Profundo `#17382A` · Verde Musgo `#1F4635` · Verde Noche `#0F2A1E` ·
Blanco `#FFFFFF` · Verde Neblina `#C3D9C9` · Verde Brote `#A9D18E` · Salvia `#8DB77C` ·
Azul Río `#5FB0CF` · Naranja Ámbar `#F0A15C`.

### Component Prompts

1. "Hero sobre verde bosque profundo: eyebrow mono en mayúsculas, titular Space Grotesk 84px con la última palabra en verde brote, lead serif blanco, botones blanco sólido y ghost con radio 2px, logo WDI a la derecha y una línea de crecimiento ascendente con degradado azul-verde-naranja al pie."
2. "Retícula de 9 tarjetas de servicio en 3 columnas sobre banda verde musgo; cada tarjeta con fondo bosque, borde hairline blanco al 20%, título grotesco 20px y lista serif en verde neblina con divisores punteados; hover con borde verde brote."
3. "Línea de proceso de 5 pasos con círculos numerados en mono, unidos por una línea con degradado azul → salvia → naranja."

### Incremental Iteration

- Cambiar una variable a la vez (paleta, tipografía o layout) y comparar contra `docs/reference/wdi-com-mx/screenshot-desktop.png`.
- Mantener fijos: verde bosque como fondo, trío tipográfico, firma tricolor, radio 2px.
- Libres para el sitio nuevo: composición de secciones, fotografía real, motion, menú mobile, estados de error y modo claro opcional.
