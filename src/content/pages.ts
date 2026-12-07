/**
 * Páginas interiores (guías y servicios): textos, SEO y datos estructurados.
 *
 * Cada página de src/pages/ arma su vista con PageHero, GuideBody, FaqList y el banner CTA de
 * Cloudy a partir de una entrada de `pages`. /llms.txt y /sitemap.xml también leen esta lista.
 *
 * Reglas de contenido:
 * - Solo datos verificables, con su fuente en `sources`. Nada de montos, plazos ni porcentajes
 *   inventados; las convocatorias cambian cada año, así que se remite a la publicación oficial.
 * - Sin precios: cotizamos por alcance después del diagnóstico.
 * - Sin nombres de clientes ni testimonios ficticios.
 * - En los párrafos, `[texto](/ruta)` es un enlace (GuideBody) y `*texto*` en los títulos lleva el
 *   énfasis Aurora.
 */

import { contact, cta, organization, site } from "../data/site";
import type { GuideBlock } from "../sections/guide/GuideBody.astro";

export interface InnerPage {
	/** Ruta con barra inicial, sin barra final. */
	path: string;
	/** Tipo de contenido para el JSON-LD principal. */
	kind: "article" | "service";
	seo: { title: string; description: string };
	/** Nombre de la página (migas de pan, footer claro, llms.txt). */
	name: string;
	/** Nombre más corto, para la fila de enlaces del footer oscuro. */
	shortName: string;
	/** Una línea para /llms.txt. */
	summary: string;
	updated: string;
	hero: {
		eyebrow: string;
		title: string[];
		lead: string;
		secondary: { label: string; href: string } | null;
	};
	blocks: GuideBlock[];
	sources: { label: string; href: string }[];
	faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
	ctaTitle: string[];
}

/** Etiquetas comunes de las páginas interiores. */
export const pageLabels = {
	home: "Inicio",
	crumbs: "Migas de pan",
	toc: "En esta página",
	sources: "Fuentes oficiales",
	updated: "Actualizado el",
	resources: "Recursos",
};

const UPDATED = "2026-12-07";

