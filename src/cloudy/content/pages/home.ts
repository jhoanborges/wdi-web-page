/**
 * Textos de la home, un export por sección y en el orden de la página. Salen de
 * docs/contenido-landing.md (landing v1 de WDI). Las páginas solo los pasan como props:
 * <FeatureCards {...featureCards} />.
 * Nombre, contacto y endpoint del formulario vienen de src/cloudy/data/site.ts (astro:env).
 */
import type { ComponentProps } from "astro/types";
import {
	type SimpleIcon,
	siAstro,
	siConfluence,
	siDocker,
	siFigma,
	siFirebase,
	siGit,
	siGithub,
	siGitlab,
	siGooglecloud,
	siJavascript,
	siJira,
	siKubernetes,
	siMongodb,
	siMysql,
	siNodedotjs,
	siPostgresql,
	siPython,
	siReact,
	siTrello,
	siTypescript,
	siWordpress,
} from "simple-icons";
import { whatsappHref } from "../../../data/site";
import { alt, url } from "../../data/photos";
import { anchors, contact as contactInfo, site } from "../../data/site";
import type ContactSplit from "../../sections/contact-split/ContactSplit.astro";
import type FeatureCards from "../../sections/feature-cards/FeatureCards.astro";
import type FeatureSplit from "../../sections/feature-split/FeatureSplit.astro";
import type HeroHome from "../../sections/hero-home/HeroHome.astro";
import type IntegrationGrid from "../../sections/integration-grid/IntegrationGrid.astro";
import type StatsBand from "../../sections/stats-band/StatsBand.astro";
import type ToolCards from "../../sections/tool-cards/ToolCards.astro";

const cta = { label: "Solicita tu diagnóstico", href: whatsappHref };

/** Ficha de marca: icono de simple-icons; las marcas casi negras usan el color del texto. */
function brand(name: string, icon: SimpleIcon) {
	const hex = icon.hex;
	const [r, g, b] = [0, 2, 4].map((i) =>
		Number.parseInt(hex.slice(i, i + 2), 16),
	);
	const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
	return {
		name,
		icon: { path: icon.path, color: dark ? undefined : `#${hex}` },
	};
}

export const hero = {
	headingLevel: "h1",
	eyebrow: "Consultoría de innovación y negocios · México",
	title: ["Crecer a través", "de la *innovación*,", `con ${site.name}.`],
	text: `${site.fullName} significa exactamente eso. Acompañamos a empresas y emprendedores a transformar su modelo de negocio, sus procesos y su tecnología para mejorar su rentabilidad.`,
	cta,
	note: "Con un esquema de inversión accesible",
	cardsText: {
		report: {
			title: "Resumen de proyectos",
			subtitle: "Ahorro mensual por proyecto",
			filter: "Hoy",
			bars: [
				{ month: "Ene", value: "$53k", height: 150 },
				{ month: "Feb", value: "$91k", height: 210, faded: true },
				{ month: "Mar", value: "$48k", height: 114 },
				{ month: "Abr", value: "$63k", height: 155 },
				{ month: "May", value: "$79k", height: 194 },
			],
		},
		overview: {
			title: "Rentabilidad",
			value: "76.4%",
			caption: "Mejora en procesos",
			note: { before: "Proyectos con ROI de ", highlight: "3 a 1", after: "" },
			filled: 9,
		},
	},
	portraits: [url("suit", 86, 113), url("navy", 93, 119)],
	portraitAlts: [alt("suit"), alt("navy")],
	avatars: [
		url("glasses", 22, 22),
		"",
		url("crewNeck", 22, 22),
		url("tee", 22, 22),
		url("plaid", 22, 22),
	],
} satisfies ComponentProps<typeof HeroHome>;

/** Servicios: las nueve áreas de consultoría. */
export const featureCards = {
	id: "servicios",
	title: ["Nueve áreas para", "mejorar *tu empresa*"],
	cards: [
		{
			icon: "chart",
			title: "Administración",
			text: "Estrategia fiscal, impuestos y presupuestos.",
		},
		{
			icon: "mail",
			title: "Recursos Humanos",
			text: "Reclutamiento de mandos medios, outsourcing de nómina y control de rotación.",
		},
		{
			icon: "bolt",
			title: "Tecnologías de Información",
			text: "ERP, ECM y CRM; sitio web, Adwords y e-commerce; BPMS, dashboards y BI; inteligencia artificial y apps web y móvil.",
		},
		{
			icon: "chart",
			title: "Sistemas de Calidad",
			text: "ISO, certificaciones y capacitación.",
		},
		{
			icon: "bolt",
			title: "Desarrollo de Productos",
			text: "Registro de marcas, desarrollo de patentes, asesoría en propiedad intelectual y manuales de identidad.",
		},
		{
			icon: "chart",
			title: "Modelos de Negocio",
			text: "Innovación y aceleramiento, diagnósticos y planes estratégicos, transformación digital y gobierno corporativo.",
		},
		{
			icon: "bolt",
			title: "Proyectos",
			text: "Administración y evaluación de proyectos de inversión, mejora de ROI 3 a 1 y proyectos de TI y transformación digital.",
		},
		{
			icon: "mail",
			title: "Fondos de Gobierno",
			text: "Solicitudes de proyectos, acompañamiento, vinculación con universidades y gestión de proyectos.",
		},
		{
			icon: "mail",
			title: "Capacitación",
			text: "Liderazgo y trabajo en equipo, comités y juntas efectivas, Excel para mandos medios, dashboards y administración de proyectos.",
		},
	],
} satisfies ComponentProps<typeof FeatureCards>;

