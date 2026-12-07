/**
 * Sample content for the integration grid. Pages pass their own props; these
 * defaults only make <IntegrationGrid /> render a complete section on its own.
 * App names are invented; screen readers read them, the tiles show the glyph.
 */
import type { GlyphKey } from "./glyphs";

export interface IntegrationApp {
	/** App name, read by screen readers. */
	name: string;
	/** Glyph drawn on the tile (see glyphs.ts). Ignored when `icon` or `badge` is set. */
	glyph?: GlyphKey;
	/**
	 * A brand icon on a 24×24 grid (e.g. from the simple-icons package: `path` and `hex`).
	 * `color` is the fill; omit it to draw in the text colour (for black marks, so they
	 * stay visible in dark mode).
	 */
	icon?: { path: string; color?: string };
	/** A text mark instead of an icon (e.g. "Ai"): letters, text colour and tile colour. */
	badge?: { text: string; color: string; bg: string };
}

/** Title lines, one string per line. */
export const defaultTitle: string[] = [
	"Connect with",
	"100+ go-to work tools.",
];

export const defaultText =
	"Handling your daily tasks has never felt simpler than with these smart links built to keep work moving.";

export const defaultCta = { label: "See All Integrations", href: "/feature" };

/** Four ticker columns, top to bottom; the fourth is hidden below 810px. */
export const defaultColumns: IntegrationApp[][] = [
	[
		{ name: "Craftory", glyph: "tri" },
		{ name: "Zenora", glyph: "ring" },
		{ name: "swyft", glyph: "chevron" },
		{ name: "tidewave", glyph: "pinwheel" },
		{ name: "Beatbox", glyph: "wave" },
		{ name: "LIFTLANE", glyph: "stripes" },
	],
	[
		{ name: "glintly", glyph: "spark" },
		{ name: "Lumio", glyph: "star4" },
		{ name: "Beatbox", glyph: "wave" },
		{ name: "Sproutly", glyph: "leaf" },
		{ name: "Dualis", glyph: "dee" },
	],
	[
		{ name: "Zapnest", glyph: "burst" },
		{ name: "Cornerly", glyph: "block" },
		{ name: "LIFTLANE", glyph: "stripes" },
		{ name: "Craftory", glyph: "tri" },
		{ name: "glintly", glyph: "spark" },
	],
	[
		{ name: "swyft", glyph: "chevron" },
		{ name: "tidewave", glyph: "pinwheel" },
		{ name: "Dualis", glyph: "dee" },
		{ name: "TrendHive", glyph: "spark" },
		{ name: "Zenora", glyph: "ring" },
		{ name: "Sproutly", glyph: "leaf" },
	],
];
