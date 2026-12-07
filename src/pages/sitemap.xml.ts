import type { APIRoute } from "astro";
import { absolute, pages } from "../content/pages";

// Sitemap: la home y las páginas interiores (/home2 queda fuera: es noindex).
export const GET: APIRoute = () => {
	const urls = [
		{ loc: absolute("/"), lastmod: null as string | null },
		...pages.map((p) => ({ loc: absolute(p.path), lastmod: p.updated })),
	];
	const body = urls
		.map(
			(u) =>
				`  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`,
		)
		.join("\n");
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
};