/** Nosotros: misión, visión y fortalezas. */
export const splitCustomers = {
	id: "nosotros",
	media: "customers",
	mediaSide: "right",
	tone: "navy",
	padTop: 0,
	padBottom: 80,
	title: ["Una plataforma de", "innovación con *valores*."],
	text: "Colaboramos con empresarios y emprendedores aportando experiencia, habilidades y visión de negocios y social, en proyectos de gran escala para crear empresas, servicios o productos rentables, o para asociaciones sin fines de lucro.",
	stats: [
		{
			title: "Visión",
			text: "Ser la mejor plataforma de innovación y desarrollo de negocios en México.",
		},
		{
			title: "Fortalezas",
			text: "Investigadores, académicos y alianzas legales, fiscales y de calidad.",
		},
	],
	cta,
	avatars: [
		url("blueShirt", 46, 46),
		url("beardBlue", 46, 46),
		url("curlyGlasses", 46, 46),
		url("henley", 46, 46),
	],
	mockup: {
		customers: {
			title: "Equipo del proyecto",
			names: ["Iván Robles", "Omar Haddad", "Lucas Moreno", "Tomás Lindqvist"],
		},
	},
} satisfies ComponentProps<typeof FeatureSplit>;

/** Señales de que es momento de un proyecto. */
export const splitTraffic = {
	id: "senales",
	media: "traffic",
	mediaSide: "left",
	tone: "navy",
	padTop: 50,
	padBottom: 80,
	title: ["Señales de que es momento", "de un *proyecto*."],
	text: "Tus mandos medios no manejan KPI’s con claridad, tu capital humano requiere una mejor gestión o tu modelo de negocio necesita transformarse.",
	points: [
		"Optimizar recursos o proyectos productivos",
		"Iniciar la transformación digital",
		"Mejora o reingeniería de procesos",
		"Reducir o reestructurar costos",
	],
	cta,
	mockup: {
		traffic: {
			title: "Rentabilidad",
			series: ["Ventas", "Costos", "Margen"],
			months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
			ticks: ["100", "60", "40", "-20", "-80", "-100"],
		},
	},
} satisfies ComponentProps<typeof FeatureSplit>;

/** Valores. */
export const splitPhoto = {
	id: "valores",
	media: "photo",
	mediaSide: "right",
	panel: "grey",
	tone: "ink",
	padTop: 50,
	padBottom: 80,
	title: ["Valores en", "cada", "*proyecto*."],
	text: "Principios y valores son la piedra angular de cada relación de negocios que construimos.",
	points: [
		"Respeto en las relaciones de trabajo y de negocios",
		"Valorar a todas las personas",
		"Trabajo en equipo",
		"Actitud de vencedor",
	],
	pointColumns: 2,
	cta,
	photo: url("lounge", 376, 398),
	photoAlt: alt("lounge"),
} satisfies ComponentProps<typeof FeatureSplit>;

export const stats = {
	stats: [
		{ value: "3 a 1", label: "Retorno esperado de cada proyecto" },
		{ value: "9", label: "Áreas de consultoría para tu empresa" },
		{ value: "5", label: "Pasos del diagnóstico al kick off" },
	],
	panel: {
		title: "Empecemos con un *diagnóstico*",
		text: "Revisamos tu operación e identificamos las oportunidades con mayor impacto en tu rentabilidad.",
		cta,
	},
} satisfies ComponentProps<typeof StatsBand>;

/**
 * Herramientas de desarrollo, diseño y gestión con las que trabajamos. Iconos de marca de
 * simple-icons (CC0); Adobe no permite el suyo en ese paquete, así que Illustrator va como texto.
 */
