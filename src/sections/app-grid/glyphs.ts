/**
 * Original app glyphs for the integration grid, drawn on a 40 × 40 grid. Each glyph is a list
 * of filled paths with their colour. They are invented marks for invented app names, not the
 * logos of real products.
 */
export type GlyphName =
	| "tiles"
	| "equalizer"
	| "lens"
	| "envelope"
	| "shapes"
	| "bag"
	| "ring"
	| "arrow"
	| "blades"
	| "spark"
	| "pulse"
	| "diamond"
	| "cross"
	| "leaf"
	| "stripes";

type Shape = { d: string; fill: string };

/** A circle as a path (centre x, centre y, radius). */
const circle = (x: number, y: number, r: number) =>
	`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

export const glyphs: Record<GlyphName, Shape[]> = {
	/** Four rounded tiles in four colours. */
	tiles: [
		{ d: "M4 8a4 4 0 0 1 4-4h8v12H4V8Z", fill: "#3b82f6" },
		{ d: "M24 4h8a4 4 0 0 1 4 4v8H24V4Z", fill: "#22c55e" },
		{ d: "M4 24h12v12H8a4 4 0 0 1-4-4v-8Z", fill: "#f5b300" },
		{ d: "M24 24h12v8a4 4 0 0 1-4 4h-8V24Z", fill: "#ef4444" },
	],
	/** Green disc with three white equaliser bars. */
	equalizer: [
		{ d: circle(20, 20, 20), fill: "#2fbf6a" },
		{ d: "M11 17h4v10h-4zM18 11h4v18h-4zM25 15h4v12h-4z", fill: "#ffffff" },
	],
	/** Blue disc with a white camera lens. */
	lens: [
		{ d: circle(20, 20, 20), fill: "#3d7bf0" },
		{ d: `${circle(20, 20, 10)}${circle(20, 20, 5)}`, fill: "#ffffff" },
	],
	/** Yellow disc with a dark envelope. */
	envelope: [
		{ d: circle(20, 20, 20), fill: "#fcd34d" },
		{
			d: "M10 13h20v14H10V13Zm2 2v.6l8 5.4 8-5.4V15H12Zm0 3v7h16v-7l-8 5.4-8-5.4Z",
			fill: "#3a2e1f",
		},
	],
	/** A red circle, a violet triangle and a cyan square. */
	shapes: [
		{ d: circle(13, 13, 8), fill: "#ff6a3d" },
		{ d: "M28 5l8 14H20l8-14Z", fill: "#8b5cf6" },
		{ d: "M6 24h14v12H10a4 4 0 0 1-4-4v-8Z", fill: "#14b8a6" },
		{ d: circle(29, 30, 7), fill: "#38bdf8" },
	],
	/** Green shopping bag with a white handle mark. */
	bag: [
		{ d: "M8 13h24l-2 24H10L8 13Z", fill: "#5fb546" },
		{ d: "M14 13a6 6 0 0 1 12 0h-2.5a3.5 3.5 0 0 0-7 0H14Z", fill: "#3d8b2f" },
		{ d: "M16 22a4 4 0 0 0 8 0h-2a2 2 0 0 1-4 0h-2Z", fill: "#ffffff" },
	],
	/** Red ring with a gap. */
	ring: [
		{
			d: "M20 4a16 16 0 1 1-13 6.7l4.6 3.4A10.4 10.4 0 1 0 20 9.6V4Z",
			fill: "#f04438",
		},
	],
	/** Blue arrowhead. */
	arrow: [{ d: "M6 6h12l16 14-16 14H6l10-14L6 6Z", fill: "#3e5cf6" }],
	/** Three black blades around a centre. */
	blades: [
		{
			d: "M20 4l5 10-5 4-5-4 5-10ZM36 27l-11 1-1-6 5-3 7 8ZM4 27l7-8 5 3-1 6-11-1Zm16-1a3 3 0 1 1 0 .1Z",
			fill: "#111111",
		},
	],
	/** Orange four-point spark. */
	spark: [
		{
			d: "M20 3c1.6 9 6 14 17 17-11 3-15.4 8-17 17-1.6-9-6-14-17-17 11-3 15.4-8 17-17Z",
			fill: "#f79009",
		},
	],
	/** Pink pulse bars. */
	pulse: [
		{
			d: "M5 15h3v10H5zM11 10h3v20h-3zM17 5h3v30h-3zM23 10h3v20h-3zM29 13h3v14h-3zM35 17h3v6h-3z",
			fill: "#ee46bc",
		},
	],
	/** Indigo four-point outline. */
	diamond: [
		{
			d: "M20 3c2 9 8 15 17 17-9 2-15 8-17 17-2-9-8-15-17-17 9-2 15-8 17-17Zm0 10c-1.4 3.4-3.6 5.6-7 7 3.4 1.4 5.6 3.6 7 7 1.4-3.4 3.6-5.6 7-7-3.4-1.4-5.6-3.6-7-7Z",
			fill: "#5b4ef0",
		},
	],
	/** Teal cross of four leaves. */
	cross: [
		{
			d: "M16 4h8l-2 11h-4L16 4Zm20 12v8l-11-2v-4l11-2ZM24 36h-8l2-11h4l2 11ZM4 24v-8l11 2v4L4 24Z",
			fill: "#12c2b5",
		},
	],
	/** Green rounded leaf tile with a white star. */
	leaf: [
		{
			d: "M4 20A16 16 0 0 1 20 4h16v16a16 16 0 0 1-16 16H4V20Z",
			fill: "#4ccf72",
		},
		{
			d: "M20 12c.8 4 3 6.2 7 7-4 .8-6.2 3-7 7-.8-4-3-6.2-7-7 4-.8 6.2-3 7-7Z",
			fill: "#ffffff",
		},
	],
	/** Pink disc cut by diagonal stripes. */
	stripes: [
		{
			d: "M8 26 26 8l4 4-18 18-4-4Zm6 8 20-20a16 16 0 0 1-20 20ZM6 14A16 16 0 0 1 14 6L6 14Z",
			fill: "#e04fbf",
		},
	],
};
