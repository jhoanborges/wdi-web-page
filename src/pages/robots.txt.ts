import type { APIRoute } from "astro";
import { absolute } from "../content/pages";

// robots.txt: todo abierto (incluidos los rastreadores de IA), con el sitemap.
export const GET: APIRoute = () =>
	new Response(
		[
			"User-agent: *",
			"Allow: /",
			"Disallow: /home2",
			"",
			`Sitemap: ${absolute("/sitemap.xml")}`,
			"",
		].join("\n"),
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
