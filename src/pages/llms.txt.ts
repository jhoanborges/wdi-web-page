import type { APIRoute } from "astro";
import { llmsText } from "../lib/llms";

// Resumen del sitio para modelos de lenguaje (llmstxt.org).
export const GET: APIRoute = () =>
	new Response(llmsText(), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
