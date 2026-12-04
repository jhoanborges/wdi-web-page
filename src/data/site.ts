// Contenido del sitio. Fuente: docs/reference/wdi-com-mx/content.md (se reescribirá).
// Configuración (marca, contacto, URLs) viene de .env.local vía astro:env. No hardcodear.
import {
	APP_CONTACT_EMAIL,
	APP_CONTACT_NAME,
	APP_CONTACT_PHONE,
	APP_CONTACT_PHONE_DISPLAY,
	APP_CONTACT_SKYPE,
	APP_DESCRIPTION,
	APP_FORM_ACTION,
	APP_FULL_NAME,
	APP_GOOGLE_FONTS_URL,
	APP_LOCALE,
	APP_NAME,
	APP_TAGLINE,
	APP_THEME_COLOR,
	APP_URL,
} from "astro:env/client";

const host = new URL(APP_URL).host;

export const site = {
	name: APP_NAME,
	fullName: APP_FULL_NAME,
	title: `${APP_NAME} · ${APP_FULL_NAME} — Consultoría de innovación y negocios`,
	description: APP_DESCRIPTION,
	tagline: APP_TAGLINE,
	url: APP_URL,
	host,
	locale: APP_LOCALE,
	themeColor: APP_THEME_COLOR,
	fontsUrl: APP_GOOGLE_FONTS_URL,
	cta: { label: "Solicita tu diagnóstico", href: "#contacto" },
};

export const nav = [
	{ label: "Nosotros", href: "#nosotros" },
	{ label: "Servicios", href: "#servicios" },
	{ label: "Proceso", href: "#proceso" },
	{ label: "Valores", href: "#valores" },
];

export const hero = {
	eyebrow: "Consultoría de innovación y negocios · México",
	// Titular = tagline; la última palabra va enfatizada.
	title: APP_TAGLINE.split(" ").slice(0, -1).join(" "),
	titleEm: `${APP_TAGLINE.split(" ").at(-1)}.`,
	lead: `${APP_FULL_NAME} significa exactamente eso. Acompañamos a empresas y emprendedores a transformar su modelo de negocio, sus procesos y su tecnología para mejorar su rentabilidad.`,
	secondary: { label: "Ver servicios", href: "#servicios" },
};

export const about = {
	eyebrow: "Quiénes somos",
	title: "Una plataforma de innovación con valores.",
	cards: [
		{
			eyebrow: "Visión",
			title: "Hacia dónde vamos",
			text: "Ser la mejor plataforma de innovación y desarrollo de negocios en México, con la práctica de principios y valores como piedra angular para crear empresas, productos y servicios que generen riqueza para los inversionistas y los países.",
		},
		{
			eyebrow: "Misión",
			title: "Qué hacemos",
			text: "Colaborar con empresarios y emprendedores aportando experiencia, habilidades y visión de negocios y social, en proyectos de gran escala para crear empresas, servicios o productos rentables, o para asociaciones sin fines de lucro.",
		},
	],
	strengths: [
		{
			icon: "board",
			label: "Administración de proyectos",
		},
		{ icon: "bulb", label: "Innovación y desarrollo tecnológico" },
		{ icon: "screen", label: "Tecnologías de información" },
		{
			icon: "heart",
			label: "Principios y valores en cada relación de negocios",
		},
		{ icon: "cap", label: "Acceso a investigadores, académicos y proyectos" },
		{
			icon: "rings",
			label:
				"Alianzas con firmas de propiedad intelectual, legal, fiscal y calidad",
		},
	],
} as const;