const fondos: InnerPage = {
	path: "/fondos-de-gobierno-innovacion-nuevo-leon",
	kind: "article",
	name: "Fondos de gobierno para innovación en Nuevo León",
	shortName: "Fondos de innovación",
	summary:
		"Guía de apoyos y convocatorias públicas para proyectos de innovación de empresas en Nuevo León (InnovaFest, Sustitución de Importaciones, programas para mipymes y SECIHTI), con requisitos típicos y cómo preparar la solicitud.",
	seo: {
		title: "Apoyos de gobierno para innovación en Nuevo León (guía 2026)",
		description:
			"Qué fondos y apoyos públicos existen para proyectos de innovación de empresas en Nuevo León, quién los publica, qué suelen pedir y cómo preparar una solicitud sólida.",
	},
	updated: UPDATED,
	hero: {
		eyebrow: "Guía · Fondos de innovación",
		title: ["Apoyos de gobierno para", "*innovación* en Nuevo León"],
		lead: "Qué convocatorias públicas existen para empresas que innovan en Nuevo León, quién las publica, qué suelen pedir y cómo preparar un proyecto que llegue completo a la evaluación.",
		secondary: {
			label: "Financiar un proyecto de IA",
			href: "/financiamiento-proyectos-ia",
		},
	},
	blocks: [
		{
			id: "panorama",
			title: "Quién publica los *apoyos*",
			paragraphs: [
				"Los apoyos para innovación empresarial en Nuevo León llegan por dos vías: el gobierno del estado, a través de la Secretaría de Economía estatal, y el gobierno federal, sobre todo la Secretaría de Ciencia, Humanidades, Tecnología e Innovación (SECIHTI, antes CONAHCYT) y la Secretaría de Economía federal.",
				"Cada convocatoria tiene sus reglas, montos y fechas, y casi todas cambian de un año a otro. Por eso esta guía no da cifras de apoyo: te dice dónde buscar, qué preparar y cómo leer una convocatoria antes de invertir tiempo en ella.",
			],
		},
		{
			id: "programas",
			title: "Programas que conviene *seguir*",
			cards: [
				{
					title: "InnovaFest (Nuevo León)",
					text: "Convocatoria del gobierno de Nuevo León, con la Secretaría de Economía federal, para impulsar proyectos de innovación. En 2026 el registro estuvo abierto del 9 de marzo al 11 de mayo.",
				},
				{
					title: "Sustitución de Importaciones",
					text: "Programa estatal que apoya a empresas locales que desarrollan productos o procesos para reemplazar insumos importados. Su cuarta edición premió a cuatro proyectos por más de 53 millones de pesos en conjunto.",
				},
				{
					title: "Fortalecimiento de las Mipymes",
					text: "Programa estatal de apoyo a micro, pequeñas y medianas empresas de Nuevo León. Revisa en nl.gob.mx las reglas vigentes y los rubros que cubre en cada ejercicio.",
				},
				{
					title: "SECIHTI (federal)",
					text: "Su Subsecretaría de Desarrollo Tecnológico, Vinculación e Innovación publica programas para proyectos de desarrollo tecnológico con empresas, a menudo en vinculación con universidades y centros de investigación.",
				},
			],
			note: "La Ley de Ciencia, Tecnología e Innovación del Estado de Nuevo León es el marco que sostiene estos programas. Las fechas y montos cambian cada año: confirma siempre en la convocatoria oficial.",
		},
		{
			id: "requisitos",
			title: "Lo que suelen *pedir*",
			paragraphs: [
				"Cada programa tiene su lista, pero casi todas las convocatorias de innovación piden lo mismo en el fondo: una empresa en regla y un proyecto bien explicado.",
			],
			bullets: [
				"Constancia de situación fiscal y opinión de cumplimiento en positivo.",
				"Acta constitutiva y poderes del representante legal.",
				"Domicilio fiscal o de operación en el estado, cuando el programa es estatal.",
				"Descripción técnica del proyecto: problema, solución, grado de novedad y resultados medibles.",
				"Presupuesto desglosado por rubro y, cuando aplica, la aportación de la empresa.",
				"Cronograma con entregables y responsables.",
			],
		},
		{
			id: "como-preparar",
			title: "Cómo preparar una *solicitud* sólida",
			steps: [
				{
					title: "Lee la convocatoria completa",
					text: "Revisa quién puede participar, qué rubros se apoyan, cómo se evalúa y qué se entrega al cierre. Si tu proyecto no encaja, es mejor saberlo antes.",
				},
				{
					title: "Define el proyecto con resultados medibles",
					text: "Un evaluador busca un problema claro, una solución con algo nuevo y entregables que se puedan verificar: un prototipo, un proceso, una línea de producción.",
				},
				{
					title: "Arma el presupuesto por rubro",
					text: "Separa personal, equipo, servicios y materiales. Cada partida debe tener una razón ligada a un entregable.",
				},
				{
					title: "Prepara la documentación con tiempo",
					text: "La opinión de cumplimiento, los poderes y las cotizaciones de proveedores tardan. Junta todo antes de abrir la plataforma de registro.",
				},
				{
					title: "Planea el seguimiento",
					text: "Ganar el apoyo es la mitad. Los informes técnicos y financieros, y la comprobación del gasto, deciden si puedes volver a participar.",
				},
			],
		},
		{
			id: "como-ayudamos",
			title: "Cómo te acompaña *WDI*",
			paragraphs: [
				"En WDI ayudamos a empresas de Monterrey y del resto de México a convertir una idea en un proyecto que se puede presentar: diagnóstico, definición técnica, presupuesto, gestión de la solicitud y administración del proyecto hasta el cierre.",
				"Si tu proyecto incluye inteligencia artificial o automatización, revisa también cómo [financiar un proyecto de IA con fondos de innovación](/financiamiento-proyectos-ia) y qué hacemos en [automatización con IA y n8n](/automatizacion-ia-monterrey).",
			],
		},
	],
	sources: [
		{
			label: "Gobierno de Nuevo León: invitación a InnovaFest 2026",
			href: "https://www.nl.gob.mx/es/boletines/invita-nuevo-leon-participar-en-innovafest-2026-para-impulsar-proyectos-de-innovacion",
		},
		{
			label:
				"Gobierno de Nuevo León: resultados de la cuarta edición de Sustitución de Importaciones",
			href: "https://www.nl.gob.mx/sites/default/files/repositorio/Dependencias/Secretar%C3%ADa%20de%20Econom%C3%ADa/Noticias/20251111_05_sustituira_pymes_importaciones.docx",
		},
		{
			label:
				"Gobierno de Nuevo León: Programa de Apoyo al Fortalecimiento de las Mipymes",
			href: "https://www.nl.gob.mx/es/publicaciones/aviso-de-privacidad-integral-del-programa-de-apoyo-al-fortalecimiento-de-las-mipymes",
		},
		{
			label:
				"Secretaría de Ciencia, Humanidades, Tecnología e Innovación (SECIHTI)",
			href: "https://secihti.mx",
		},
	],
	faq: {
		eyebrow: "Preguntas frecuentes",
		title: "Dudas sobre los *fondos* de innovación",
		items: [
			{
				q: "¿Una pyme puede recibir apoyos de gobierno para innovación en Nuevo León?",
				a: "Sí. Varios programas estatales están pensados para micro, pequeñas y medianas empresas. Lo importante es que la empresa esté en regla y que el proyecto tenga un componente real de innovación con resultados medibles.",
			},
			{
				q: "¿Cuánto dinero dan los apoyos?",
				a: "Depende de cada convocatoria y cambia cada año. Algunos programas cubren solo una parte del proyecto y piden aportación de la empresa. Revisa siempre las reglas vigentes en la publicación oficial.",
			},
			{
				q: "¿Cuándo abren las convocatorias?",
				a: "Cada programa tiene su calendario. InnovaFest 2026, por ejemplo, tuvo registro del 9 de marzo al 11 de mayo. Conviene preparar el proyecto antes de que abra la convocatoria, porque los plazos de registro son cortos.",
			},
			{
				q: "¿Necesito una universidad o centro de investigación?",
				a: "No siempre. Algunos programas federales valoran o exigen la vinculación con una institución académica; otros, sobre todo los estatales, aceptan proyectos de la empresa sola.",
			},
			{
				q: "¿WDI gestiona la solicitud por mí?",
				a: "Te acompañamos en todo el proceso: diagnóstico, definición del proyecto, presupuesto, armado de la solicitud y administración hasta el cierre. La decisión del apoyo siempre es de la dependencia que publica la convocatoria.",
			},
		],
	},
	ctaTitle: [
		"¿Tu proyecto puede",
		"recibir un apoyo?",
		"*Revisémoslo juntos.*",
	],
};

