import type { APIRoute } from "astro";
import { llmsFullText } from "../lib/llms";

// Contenido completo de las guías y servicios para modelos de lenguaje (llmstxt.org).
export const GET: APIRoute = () =>
	new Response(llmsFullText(), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