export const services = {
	eyebrow: "Servicios de consultoría",
	title: "Nueve áreas para mejorar tu empresa.",
	lead: "Creamos proyectos para innovar tu modelo de negocio, llevar tus procesos a la transformación digital y gestionar iniciativas que mejoren tu rentabilidad.",
	items: [
		{
			title: "Administración",
			list: ["Estrategia fiscal", "Impuestos", "Presupuestos"],
		},
		{
			title: "Recursos Humanos",
			list: [
				"Reclutamiento de mandos medios",
				"Outsourcing de nómina",
				"Rotación",
			],
		},
		{
			title: "Tecnologías de Información",
			list: [
				"ERP, ECM y CRM",
				"Sitio web, Adwords y e-commerce",
				"BPMS, dashboards y BI",
				"Inteligencia artificial y apps web/móvil",
			],
		},
		{
			title: "Sistemas de Calidad",
			list: ["ISO", "Certificaciones", "Capacitación"],
		},
		{
			title: "Desarrollo de Productos",
			list: [
				"Registro de marcas",
				"Desarrollo de patentes",
				"Asesoría en propiedad intelectual",
				"Manuales de identidad",
			],
		},
		{
			title: "Modelos de Negocio",
			list: [
				"Innovación y aceleramiento",
				"Diagnósticos y planes estratégicos",
				"Transformación digital",
				"Gobierno corporativo",
			],
		},
		{
			title: "Proyectos",
			list: [
				"Administración de proyectos",
				"Evaluación de proyectos de inversión",
				"Mejora de ROI 3 a 1",
				"Proyectos de TI y transformación digital",
			],
		},
		{
			title: "Fondos de Gobierno",
			list: [
				"Solicitudes de proyectos",
				"Acompañamiento",
				"Vinculación con universidades",
				"Gestión de proyectos",
			],
		},
		{
			title: "Capacitación",
			list: [
				"Liderazgo y trabajo en equipo",
				"Comités y juntas efectivas",
				"Excel para mandos medios",
				"Dashboards y administración de proyectos",
			],
		},
	],
};

export const signals = {
	eyebrow: "¿Necesitas consultoría?",
	title: "Señales de que es momento de un proyecto.",
	items: [
		"Quieres optimizar recursos o proyectos productivos",
		"Tu modelo de negocio necesita transformarse",
		"Tu empresa aún no inicia su transformación digital",
		"Tus procesos piden mejora o reingeniería",
		"Necesitas reducir o reestructurar costos",
		"Tus mandos medios no manejan KPI’s con claridad",
		"Tu capital humano requiere una mejor gestión",
	],
};

export const process = {
	eyebrow: "Cómo trabajamos",
	title: "De un diagnóstico a un proyecto en marcha.",
	steps: [
		{
			title: "Diagnóstico inicial",
			text: "Revisamos tu operación e identificamos oportunidades.",
		},
		{
			title: "Análisis de impacto",
			text: "Medimos el beneficio financiero y priorizamos proyectos.",
		},
		{
			title: "Documentación jurídica",
			text: "Recibimos la documentación legal de tu empresa.",
		},
		{
			title: "Contrato de servicios",
			text: "Elaboramos el contrato con un esquema de inversión accesible.",
		},
		{
			title: "Kick off",
			text: "Firmamos y arrancamos el proyecto con tu equipo.",
		},
	],
};

export const values = {
	eyebrow: "Lo que fomentamos",
	title: "Valores en cada proyecto.",
	items: [
		"Respeto en las relaciones de trabajo y de negocios",
		"Valorar a todas las personas, sin importar su nivel social o académico",
		"Trabajo en equipo",
		"Actitud de vencedor ante cualquier situación",
	],
};

export const contact = {
	eyebrow: "Contacto",
	title: "Empecemos con un diagnóstico.",
	person: APP_CONTACT_NAME,
	phone: { label: APP_CONTACT_PHONE_DISPLAY, href: `tel:${APP_CONTACT_PHONE}` },
	email: APP_CONTACT_EMAIL,
	skype: APP_CONTACT_SKYPE,
	web: { label: host, href: APP_URL },
	formAction: APP_FORM_ACTION,
	formSubject: `Nueva solicitud de diagnóstico desde ${host}`,
};