const automatizacion: InnerPage = {
	path: "/automatizacion-ia-monterrey",
	kind: "service",
	name: "Automatización con IA y n8n en Monterrey",
	shortName: "Automatización con IA",
	summary:
		"Servicio de consultoría para automatizar procesos con n8n, agentes de inteligencia artificial y desarrollo con Claude Code, para empresas de Monterrey y del resto de México.",
	seo: {
		title: "Consultoría de automatización con IA y n8n en Monterrey",
		description:
			"Automatizamos procesos de tu empresa con n8n, agentes de inteligencia artificial y Claude Code. Diagnóstico, diseño, implementación y capacitación para empresas de Monterrey y todo México.",
	},
	updated: UPDATED,
	hero: {
		eyebrow: "Servicio · Automatización con IA",
		title: ["Automatización con *IA*", "y n8n en Monterrey"],
		lead: "Conectamos tus sistemas, quitamos el trabajo repetitivo y ponemos agentes de inteligencia artificial a trabajar en procesos reales de tu empresa, con resultados que se pueden medir.",
		secondary: {
			label: "Fondos para tu proyecto",
			href: "/fondos-de-gobierno-innovacion-nuevo-leon",
		},
	},
	blocks: [
		{
			id: "que-hacemos",
			title: "Qué *automatizamos*",
			paragraphs: [
				"Empezamos por los procesos que más tiempo le quitan a tu equipo: capturas, conciliaciones, seguimiento de clientes, reportes. Luego elegimos la herramienta adecuada para cada uno.",
			],
			cards: [
				{
					title: "Flujos con n8n",
					text: "Conectamos tu CRM, ERP, correo, hojas de cálculo y WhatsApp en flujos que corren solos, con registro de cada paso y alertas cuando algo falla.",
				},
				{
					title: "Agentes de IA",
					text: "Asistentes que leen documentos, clasifican solicitudes, responden preguntas frecuentes o preparan borradores, siempre con una persona que revisa lo importante.",
				},
				{
					title: "Software a la medida con Claude Code",
					text: "Cuando un flujo no basta, desarrollamos la pieza que falta: un portal, una integración o un tablero, con ciclos cortos y código que tu equipo puede mantener.",
				},
				{
					title: "Capacitación",
					text: "Tu equipo aprende a usar, ajustar y vigilar las automatizaciones, para no depender de nosotros en cada cambio.",
				},
			],
		},
		{
			id: "proceso",
			title: "Cómo *trabajamos*",
			steps: [
				{
					title: "Diagnóstico",
					text: "Mapeamos tus procesos, medimos cuánto tiempo y errores generan hoy y elegimos los que más valen la pena.",
				},
				{
					title: "Diseño",
					text: "Definimos el flujo, los sistemas que se conectan, los datos que se mueven y los puntos donde una persona aprueba.",
				},
				{
					title: "Implementación",
					text: "Construimos por etapas cortas, probamos con datos reales y medimos el resultado contra el punto de partida.",
				},
				{
					title: "Operación y mejora",
					text: "Documentamos, capacitamos y damos seguimiento para ajustar lo que el uso diario vaya mostrando.",
				},
			],
		},
		{
			id: "por-que",
			title: "Por qué *WDI*",
			bullets: [
				"Empezamos por el proceso y el negocio, no por la herramienta.",
				"Cada automatización tiene un indicador de antes y después.",
				"Tus datos se quedan en tus sistemas y bajo tus reglas de acceso.",
				"Sabemos administrar proyectos y sistemas de calidad, no solo programar.",
				"Si el proyecto califica, te ayudamos a buscar fondos de innovación para financiarlo.",
			],
			paragraphs: [
				"No damos precios cerrados sin conocer tu operación: cotizamos por alcance después del diagnóstico. Si buscas financiar el proyecto, revisa la guía de [apoyos de gobierno para innovación en Nuevo León](/fondos-de-gobierno-innovacion-nuevo-leon).",
			],
		},
	],
	sources: [],
	faq: {
		eyebrow: "Preguntas frecuentes",
		title: "Dudas sobre *automatización* con IA",
		items: [
			{
				q: "¿Qué es n8n y por qué lo usan?",
				a: "n8n es una plataforma para automatizar flujos de trabajo que conecta aplicaciones y servicios. La usamos porque se puede instalar en la infraestructura de la empresa, lo que da control sobre los datos, y porque permite combinar pasos con inteligencia artificial.",
			},
			{
				q: "¿Necesito cambiar mis sistemas actuales?",
				a: "Casi nunca. La automatización se conecta a lo que ya usas. Si un sistema no tiene forma de integrarse, lo detectamos en el diagnóstico y proponemos alternativas.",
			},
			{
				q: "¿La IA va a tomar decisiones sola?",
				a: "Solo en lo que tú decidas. Diseñamos cada flujo con puntos de revisión humana en lo importante y con registro de lo que hizo cada agente.",
			},
			{
				q: "¿Cuánto cuesta un proyecto de automatización?",
				a: "Depende del número de procesos, los sistemas que se conectan y el nivel de soporte. Cotizamos por alcance después del diagnóstico, para que sepas qué recibes y qué resultado esperar.",
			},
			{
				q: "¿Solo trabajan en Monterrey?",
				a: "No. Atendemos a empresas de Monterrey, Nuevo León y el resto de México. El diagnóstico y el seguimiento pueden ser presenciales o en línea.",
			},
		],
	},
	ctaTitle: ["Encuentra qué procesos", "puedes automatizar", "*esta semana.*"],
};

