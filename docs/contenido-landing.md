# Contenido de la landing (v1)

Todos los textos que tenía la primera versión de la landing (commit `624dbc2`), sección por sección.
Sirve como fuente de contenido para la landing nueva. La referencia original del sitio
actual sigue en `docs/reference/wdi-com-mx/content.md`.

Los valores marcados con `APP_*` vienen de `.env.local` (ver `.env.example`). No se escriben a
mano en el código.

## Configuración y marca

| Dato | Variable | Valor |
| --- | --- | --- |
| Nombre corto | `APP_NAME` | WDI |
| Nombre completo | `APP_FULL_NAME` | Wachsen Durch Innovation |
| Lema | `APP_TAGLINE` | Crecer a través de la innovación |
| Descripción (SEO) | `APP_DESCRIPTION` | Consultoría de innovación y negocios en México. Transformamos modelos de negocio, procesos y tecnología para mejorar tu rentabilidad. |
| URL | `APP_URL` | https://wdi.com.mx |
| Idioma | `APP_LOCALE` | es-MX |
| Color de tema | `APP_THEME_COLOR` | #17382A |

- **Título de la página:** `WDI · Wachsen Durch Innovation — Consultoría de innovación y negocios`
- **Imagen para redes (og:image):** `/images/logo-wdi-eslogan-800.webp`
- **Botón principal (CTA):** "Solicita tu diagnóstico" → `#contacto`

## Navegación (header)

- Marca: **WDI** + "Wachsen Durch Innovation"
- Enlaces:
  - Nosotros → `#nosotros`
  - Servicios → `#servicios`
  - Proceso → `#proceso`
  - Valores → `#valores`
- Botón: "Solicita tu diagnóstico"

## Hero

- **Eyebrow:** Consultoría de innovación y negocios · México
- **Titular (H1):** Crecer a través de la *innovación.* (la última palabra del lema va enfatizada)
- **Lead:** Wachsen Durch Innovation significa exactamente eso. Acompañamos a empresas y emprendedores a transformar su modelo de negocio, sus procesos y su tecnología para mejorar su rentabilidad.
- **Botones:** "Solicita tu diagnóstico" (principal) · "Ver servicios" → `#servicios`
- **Imagen:** logo con eslogan (`/images/logo-wdi-eslogan-800.webp`), alt "WDI, Crecer a través de la innovación"
- **Decoración:** franja tricolor (azul, salvia, naranja) y línea de crecimiento al pie

## Nosotros (`#nosotros`)

- **Eyebrow:** Quiénes somos
- **Titular:** Una plataforma de innovación con valores.

### Visión: Hacia dónde vamos

Ser la mejor plataforma de innovación y desarrollo de negocios en México, con la práctica de principios y valores como piedra angular para crear empresas, productos y servicios que generen riqueza para los inversionistas y los países.

### Misión: Qué hacemos

Colaborar con empresarios y emprendedores aportando experiencia, habilidades y visión de negocios y social, en proyectos de gran escala para crear empresas, servicios o productos rentables, o para asociaciones sin fines de lucro.

### Fortalezas (con icono)

1. Administración de proyectos (icono: tablero)
2. Innovación y desarrollo tecnológico (icono: foco)
3. Tecnologías de información (icono: pantalla)
4. Principios y valores en cada relación de negocios (icono: corazón)
5. Acceso a investigadores, académicos y proyectos (icono: birrete)
6. Alianzas con firmas de propiedad intelectual, legal, fiscal y calidad (icono: anillos)

## Servicios (`#servicios`)

- **Eyebrow:** Servicios de consultoría
- **Titular:** Nueve áreas para mejorar tu empresa.
- **Lead:** Creamos proyectos para innovar tu modelo de negocio, llevar tus procesos a la transformación digital y gestionar iniciativas que mejoren tu rentabilidad.