export const integrations = {
	title: ["Desarrollamos con las", "*herramientas* que ya usas."],
	text: "React, Node.js, Python, Illustrator, Jira y más: el stack de desarrollo, diseño y gestión con el que llevamos tus proyectos de TI y transformación digital a producción.",
	cta: { label: "Ver servicios", href: anchors.servicios },
	columnLabel: "Herramientas, columna {n}",
	columns: [
		[
			brand("React", siReact),
			brand("Node.js", siNodedotjs),
			brand("Python", siPython),
			brand("TypeScript", siTypescript),
			brand("JavaScript", siJavascript),
			brand("Astro", siAstro),
		],
		[
			{
				name: "Adobe Illustrator",
				badge: { text: "Ai", color: "#ff9a00", bg: "#330000" },
			},
			brand("Figma", siFigma),
			brand("Jira", siJira),
			brand("Confluence", siConfluence),
			brand("Trello", siTrello),
		],
		[
			brand("GitHub", siGithub),
			brand("Git", siGit),
			brand("GitLab", siGitlab),
			brand("Docker", siDocker),
			brand("Kubernetes", siKubernetes),
		],
		[
			brand("PostgreSQL", siPostgresql),
			brand("MongoDB", siMongodb),
			brand("MySQL", siMysql),
			brand("Firebase", siFirebase),
			brand("Google Cloud", siGooglecloud),
			brand("WordPress", siWordpress),
		],
	],
} satisfies ComponentProps<typeof IntegrationGrid>;

/** Tarjetas de herramientas: lo que impulsamos en la empresa del cliente. */
export const tools = {
	title: ["Lo que necesitas para *escalar tu empresa*"],
	cards: [
		{
			title: "Capital humano",
			text: "Reclutamiento de mandos medios, nómina y control de rotación para un equipo que rinde.",
			mockup: "people",
		},
		{
			title: "Dashboards y BI",
			text: "Indicadores en tiempo real para que cada decisión se apoye en datos claros.",
			mockup: "lines",
		},
		{
			title: "Administración de proyectos",
			text: "Cada fase planeada, medida y entregada a tiempo, con tu equipo al tanto.",
			mockup: "timeline",
		},
	],
	mockupText: {
		people: {
			title: "Mandos medios",
			filter: "Jul",
			rows: [
				{ name: "Ana Ruiz", role: "Operaciones", amount: "92%" },
				{ name: "Marco Díaz", role: "Ventas", amount: "87%" },
				{ name: "Luis Treviño", role: "Finanzas", amount: "90%" },
			],
		},
		lines: {
			title: "Indicadores",
			toggle: "KPI",
			yLabels: ["90", "60", "30", "0"],
			xLabels: ["T1", "T2", "T3", "T4"],
		},
		timeline: {
			title: "Plan del proyecto",
			subtitle: "Cada fase, día por día",
			tasks: ["Diagnóstico", "Análisis", "Contrato", "Kick off"],
			days: ["12", "13", "14", "15", "16", "17", "18", "19"],
		},
	},
	avatars: [
		url("glasses", 42, 42),
		url("crewNeck", 42, 42),
		url("tee", 42, 42),
	],
} satisfies ComponentProps<typeof ToolCards>;

/** Contacto (id="contacto"): datos y endpoint de src/cloudy/data/site.ts. */
export const contactSection = {
	id: "contacto",
	headingLevel: "h2",
	title: "Solicita tu *diagnóstico*",
	text: "Cuéntanos qué quieres mejorar en tu empresa. Te respondemos pronto para agendar un diagnóstico inicial.",
	infoTitle: "Cómo contactarnos:",
	details: [
		{ label: "Contacto:", value: contactInfo.name },
		{
			label: "Cel.:",
			value: contactInfo.phoneDisplay,
			href: `tel:${contactInfo.phone}`,
		},
		{
			label: "Correo:",
			value: contactInfo.email,
			href: `mailto:${contactInfo.email}`,
		},
		{ label: "Skype:", value: contactInfo.skype },
		{
			label: "Web:",
			value: contactInfo.web.display,
			href: contactInfo.web.href,
		},
	],
	action: contactInfo.formAction,
	hidden: [{ name: "_subject", value: contactInfo.formSubject }],
	honeypot: "_gotcha",
	form: {
		firstName: {
			label: "Nombre",
			placeholder: "Nombre",
			error: "Escribe tu nombre.",
		},
		lastName: {
			label: "Apellido",
			placeholder: "Apellido",
			error: "Escribe tu apellido.",
		},
		email: {
			label: "Correo",
			placeholder: "Tu correo",
			error: "Escribe tu correo.",
			invalid: "Escribe un correo válido.",
		},
		subject: { label: "Empresa", placeholder: "Empresa (opcional)" },
		message: {
			label: "¿Qué quieres mejorar?",
			placeholder: "¿Qué quieres mejorar en tu empresa?",
			error: "Cuéntanos brevemente qué quieres mejorar.",
		},
		submit: "Solicita tu diagnóstico",
		sending: "Enviando…",
		success: "Recibimos tu solicitud. Te contactaremos pronto.",
		failed: `No pudimos enviar tu solicitud. Escríbenos a ${contactInfo.email}.`,
	},
} satisfies ComponentProps<typeof ContactSplit>;