const financiamiento: InnerPage = {
	path: "/financiamiento-proyectos-ia",
	kind: "article",
	name: "Financiamiento para proyectos de IA",
	shortName: "Financiar tu IA",
	summary:
		"Cómo presentar un proyecto de inteligencia artificial o automatización de una pyme mexicana a fondos de innovación: qué partes del proyecto suelen ser elegibles, cómo plantearlo y cómo combinar la implementación con la gestión del apoyo.",
	seo: {
		title:
			"Financiamiento para proyectos de inteligencia artificial en pymes de México",
		description:
			"Cómo plantear un proyecto de IA o automatización para que pueda competir por fondos de innovación en México: qué es elegible, cómo medir resultados y cómo prepararlo.",
	},
	updated: UPDATED,
	hero: {
		eyebrow: "Guía · IA con fondos de innovación",
		title: ["Automatiza con IA y", "*financia* el proyecto"],
		lead: "Un proyecto de inteligencia artificial puede ser también un proyecto de innovación. Así se plantea para competir por fondos públicos sin perder de vista lo que de verdad necesita tu empresa.",
		secondary: {
			label: "Ver el servicio de automatización",
			href: "/automatizacion-ia-monterrey",
		},
	},
	blocks: [
		{
			id: "por-que",
			title: "La IA también es *innovación*",
			paragraphs: [
				"Los fondos de innovación buscan proyectos que cambien la forma en que una empresa produce, vende o atiende, con resultados que se puedan medir. Un proyecto de IA bien planteado cumple con eso: un proceso nuevo, un producto con capacidades nuevas o un servicio más rápido.",
				"La diferencia está en cómo se plantea. Comprar licencias de software rara vez califica. Desarrollar e integrar una solución que resuelve un problema concreto de tu operación, con un grado de novedad para tu empresa o tu sector, sí puede hacerlo.",
			],
		},
		{
			id: "elegible",
			title: "Qué partes suelen ser *elegibles*",
			paragraphs: [
				"Cada convocatoria define sus rubros, pero en proyectos de tecnología suelen aparecer estos:",
			],
			bullets: [
				"Desarrollo de software y su integración con los sistemas de la empresa.",
				"Servicios de consultoría y vinculación con especialistas o instituciones.",
				"Capacitación del personal que va a operar la solución.",
				"Equipo de cómputo o infraestructura ligada directamente al proyecto.",
				"Pruebas, validación y documentación técnica.",
			],
			note: "Esto es orientativo. Lo que manda son las reglas de operación de cada convocatoria: algunos rubros pueden no estar permitidos o tener topes.",
		},
		{
			id: "como-plantear",
			title: "Cómo *plantear* el proyecto",
			steps: [
				{
					title: "Parte de un problema medible",
					text: "Horas de captura, errores, tiempos de respuesta, inventario detenido. Mide el punto de partida antes de proponer nada.",
				},
				{
					title: "Explica qué es nuevo",
					text: "Describe qué hace la solución que hoy no existe en tu empresa o en tu sector, y por qué la IA es la forma adecuada de hacerlo.",
				},
				{
					title: "Divide en etapas con entregables",
					text: "Prototipo, piloto con datos reales, puesta en operación. Cada etapa con un resultado verificable y su parte del presupuesto.",
				},
				{
					title: "Define cómo vas a medir el éxito",
					text: "Indicadores de antes y después, ligados al problema inicial. Es lo que el evaluador revisa y lo que se reporta al cierre.",
				},
			],
		},
		{
			id: "combo",
			title: "Implementación y fondos, en un mismo *equipo*",
			paragraphs: [
				"En WDI juntamos las dos partes: definimos y construimos la automatización (con n8n, agentes de IA y Claude Code) y, en paralelo, te ayudamos a encontrar la convocatoria adecuada, preparar la solicitud y administrar el proyecto hasta su cierre.",
				"Así el proyecto que presentas es el mismo que se implementa, con un presupuesto realista y entregables que sí se pueden cumplir. Conoce el [servicio de automatización con IA](/automatizacion-ia-monterrey) y la guía de [apoyos de gobierno en Nuevo León](/fondos-de-gobierno-innovacion-nuevo-leon).",
			],
		},
	],
	sources: [
		{
			label:
				"Secretaría de Ciencia, Humanidades, Tecnología e Innovación (SECIHTI)",
			href: "https://secihti.mx",
		},
		{
			label: "Gobierno de Nuevo León: invitación a InnovaFest 2026",
			href: "https://www.nl.gob.mx/es/boletines/invita-nuevo-leon-participar-en-innovafest-2026-para-impulsar-proyectos-de-innovacion",
		},
	],
	faq: {
		eyebrow: "Preguntas frecuentes",
		title: "Dudas sobre *financiar* la IA",
		items: [
			{
				q: "¿Puedo pagar un proyecto de IA con fondos de gobierno?",
				a: "Puede ser, si el proyecto encaja en una convocatoria de innovación y cumple sus reglas. Lo que se apoya es el desarrollo de una solución nueva para la empresa, no la compra de licencias por sí sola.",
			},
			{
				q: "¿El fondo cubre todo el proyecto?",
				a: "Normalmente no. Muchas convocatorias apoyan una parte y piden aportación de la empresa, en dinero o en especie. El porcentaje depende de cada programa.",
			},
			{
				q: "¿Qué pasa si no ganamos el apoyo?",
				a: "El diagnóstico y el plan del proyecto siguen siendo útiles: puedes implementarlo por etapas con recursos propios o presentarlo en la siguiente convocatoria con las observaciones de la evaluación.",
			},
			{
				q: "¿Cuánto tarda el proceso?",
				a: "Depende del calendario de cada convocatoria y de su evaluación. Por eso recomendamos preparar el proyecto antes de que abra el registro.",
			},
		],
	},
	ctaTitle: [
		"Tu proyecto de IA",
		"puede ser también",
		"*un proyecto de innovación.*",
	],
};

