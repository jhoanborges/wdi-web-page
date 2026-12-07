/**
 * Textos de la home, un objeto por sección y en el orden de la página. Los textos salen de
 * docs/contenido-landing.md (landing v1 de WDI). src/pages/index.astro solo coloca las secciones.
 * Nombre, contacto y endpoint del formulario vienen de src/data/site.ts (astro:env).
 */
import type { ComponentProps } from "astro/types";
import { photos, photoUrl } from "../data/photos";
import { contact as contactInfo, cta, site } from "../data/site";
import type AiCoreSection from "../sections/ai-core/AiCoreSection.astro";
import type AiScroll from "../sections/ai-scroll/AiScroll.astro";
import type AppGrid from "../sections/app-grid/AppGrid.astro";
import type ContactPanel from "../sections/contact-panel/ContactPanel.astro";
import type DarkSplit from "../sections/dark-split/DarkSplit.astro";
import type FeatureSplit from "../sections/feature-split/FeatureSplit.astro";
import type HeroLeads from "../sections/hero-leads/HeroLeads.astro";
import type LogoMarquee from "../sections/logo-marquee/LogoMarquee.astro";
import type RemoteSplit from "../sections/remote-split/RemoteSplit.astro";
import type ValueTabs from "../sections/value-tabs/ValueTabs.astro";

const avatar = (key: Parameters<typeof photoUrl>[0], size: number) =>
	photoUrl(key, size, size);

export const hero = {
	wash: true,
	underHeader: true,
	title: ["Crecer a través", "de la *innovación*,", `con ${site.name}.`],
	text: `${site.fullName} significa exactamente eso. Acompañamos a empresas y emprendedores a transformar su modelo de negocio, sus procesos y su tecnología para mejorar su rentabilidad.`,
	form: null,
	cta,
	trust: null,
	photo: photoUrl("hLaptop", 335, 409),
	photoAlt: photos.hLaptop.alt,
	booking: {
		title: "Diagnóstico agendado",
		person: {
			name: "Tu empresa",
			role: "Diagnóstico inicial",
			photo: avatar("hAvatarGlasses", 50),
		},
		descriptionLabel: "Agenda",
		timeLabel: "Hora",
	},
	toast: { text: "Diagnóstico solicitado por", name: "tu equipo" },
} satisfies ComponentProps<typeof HeroLeads>;

/* Los mockups (hero, proceso, impacto, valores) no usan nombres de personas: son ilustrativos. */

/** Cinta con las fortalezas de WDI (no son logos de clientes). */
export const logos = {
	logos: [
		{ name: "Administración de proyectos", style: "spark" },
		{ name: "Innovación tecnológica", style: "chevron" },
		{ name: "Tecnologías de información", style: "pinwheel" },
		{ name: "Principios y valores", style: "spark" },
		{ name: "Vinculación académica", style: "chevron" },
		{ name: "Alianzas legales y fiscales", style: "pinwheel" },
	],
} satisfies ComponentProps<typeof LogoMarquee>;

