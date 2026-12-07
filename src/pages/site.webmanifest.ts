import type { APIRoute } from "astro";
import { site } from "../data/site";

// Manifest generado desde src/data/site.ts (nombre, colores).
export const GET: APIRoute = () =>
	new Response(
		JSON.stringify({
			name: site.tagline ? `${site.name} · ${site.tagline}` : site.name,
			short_name: site.name,
			lang: site.locale,
			start_url: "/",
			display: "standalone",
			theme_color: site.themeColor,
			background_color: site.themeColor,
			icons: [192, 512].map((s) => ({
				src: `/android-chrome-${s}x${s}.png`,
				sizes: `${s}x${s}`,
				type: "image/png",
			})),
		}),
		{ headers: { "Content-Type": "application/manifest+json" } },
	);
