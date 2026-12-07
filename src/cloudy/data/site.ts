/**
 * Configuración del sitio: marca, logo, navegación, botón del header, footer, contacto,
 * anclas de la home, banner de llamado a la acción y cinta de fortalezas.
 * El layout, el SEO, el header, el footer y los textos (src/cloudy/content/pages/) leen de aquí.
 *
 * Marca, URL, contacto y formulario vienen de .env.local vía astro:env (ver .env.example).
 * No se escriben a mano en el código.
 *
 * Las secciones no importan este archivo (deben poder instalarse solas); las páginas les
 * pasan estos valores como props (src/cloudy/lib/nav.ts arma header, CTA y footer).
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
import { mailtoHref, whatsappHref } from "../../data/site";

const name = APP_NAME;
const host = new URL(APP_URL).host;

export const site = {
	name,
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
	/** A dónde enlaza el logo. */
	homeHref: "/",
	/** Logo del header y el footer (el nombre solo lo leen los lectores de pantalla). */
	logo: { src: "/images/logo-wdi-800.webp" as string | null },
	/** Nombre accesible del botón de tema (lectores de pantalla). */
	themeToggleLabel: "Cambiar entre tema claro y oscuro",
	/** Enlace para saltar al contenido (teclado y lectores de pantalla). */
	skipLabel: "Saltar al contenido",
} as const;

export type Link = { label: string; href: string };

/** Datos de contacto: sección de contacto, footer y formulario. */
export const contact = {
	name: APP_CONTACT_NAME,
	email: APP_CONTACT_EMAIL,
	/** Como se marca; para enlaces tel:. */
	phone: APP_CONTACT_PHONE,
	/** Como se muestra. */
	phoneDisplay: APP_CONTACT_PHONE_DISPLAY,
	skype: APP_CONTACT_SKYPE,
	web: { display: host, href: APP_URL },
	/** Endpoint del formulario (Formspree). */
	formAction: APP_FORM_ACTION,
	formSubject: `Nueva solicitud de diagnóstico desde ${host}`,
};

/** Anclas de la home: cada sección lleva el `id` correspondiente. */
export const anchors = {
	nosotros: "/#nosotros",
	servicios: "/#servicios",
	proceso: "/#proceso",
	senales: "/#senales",
	valores: "/#valores",
	contacto: "/#contacto",
};

export interface NavEntry {
	label: string;
	href: string;
	description?: string;
	/** Icon of a dropdown link: one of the built-in glyphs of the header. */
	icon?: "article" | "story" | "help";
	children?: NavEntry[];
	mega?: {
		promo?: { title: string; points: string[]; cta: Link };
		columns: { title: string; links: NavEntry[] }[];
	};
}

export const nav: NavEntry[] = [
	{ label: "Nosotros", href: anchors.nosotros },
	{ label: "Servicios", href: anchors.servicios },
	{ label: "Proceso", href: anchors.proceso },
	{ label: "Valores", href: anchors.valores },
];

/** Botón del header. null lo oculta. */
export const headerCta: Link | null = {
	label: "Solicita tu diagnóstico",
	href: whatsappHref,
};

/** Footer: texto bajo el logo, columnas de enlaces, copyright y enlaces de la fila inferior. */
export const footer = {
	blurb:
		"Acompañamos a empresas y emprendedores a transformar su modelo de negocio, sus procesos y su tecnología para mejorar su rentabilidad.",
	columns: [
		{
			title: "Consultoría",
			links: [
				{ label: "Servicios", href: anchors.servicios },
				{ label: "Proceso", href: anchors.proceso },
				{ label: "Señales", href: anchors.senales },
			],
		},
		{
			title: name,
			links: [
				{ label: "Nosotros", href: anchors.nosotros },
				{ label: "Valores", href: anchors.valores },
				{ label: "Contacto", href: mailtoHref },
			],
		},
		{
			title: "Contacto",
			links: [
				{
					label: APP_CONTACT_PHONE_DISPLAY,
					href: `tel:${APP_CONTACT_PHONE}`,
				},
				{ label: APP_CONTACT_EMAIL, href: mailtoHref },
				{ label: host, href: APP_URL },
			],
		},
	] as { title: string; links: Link[] }[],
	copyright: `© ${new Date().getFullYear()} ${APP_FULL_NAME}. ${APP_TAGLINE}.`,
	legal: [{ label: "Solicita tu diagnóstico", href: whatsappHref }] as Link[],
};

/** Banner de llamado a la acción sobre el footer. */
export const ctaBanner = {
	title: ["Crecer a través de la", "innovación empieza con", "un diagnóstico."],
	cta: { label: "Solicita tu diagnóstico", href: whatsappHref },
};

/** Cinta bajo el hero: las fortalezas de WDI (no son logos de clientes). */
export const clientLogos = {
	title: "Nuestras fortalezas",
	rows: [
		[
			"Proyectos",
			"Innovación",
			"Tecnología",
			"Valores",
			"Academia",
			"Alianzas",
		],
		[
			"Calidad",
			"Patentes",
			"Fiscal",
			"Legal",
			"Capacitación",
			"Transformación",
		],
	],
};
