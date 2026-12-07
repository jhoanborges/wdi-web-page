/**
 * Texto de /llms.txt y /llms-full.txt (formato llmstxt.org): quién es la empresa, qué hace,
 * cómo contactarla y qué páginas leer. Sale de src/data/site.ts y src/content/pages.ts.
 */
import { absolute, type InnerPage, pages } from "../content/pages";
import { contact, organization, site } from "../data/site";

const header = () =>
	[
		`# ${site.name} · ${site.fullName}`,
		"",
		`> ${site.description}`,
		"",
		`${site.name} es una consultora mexicana de innovación y negocios. Lema: "${site.tagline}". Atiende a empresas de Monterrey, Nuevo León y el resto de México, presencial o en línea.`,
		"",
		"## Servicios y temas",
		"",
		...organization.knowsAbout.map((topic) => `- ${topic}`),
		"",
		"## Contacto",
		"",
		`- Responsable: ${contact.name}`,
		`- Teléfono: ${contact.phone.display}`,
		`- Correo: ${contact.email}`,
		`- Sitio: ${contact.web.href}`,
		`- Zona de servicio: ${organization.areaServed.join(", ")}`,
		"- Precios: se cotiza por alcance después de un diagnóstico inicial.",
		"",
	].join("\n");

const pageLink = (page: InnerPage) =>
	`- [${page.name}](${absolute(page.path)}): ${page.summary}`;

export const llmsText = () =>
	[
		header(),
		"## Páginas",
		"",
		`- [Inicio](${absolute("/")}): servicios, proceso de trabajo, valores y áreas de especialidad de ${site.name}.`,
		...pages.map(pageLink),
		"",
		"## Opcional",
		"",
		`- [Versión completa](${absolute("/llms-full.txt")}): el contenido de todas las guías y servicios en un solo archivo.`,
		"",
	].join("\n");

const strip = (text: string) =>
	text
		.replace(/\*([^*]+)\*/g, "$1")
		.replace(
			/\[([^\]]+)\]\(([^)]+)\)/g,
			(_, label, href) => `${label} (${absolute(href)})`,
		);

const pageText = (page: InnerPage) => {
	const lines = [
		`## ${page.seo.title}`,
		"",
		`URL: ${absolute(page.path)}`,
		`Actualizado: ${page.updated}`,
		"",
		strip(page.hero.lead),
		"",
	];
	for (const block of page.blocks) {
		lines.push(`### ${strip(block.title)}`, "");
		for (const p of block.paragraphs ?? []) lines.push(strip(p), "");
		for (const b of block.bullets ?? []) lines.push(`- ${strip(b)}`);
		if (block.bullets?.length) lines.push("");
		(block.steps ?? []).forEach((s, i) => {
			lines.push(`${i + 1}. ${s.title}: ${strip(s.text)}`);
		});
		if (block.steps?.length) lines.push("");
		for (const c of block.cards ?? [])
			lines.push(`- ${c.title}: ${strip(c.text)}`);
		if (block.cards?.length) lines.push("");
		if (block.note) lines.push(`Nota: ${strip(block.note)}`, "");
	}
	lines.push("### Preguntas frecuentes", "");
	for (const item of page.faq.items) lines.push(`**${item.q}**`, item.a, "");
	if (page.sources.length) {
		lines.push("### Fuentes", "");
		for (const s of page.sources) lines.push(`- [${s.label}](${s.href})`);
		lines.push("");
	}
	return lines.join("\n");
};

export const llmsFullText = () => [header(), ...pages.map(pageText)].join("\n");
