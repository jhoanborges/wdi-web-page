/**
 * Configuración del sitio: marca, navegación, botón del header, footer y contacto.
 * Los layouts (src/layouts/), el SEO y los textos de las páginas (src/content/) leen de aquí.
 *
 * Marca, URL, contacto y formulario vienen de .env.local vía astro:env (ver .env.example).
 * No se escriben a mano en el código.
 *
 * Las secciones no importan este archivo (deben poder instalarse solas); el layout les pasa
 * estos valores como props. Colores, fuentes y radios viven en src/styles/theme.css.
 */
import {
	APP_CONTACT_EMAIL,
	APP_CONTACT_NAME,
	APP_CONTACT_PHONE,
	APP_CONTACT_PHONE_DISPLAY,
	APP_CONTACT_SKYPE,
	APP_DESCRIPTION,
	APP_FORM_ACTION,
	APP_FULL_NAME,
	APP_LOCALE,
	APP_NAME,
	APP_TAGLINE,
	APP_THEME_COLOR,
	APP_URL,
} from "astro:env/client";

export type Link = { label: string; href: string };

const host = new URL(APP_URL).host;

export const site = {
	name: APP_NAME,
	fullName: APP_FULL_NAME,
	/** Línea corta del <title> de la home; vacía usa solo el nombre. */
	tagline: APP_TAGLINE,
	description: APP_DESCRIPTION,
	/** Etiqueta BCP 47 para <html lang> y og:locale. */
	locale: APP_LOCALE,
	/** <meta name="theme-color"> inicial; igual a --color-bg (en oscuro lo ajusta BaseLayout). */
	themeColor: APP_THEME_COLOR,
	/** Imagen para redes sociales en public/. null omite og:image. */
	ogImage: "/images/logo-wdi-eslogan-800.webp" as string | null,
	/** Isotipo (la W) del header y el footer, seguido del resto del nombre. */
	logo: {
		src: "/images/favicon.webp",
		width: 744,
		height: 705,
		/** El isotipo es la W: al lado va el resto del nombre ("DI"), para leer "WDI". */
		text: APP_NAME.slice(1),
	},
	/** A dónde enlaza el logo. */
	homeHref: "/",
	/** Scroll suave (Lenis) en todo el sitio. Se apaga con movimiento reducido. */
	smoothScroll: true,
	/** Nombre accesible del botón de tema (lectores de pantalla). */
	themeToggleLabel: "Cambiar entre tema claro y oscuro",
	/** Enlace para saltar al contenido (teclado y lectores de pantalla). */
	skipLabel: "Saltar al contenido",
} as const;

/** Datos de contacto: footer, sección de contacto y formularios. */
export const contact = {
	name: APP_CONTACT_NAME,
	email: APP_CONTACT_EMAIL,
	phone: {
		display: APP_CONTACT_PHONE_DISPLAY,
		href: `tel:${APP_CONTACT_PHONE}`,
	},
	skype: APP_CONTACT_SKYPE,
	web: { display: host, href: APP_URL },
	/** Líneas de ubicación del footer oscuro. */
	address: ["Consultoría de innovación y negocios", "México"],
	/** Endpoint del formulario (Formspree). */
	formAction: APP_FORM_ACTION,
	formSubject: `Nueva solicitud de diagnóstico desde ${host}`,
};

/**
 * Datos para el JSON-LD de la organización (SeoHead, en todas las páginas) y para /llms.txt.
 * Zona de servicio: Monterrey y Nuevo León (lada 81), y el resto de México en línea.
 */
export const organization = {
	areaServed: ["Monterrey", "Nuevo León", "México"],
	knowsAbout: [
		"Consultoría de innovación",
		"Modelos de negocio",
		"Fondos y apoyos de gobierno para innovación",
		"Automatización de procesos con n8n",
		"Agentes de inteligencia artificial",
		"Desarrollo de software con Claude Code",
		"Administración de proyectos",
		"Sistemas de calidad",
		"Capacitación empresarial",
	],
};

/** Mensaje con el que se abre WhatsApp desde los botones de acción. */
const whatsappMessage = `Hola, me gustaría solicitar un diagnóstico con ${APP_NAME}. ¿Me pueden dar más información?`;

/** Chat de WhatsApp al teléfono de contacto (APP_CONTACT_PHONE), con el mensaje ya escrito. */
export const whatsappHref = `https://wa.me/${APP_CONTACT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;

/** Correo de contacto (mailto:), para los enlaces "Contacto" del footer. */
export const mailtoHref = `mailto:${APP_CONTACT_EMAIL}`;

/** CTA principal del sitio: todos los botones de acción abren WhatsApp. */
export const cta: Link = {
	label: "Solicita tu diagnóstico",
	href: whatsappHref,
};

/** Header: enlaces, botón a la derecha y etiquetas para lectores de pantalla. */
export const header = {
	menus: [],
	links: [
		{ label: "Nosotros", href: "/#nosotros" },
		{ label: "Servicios", href: "/#servicios" },
		{ label: "Proceso", href: "/#proceso" },
		{ label: "Valores", href: "/#valores" },
	] as Link[],
	cta: cta as Link | null,
	labels: {
		openMenu: "Abrir menú",
		closeMenu: "Cerrar menú",
		drawer: "Menú",
		mainNav: "Principal",
		mobileNav: "Menú móvil",
		home: "inicio",
	},
};

/** Footer: columnas del footer claro y fila corta de enlaces del footer oscuro (el de la home). */
export const footer = {
	blurb:
		"Acompañamos a empresas y emprendedores a transformar su modelo de negocio, sus procesos y su tecnología.",
	/** La última palabra lleva el énfasis Aurora (`*...*`, ver src/components/Emphasis.astro). */
	tagline: APP_TAGLINE.replace(/(\S+)$/, "*$1*"),
	columns: [
		{
			title: "Consultoría",
			links: [
				{ label: "Servicios", href: "/#servicios" },
				{ label: "Proceso", href: "/#proceso" },
				{ label: "Señales", href: "/#senales" },
			],
		},
		{
			title: APP_NAME,
			links: [
				{ label: "Nosotros", href: "/#nosotros" },
				{ label: "Valores", href: "/#valores" },
				{ label: "Contacto", href: mailtoHref },
			],
		},
	],
	shortLinks: [
		{ label: "Servicios", href: "/#servicios" },
		{ label: "Proceso", href: "/#proceso" },
		{ label: "Nosotros", href: "/#nosotros" },
		{ label: "Contacto", href: mailtoHref },
	] as Link[],
	legal: [
		{ label: APP_CONTACT_PHONE_DISPLAY, href: `tel:${APP_CONTACT_PHONE}` },
		{ label: APP_CONTACT_EMAIL, href: mailtoHref },
	] as Link[],
	copyright: `© ${new Date().getFullYear()} ${APP_NAME} · ${APP_FULL_NAME}. Todos los derechos reservados.`,
};
