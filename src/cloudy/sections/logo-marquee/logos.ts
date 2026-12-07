/**
 * The drawn sample wordmarks: each brand name maps to an original glyph, a
 * glyph colour and a lettering style (literal class strings). Names without
 * an entry get a glyph picked from the name itself, so a customer's own brand
 * names always draw something stable.
 */

export type Glyph =
	| "spark"
	| "bars"
	| "chevron"
	| "blocks"
	| "tile"
	| "burst"
	| "star"
	| "cross"
	| "arrow"
	| "dot";

export interface Mark {
	glyph: Glyph;
	/** Glyph colour (literal fill class). */
	tone: string;
	/** Lettering classes. */
	type: string;
	/** Glyph after the name instead of before it. */
	trailing?: boolean;
}

/** Lettering styles. */
const type = {
	heavy: "text-[1.75rem] font-extrabold tracking-[-0.04em] text-[#2b2c3d]",
	lower: "text-[1.875rem] font-semibold tracking-[-0.045em] text-[#1d1b3a]",
	plain:
		"text-[1.625rem] font-medium tracking-[-0.03em] text-(--color-ink,#1c1817)",
	italic: "text-[1.75rem] font-extrabold tracking-[-0.05em] text-[#14105a]",
	bold: "text-[1.625rem] font-bold tracking-[-0.03em] text-(--color-ink,#1c1817)",
	soft: "text-[1.625rem] font-semibold tracking-[-0.02em] text-[#3a3a46]",
	caps: "text-[1.5rem] font-bold tracking-[-0.01em] text-(--color-ink,#1c1817) uppercase",
} as const;

/** Glyph colours. */
const tone = {
	orange: "fill-[#f7a14a]",
	pink: "fill-[#ef4f8b]",
	violet: "fill-[#5b4cf0]",
	lilac: "fill-[#a59cf7]",
	blue: "fill-[#2563eb]",
	teal: "fill-[#14b8a6]",
	ink: "fill-(--color-ink,#1c1817)",
} as const;

export const marks: Record<string, Mark> = {
	zapnest: { glyph: "spark", tone: tone.orange, type: type.heavy },
	glintly: {
		glyph: "dot",
		tone: tone.violet,
		type: type.lower,
		trailing: true,
	},
	beatbox: { glyph: "bars", tone: tone.pink, type: type.plain },
	swyft: {
		glyph: "chevron",
		tone: tone.violet,
		type: type.italic,
		trailing: true,
	},
	trendhive: { glyph: "blocks", tone: tone.blue, type: type.bold },
	lumio: { glyph: "tile", tone: tone.ink, type: type.plain },
	zenora: { glyph: "burst", tone: tone.lilac, type: type.soft },
	tidewave: { glyph: "star", tone: tone.violet, type: type.italic },
	craftory: { glyph: "cross", tone: tone.teal, type: type.soft },
	liftlane: { glyph: "arrow", tone: tone.ink, type: type.caps },
};

const fallbackGlyphs: Glyph[] = [
	"spark",
	"bars",
	"blocks",
	"burst",
	"star",
	"cross",
	"tile",
];
const fallbackTones = [
	tone.violet,
	tone.orange,
	tone.teal,
	tone.blue,
	tone.pink,
];

/** The mark for a brand name: its entry, or a stable pick from the name's letters. */
export function markFor(name: string): Mark {
	const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
	const known = marks[key];
	if (known) return known;
	const sum = [...key].reduce((n, ch) => n + ch.charCodeAt(0), 0);
	return {
		glyph: fallbackGlyphs[sum % fallbackGlyphs.length],
		tone: fallbackTones[sum % fallbackTones.length],
		type: type.bold,
	};
}
