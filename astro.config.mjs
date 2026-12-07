// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";
import { loadEnv } from "vite";

const { APP_URL } = loadEnv(
	process.env.NODE_ENV ?? "development",
	process.cwd(),
	"APP_",
);

const pub = (/** @type {Record<string, unknown>} */ opts = {}) =>
	envField.string({ context: "client", access: "public", ...opts });

// https://astro.build/config
export default defineConfig({
	// URL de producción para canonical y Open Graph (APP_URL en .env.local).
	site: APP_URL,
	output: "static",
	// React para las islas interactivas del template Flowy (menús, reveals, acordeones).
	integrations: [react()],
	trailingSlash: "ignore",
	vite: {
		plugins: [tailwindcss()],
	},
	env: {
		// Valores en .env.local (plantilla: .env.example)
		schema: {
			APP_NAME: pub(),
			APP_FULL_NAME: pub(),
			APP_TAGLINE: pub(),
			APP_DESCRIPTION: pub(),
			APP_URL: pub({ url: true }),
			APP_LOCALE: pub({ default: "es-MX" }),
			APP_THEME_COLOR: pub(),
			APP_GOOGLE_FONTS_URL: pub({ url: true }),
			APP_CONTACT_NAME: pub(),
			APP_CONTACT_PHONE: pub(),
			APP_CONTACT_PHONE_DISPLAY: pub(),
			APP_CONTACT_EMAIL: pub(),
			APP_CONTACT_SKYPE: pub({ optional: true }),
			APP_FORM_ACTION: pub({ url: true }),
		},
	},
});