export const splitBooking = {
	id: "proceso",
	mockup: "booking",
	layout: "left-wide",
	padTop: true,
	eyebrow: "Cómo trabajamos",
	eyebrowIcon: "chat",
	title: ["De un diagnóstico", "a un *proyecto en marcha*."],
	text: "Revisamos tu operación, medimos el impacto financiero de cada oportunidad, preparamos el contrato con un esquema de inversión accesible y arrancamos el proyecto con tu equipo.",
	booking: {
		refLabel: "Folio",
		dateLabel: "Kick off",
		statusTitle: "Estado del proyecto",
		statusText: "En marcha",
		person: { name: "Equipo de proyecto", photo: avatar("hAvatarNavy", 49) },
	},
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitPayment = {
	mockup: "payment",
	layout: "right",
	eyebrow: "Análisis de impacto",
	eyebrowIcon: "card",
	title: ["Proyectos que se pagan", "solos: *ROI de 3 a 1*."],
	text: "Medimos el beneficio financiero de cada proyecto y lo priorizamos antes de empezar, para que cada peso invertido regrese multiplicado.",
	payment: {
		title: "Evaluación",
		date: "Hoy",
		person: { name: "Comité directivo", photo: avatar("hAvatarBeard", 50) },
		amountLabel: "Retorno esperado",
		amount: "3 a 1",
		verifiedLabel: "Aprobado",
		idLabel: "Proyecto",
		noteLabel: "Nota:",
		note: "Proyecto priorizado por su beneficio financiero en el análisis de impacto.",
	},
} satisfies ComponentProps<typeof FeatureSplit>;

export const splitLeads = {
	id: "senales",
	mockup: "leads",
	layout: "left",
	eyebrow: "",
	title: ["Señales de que es momento", "de un *proyecto*."],
	text: "Quieres optimizar recursos, tu modelo de negocio necesita transformarse, tu empresa aún no inicia su transformación digital o tus procesos piden mejora o reingeniería.",
	cta,
	features: [
		{
			icon: "copy",
			title: "Costos y procesos",
			text: "Reducimos o reestructuramos costos y rediseñamos tus procesos.",
		},
		{
			icon: "card",
			title: "KPI’s y capital humano",
			text: "Tus mandos medios manejan KPI’s claros y tu equipo se gestiona mejor.",
		},
	],
	leads: {
		title: "Proyectos priorizados",
		total: "9 áreas",
		people: [
			{ name: "Diagnóstico", photo: avatar("hAvatarBeard", 47), done: true },
			{ name: "Análisis", photo: avatar("hAvatarWhiteTee", 47), done: true },
			{ name: "Documentación", photo: avatar("hAvatarJacket", 47), done: true },
			{ name: "Contrato", photo: avatar("hAvatarCrew", 47), done: false },
			{ name: "Kick off", photo: avatar("hAvatarDarkHair", 47), done: false },
		],
	},
} satisfies ComponentProps<typeof FeatureSplit>;

/** Quiénes somos: visión, misión y fortalezas en las tarjetas del template de testimonios. */
export const testimonials = {
	id: "nosotros",
	eyebrow: "Quiénes somos",
	title: ["Una plataforma de innovación", "con *valores*."],
	interval: 6000,
	listLabel: "Visión, misión y fortalezas",
	items: [
		{
			label: "Visión",
			kicker: "Hacia dónde vamos",
			icon: "telescope",
			title: "Ser la mejor plataforma de innovación y negocios de México.",
			text: "Crear empresas, productos y servicios que generen riqueza para los inversionistas y para el país, con principios y valores como piedra angular.",
			points: [
				"Innovación y desarrollo de negocios",
				"Principios y valores",
				"Riqueza para el país",
			],
		},
		{
			label: "Misión",
			kicker: "Qué hacemos",
			icon: "handshake",
			title: "Llevamos proyectos de gran escala a ser rentables.",
			text: "Colaboramos con empresarios y emprendedores con experiencia, habilidades y visión de negocios y social, para crear empresas, servicios o productos rentables, o asociaciones sin fines de lucro.",
			points: [
				"Empresarios y emprendedores",
				"Proyectos rentables",
				"Visión social",
			],
		},
		{
			label: "Fortalezas",
			kicker: "Con qué contamos",
			icon: "layers",
			title: "Un equipo y una red de aliados para cada etapa.",
			text: "De la idea al mercado: gestión, tecnología, investigación y alianzas para que tu proyecto avance sin frenos.",
			points: [
				"Administración de proyectos",
				"Innovación y desarrollo tecnológico",
				"Tecnologías de información",
				"Investigadores y académicos",
				"Alianzas legales, fiscales, de PI y calidad",
			],
		},
	],
} satisfies ComponentProps<typeof ValueTabs>;

export const darkSplit = {
	title: ["Innovación con", "*principios y valores*."],
	text: "Aportamos experiencia, habilidades y visión de negocios para crear empresas, servicios y productos rentables.",
	cta,
	photo: photoUrl("hWorkshop", 276, 349),
	photoAlt: photos.hWorkshop.alt,
	photo2: photoUrl("hTeamMeeting", 244, 319),
	photo2Alt: photos.hTeamMeeting.alt,
} satisfies ComponentProps<typeof DarkSplit>;

export const remoteSplit = {
	id: "valores",
	eyebrow: "Lo que fomentamos",
	title: ["Valores en", "*cada proyecto*."],
	items: [
		"Respeto en las relaciones de trabajo y de negocios.",
		"Valorar a todas las personas, sin importar su nivel social o académico.",
		"Trabajo en equipo.",
		"Actitud de vencedor ante cualquier situación.",
	],
	progress: {
		title: "Avance",
		progress: 46,
		startLabel: "Diagnóstico",
		endLabel: "Kick off",
	},
	profile: {
		name: "Líder de proyecto",
		role: "Seguimiento semanal",
		photo: avatar("hAvatarSuit", 34),
		rows: ["Empresa", "Última revisión", "Fase actual"],
	},
} satisfies ComponentProps<typeof RemoteSplit>;

export const apps = {
	/* Fondo blanco: así se intercala con la banda gris de la sección de IA que le sigue. */
	id: "servicios",
	title: "Nueve áreas para mejorar *tu empresa*",
	text: "Creamos proyectos para innovar tu modelo de negocio, llevar tus procesos a la transformación digital y gestionar iniciativas que mejoren tu rentabilidad.",
	items: [
		{
			glyph: "tiles",
			name: "Administración",
			text: "Estrategia fiscal, impuestos y presupuestos.",
		},
		{
			glyph: "ring",
			name: "Recursos Humanos",
			text: "Reclutamiento de mandos medios, outsourcing de nómina y rotación.",
		},
		{
			glyph: "lens",
			name: "Tecnologías de Información",
			text: "ERP, ECM y CRM; sitio web, Adwords y e-commerce; BPMS, dashboards y BI; inteligencia artificial y apps web/móvil.",
		},
		{
			glyph: "diamond",
			name: "Sistemas de Calidad",
			text: "ISO, certificaciones y capacitación.",
		},
		{
			glyph: "shapes",
			name: "Desarrollo de Productos",
			text: "Registro de marcas, patentes, asesoría en propiedad intelectual y manuales de identidad.",
		},
		{
			glyph: "spark",
			name: "Modelos de Negocio",
			text: "Innovación y aceleramiento, diagnósticos y planes estratégicos, transformación digital y gobierno corporativo.",
		},
		{
			glyph: "arrow",
			name: "Proyectos",
			text: "Administración y evaluación de proyectos de inversión, mejora de ROI 3 a 1 y proyectos de TI.",
		},
		{
			glyph: "leaf",
			name: "Fondos de Gobierno",
			text: "Solicitudes de proyectos, acompañamiento, vinculación con universidades y gestión.",
		},
		{
			glyph: "pulse",
			name: "Capacitación",
			text: "Liderazgo y trabajo en equipo, juntas efectivas, Excel para mandos medios y dashboards.",
		},
	],
} satisfies ComponentProps<typeof AppGrid>;

/**
 * Servicios de IA (id="ia"): mano robótica que se mueve con el scroll y cinco capítulos.
 * Los cuadros salen del video de public/images/originals/ai-hand/.
 */
export const aiScroll = {
	id: "ia",
	frames: { count: 97, src: "/images/ai-hand/frame-{n}.webp", pad: 3 },
	progressLabel:
		"Servicios de inteligencia artificial: n8n, Claude Code y agentes de IA.",
	chapters: [
		{
			label: "Inteligencia artificial",
			eyebrow: "Inteligencia artificial",
			title: ["IA que *trabaja*", "para tu empresa."],
			text: "Somos el equipo de IA aplicada que tu negocio necesita: automatizamos procesos, aceleramos el desarrollo de software y ponemos agentes inteligentes a trabajar con tus datos.",
			tags: ["n8n", "Claude Code", "Agentes de IA", "MCP", "RAG"],
		},
		{
			label: "Automatización n8n",
			eyebrow: "Automatización",
			title: ["Flujos con *n8n*", "que no duermen."],
			text: "Conectamos tu CRM, ERP, correo, hojas de cálculo y WhatsApp en flujos que corren día y noche. Menos captura manual, cero tareas repetitivas.",
			points: [
				"Integraciones entre tus sistemas",
				"Alertas y reportes automáticos",
				"IA en cada paso del flujo",
			],
		},
		{
			label: "Claude Code",
			eyebrow: "Desarrollo con IA",
			title: ["Software a la velocidad", "de *Claude Code*."],
			text: "Desarrollamos con agentes de Claude Code que escriben, prueban y documentan código bajo la revisión de nuestros ingenieros. Más rápido, sin sacrificar calidad.",
			points: [
				"Apps, portales y sistemas a la medida",
				"Integraciones y APIs",
				"Código revisado por expertos",
			],
		},
		{
			label: "Agentes de IA",
			eyebrow: "Agentes de IA",
			title: ["Agentes que *atienden*,", "venden y resuelven."],
			text: "Asistentes en WhatsApp y en tu web que responden con la información de tu empresa, califican prospectos y agendan citas, conectados a tus sistemas.",
			points: [
				"Atención en WhatsApp y web",
				"Respuestas con tus propios datos",
				"Conectados a tu CRM vía MCP",
			],
		},
		{
			label: "Diagnóstico",
			eyebrow: "Empieza hoy",
			title: ["Los mejores en IA", "para hacerte *crecer*."],
			text: "Te decimos qué conviene automatizar primero y cómo medir el ahorro. Escríbenos y agenda tu diagnóstico.",
			cta,
		},
	],
} satisfies ComponentProps<typeof AiScroll>;

/**
 * Núcleo de IA interactivo (sección propia, después de la mano): al pasar el cursor se abre en
 * cinco capas con tarjetas (AiCore.tsx).
 */
export const aiCore = {
	eyebrow: "Cómo funciona",
	title: ["Así trabaja la *IA*", "dentro de tu empresa."],
	text: "Conectamos tus fuentes, le damos el contexto de tu negocio y la ponemos a automatizar procesos y entregar resultados medibles.",
	core: {
		hint: "Pasa el cursor para ver cómo funciona",
		hintTouch: "Toca para ver cómo funciona",
		mainTag: "Capa principal",
		coreLabel: "Mostrar cómo funciona la IA por dentro",
		listLabel: "Cómo funciona la IA en tu empresa",
		worksWith: "Funciona con",
		stages: [
			{
				title: "Fuentes conectadas",
				items: ["Apps", "Documentos", "Datos del negocio"],
				apps: ["WhatsApp", "HubSpot", "Salesforce"],
				icon: "sources",
				side: "right",
			},
			{
				title: "Contexto del negocio",
				items: ["Conocimiento", "Memoria", "Procesos"],
				apps: ["Google Drive", "Notion", "Google Sheets"],
				icon: "context",
				side: "left",
			},
			{
				title: "Inteligencia artificial",
				items: ["Razonamiento", "Análisis", "Decisiones"],
				apps: ["Claude", "OpenAI", "Gemini"],
				side: "right",
				main: true,
			},
			{
				title: "Automatización",
				items: ["Disparadores", "Acciones", "Flujos"],
				apps: ["n8n", "Slack", "GitHub"],
				icon: "automation",
				side: "left",
			},
			{
				title: "Resultados",
				items: ["Reportes", "Indicadores", "Ahorro"],
				apps: ["Google Sheets", "Notion", "Google Analytics"],
				icon: "outcomes",
				side: "right",
			},
		],
	},
} satisfies ComponentProps<typeof AiCoreSection>;

/** Contacto al pie de la home (el header y el footer enlazan a /#contacto). */
export const contact = {
	id: "contacto",
	eyebrow: "Contacto",
	title: ["Solicita tu *diagnóstico*"],
	text: "Cuéntanos qué quieres mejorar en tu empresa. Te respondemos pronto para agendar un diagnóstico inicial.",
	info: [
		{ label: "Contacto", lines: [{ text: contactInfo.name }] },
		{
			label: "Teléfono",
			lines: [
				{ text: contactInfo.phone.display, href: contactInfo.phone.href },
				{ text: `Skype: ${contactInfo.skype}` },
			],
		},
		{
			label: "Correo",
			lines: [
				{ text: contactInfo.email, href: `mailto:${contactInfo.email}` },
				{ text: contactInfo.web.display, href: contactInfo.web.href },
			],
		},
	],
	form: {
		action: contactInfo.formAction,
		hidden: [{ name: "_subject", value: contactInfo.formSubject }],
		honeypot: "_gotcha",
		fields: [
			{ name: "Nombre", label: "Nombre", type: "text", autocomplete: "name" },
			{ name: "email", label: "Correo", type: "email", autocomplete: "email" },
			{ name: "Mensaje", label: "¿Qué quieres mejorar?", type: "textarea" },
		],
		submit: cta.label,
		sending: "Enviando…",
		sent: "Recibimos tu solicitud. Te contactaremos pronto.",
		invalid: "Completa los campos marcados para continuar.",
		error: `No pudimos enviar tu solicitud. Escríbenos a ${contactInfo.email}.`,
		label: "Formulario de contacto",
	},
} satisfies ComponentProps<typeof ContactPanel>;