1. **Administración:** Estrategia fiscal · Impuestos · Presupuestos
2. **Recursos Humanos:** Reclutamiento de mandos medios · Outsourcing de nómina · Rotación
3. **Tecnologías de Información:** ERP, ECM y CRM · Sitio web, Adwords y e-commerce · BPMS, dashboards y BI · Inteligencia artificial y apps web/móvil
4. **Sistemas de Calidad:** ISO · Certificaciones · Capacitación
5. **Desarrollo de Productos:** Registro de marcas · Desarrollo de patentes · Asesoría en propiedad intelectual · Manuales de identidad
6. **Modelos de Negocio:** Innovación y aceleramiento · Diagnósticos y planes estratégicos · Transformación digital · Gobierno corporativo
7. **Proyectos:** Administración de proyectos · Evaluación de proyectos de inversión · Mejora de ROI 3 a 1 · Proyectos de TI y transformación digital
8. **Fondos de Gobierno:** Solicitudes de proyectos · Acompañamiento · Vinculación con universidades · Gestión de proyectos
9. **Capacitación:** Liderazgo y trabajo en equipo · Comités y juntas efectivas · Excel para mandos medios · Dashboards y administración de proyectos

## Señales

- **Eyebrow:** ¿Necesitas consultoría?
- **Titular:** Señales de que es momento de un proyecto.

- Quieres optimizar recursos o proyectos productivos
- Tu modelo de negocio necesita transformarse
- Tu empresa aún no inicia su transformación digital
- Tus procesos piden mejora o reingeniería
- Necesitas reducir o reestructurar costos
- Tus mandos medios no manejan KPI’s con claridad
- Tu capital humano requiere una mejor gestión

## Proceso (`#proceso`)

- **Eyebrow:** Cómo trabajamos
- **Titular:** De un diagnóstico a un proyecto en marcha.

1. **Diagnóstico inicial:** Revisamos tu operación e identificamos oportunidades.
2. **Análisis de impacto:** Medimos el beneficio financiero y priorizamos proyectos.
3. **Documentación jurídica:** Recibimos la documentación legal de tu empresa.
4. **Contrato de servicios:** Elaboramos el contrato con un esquema de inversión accesible.
5. **Kick off:** Firmamos y arrancamos el proyecto con tu equipo.

## Valores (`#valores`)

- **Eyebrow:** Lo que fomentamos
- **Titular:** Valores en cada proyecto.

- Respeto en las relaciones de trabajo y de negocios
- Valorar a todas las personas, sin importar su nivel social o académico
- Trabajo en equipo
- Actitud de vencedor ante cualquier situación

## Contacto (`#contacto`)

- **Eyebrow:** Contacto
- **Titular:** Empecemos con un diagnóstico.
- **Imagen:** logo sin eslogan sobre placa blanca (`/images/logo-wdi-800.webp`)

### Datos

| Etiqueta | Variable | Valor |
| --- | --- | --- |
| Nombre | `APP_CONTACT_NAME` | Ing. Guillermo Morales V. |
| Cel. | `APP_CONTACT_PHONE_DISPLAY` / `APP_CONTACT_PHONE` | (81) 2725-1082 → `tel:+528127251082` |
| Correo | `APP_CONTACT_EMAIL` | contacto@wdi.com.mx |
| Skype | `APP_CONTACT_SKYPE` | gmoralev |
| Web | `APP_URL` | wdi.com.mx |

### Formulario

- **Envío:** `APP_FORM_ACTION` (Formspree), método POST, con campo trampa `_gotcha` contra spam.
- **Asunto del correo (`_subject`):** Nueva solicitud de diagnóstico desde wdi.com.mx
- **Campos:**
  - Nombre (obligatorio, `name="Nombre"`)
  - Empresa (`name="Empresa"`)
  - Correo (obligatorio, `name="email"`, tipo email)
  - ¿Qué quieres mejorar? (`name="Mensaje"`, área de texto)
- **Botón:** Solicita tu diagnóstico
- **Mensajes:**
  - Faltan datos: "Escribe tu nombre y tu correo para continuar."
  - Enviando: "Enviando…"
  - Éxito: "Recibimos tu solicitud. Te contactaremos pronto."
  - Error del servidor: "No pudimos enviar tu solicitud. Escríbenos a contacto@wdi.com.mx."
  - Error de red: "No pudimos enviar tu solicitud. Revisa tu conexión o escríbenos a contacto@wdi.com.mx."

## Footer

- © {año actual} Wachsen Durch Innovation
- Crecer a través de la innovación