/** Páginas interiores, en el orden de /llms.txt, el sitemap y el footer. */
export const pages: InnerPage[] = [fondos, automatizacion, financiamiento];

/** URL absoluta de una ruta del sitio. */
export const absolute = (path: string) => new URL(path, contact.web.href).href;

/** JSON-LD de una página interior: artículo o servicio, preguntas frecuentes y migas de pan. */
export const pageJsonLd = (page: InnerPage): Record<string, unknown>[] => {
	const url = absolute(page.path);
	const org = { "@id": `${absolute("/")}#organizacion` };
	const main =
		page.kind === "service"
			? {
					"@type": "Service",
					"@id": `${url}#servicio`,
					name: page.name,
					description: page.seo.description,
					url,
					provider: org,
					areaServed: organization.areaServed,
					serviceType: page.name,
					inLanguage: site.locale,
				}
			: {
					"@type": "Article",
					"@id": `${url}#articulo`,
					headline: page.seo.title,
					description: page.seo.description,
					url,
					mainEntityOfPage: url,
					dateModified: page.updated,
					author: org,
					publisher: org,
					inLanguage: site.locale,
				};
	return [
		main,
		{
			"@type": "FAQPage",
			"@id": `${url}#preguntas`,
			mainEntity: page.faq.items.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: { "@type": "Answer", text: item.a },
			})),
		},
		{
			"@type": "BreadcrumbList",
			"@id": `${url}#migas`,
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: pageLabels.home,
					item: absolute("/"),
				},
				{ "@type": "ListItem", position: 2, name: page.name, item: url },
			],
		},
	];
};

/** Props de PageHero para una página interior. */
export const pageHero = (page: InnerPage) => ({
	...page.hero,
	crumbs: [{ label: pageLabels.home, href: "/" }, { label: page.name }],
	crumbsLabel: pageLabels.crumbs,
	cta,
	updated: { label: pageLabels.updated, date: page.updated },
});
