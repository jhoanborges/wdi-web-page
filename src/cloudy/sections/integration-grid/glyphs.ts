/**
 * Original app glyphs for the integration tiles: simple coloured geometric
 * marks on a 40×40 grid (no real brands). Each shape is an SVG path filled
 * (`fill`) or stroked (`stroke`, 3.2 wide, round caps). Add a key to offer a
 * new glyph.
 */
export interface GlyphShape {
	d: string;
	fill?: string;
	stroke?: string;
	/** Stroke width (default 3.2). */
	width?: number;
}

export const glyphs = {
	/** Three black blades around a centre. */
	tri: [
		{
			d: "M20 19V6M17.5 22.5 9 31.5M22.5 22.5l8.5 9M17 18.5 6 13.5M23 18.5l11-5",
			stroke: "#111111",
			width: 6,
		},
	],
	/** Violet four-point star, outlined. */
	spark: [
		{
			d: "M20 6c1.4 6.6 7.4 12.6 14 14-6.6 1.4-12.6 7.4-14 14-1.4-6.6-7.4-12.6-14-14 6.6-1.4 12.6-7.4 14-14Z",
			stroke: "#594ffe",
		},
	],
	/** Orange burst of eight rays. */
	burst: [
		{
			d: "M20 5v30M5 20h30M9.4 9.4l21.2 21.2M30.6 9.4 9.4 30.6M13.6 6.6l12.8 26.8M26.4 6.6 13.6 33.4",
			stroke: "#fb611f",
		},
	],
	/** Blue forward chevron. */
	chevron: [
		{ d: "M10 8h9.5l11 12h-9.5Z", fill: "#3b48ff" },
		{ d: "M10 32h9.5l11-12h-9.5Z", fill: "#5c6bff" },
	],
	/** Red broken ring. */
	ring: [
		{
			d: "M20 7a13 13 0 0 1 12.6 9.8l-5.8 1.5A7 7 0 0 0 20 13Z",
			fill: "#f2464b",
		},
		{
			d: "M33 22.5A13 13 0 1 1 15.2 7.9l2.1 5.6A7 7 0 1 0 27 22.5Z",
			fill: "#f2464b",
		},
	],
	/** Amber four-point star, filled. */
	star4: [
		{
			d: "M20 4c.9 8.4 7.6 15.1 16 16-8.4.9-15.1 7.6-16 16-.9-8.4-7.6-15.1-16-16 8.4-.9 15.1-7.6 16-16Z",
			fill: "#ffa52f",
		},
	],
	/** Teal corner block with a pale square. */
	block: [
		{ d: "M8 8h24v8H16v16H8Z", fill: "#5fb8c2" },
		{ d: "M23 23h9v9h-9Z", fill: "#bfdcdf" },
	],
	/** Cyan pinwheel. */
	pinwheel: [
		{ d: "M18 5h6v12h-6Z", fill: "#14c8c8" },
		{ d: "M23 18h12v6H23Z", fill: "#14c8c8" },
		{ d: "M16 23h6v12h-6Z", fill: "#14c8c8" },
		{ d: "M5 16h12v6H5Z", fill: "#14c8c8" },
	],
	/** Pink sound wave of rounded bars. */
	wave: [{ d: "M8 16v8M14 10v20M20 6v28M26 12v16M32 17v6", stroke: "#f2508a" }],
	/** Green nested corner stripes. */
	stripes: [{ d: "M7 8h26v26M7 14.5h19.5V34M7 21h13v13", stroke: "#2f9e64" }],
	/** Blue and violet halves of a rounded D. */
	dee: [
		{ d: "M8 7h4a13 13 0 0 1 0 26H8Z", fill: "#3b48ff" },
		{ d: "M19 9.2A13 13 0 0 1 32 20a13 13 0 0 1-13 10.8Z", fill: "#4fa0ff" },
	],
	/** Green dome with a pale leaf and a dot. */
	leaf: [
		{ d: "M8 33V20a12 12 0 0 1 24 0v13Z", fill: "#5cbf52" },
		{ d: "M8 33V24a9 9 0 0 1 9 9Z", fill: "#b3dca6" },
		{
			d: "M20 17c.5 2.3 2.2 4 4.5 4.5-2.3.5-4 2.2-4.5 4.5-.5-2.3-2.2-4-4.5-4.5 2.3-.5 4-2.2 4.5-4.5Z",
			fill: "#ffffff",
		},
		{ d: "M34 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z", fill: "#5cbf52" },
	],
} satisfies Record<string, GlyphShape[]>;

export type GlyphKey = keyof typeof glyphs;
