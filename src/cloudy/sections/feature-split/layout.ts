/**
 * Literal class maps for the feature split. Each media kind carries the
 * geometry of each block (text column width, media
 * frame size, the card's phone scale), so every class string stays complete
 * and Tailwind sees it.
 */
import type { MediaKind } from "./content";

interface KindLayout {
	/** Phones: true puts the media above the copy. */
	mediaFirst: boolean;
	/** Text column width on desktop. */
	column: string;
	/** Max width of the paragraph. */
	text: string;
	/** Media frame: size and surface. */
	frame: "gradient" | "grey" | "bare";
	/** Frame size (phone, then desktop). */
	size: string;
	/** Card holder: the card's scaled box (phone, then desktop). */
	holder: string;
	/** The card itself: natural size and phone scale from its top left corner. */
	card: string;
}

export const kinds: Record<MediaKind, KindLayout> = {
	customers: {
		mediaFirst: false,
		column: "lg:w-[540px]",
		text: "max-w-[450px]",
		frame: "gradient",
		size: "aspect-[350/360] w-full lg:aspect-auto lg:h-[553px] lg:w-[525px]",
		holder:
			"h-[calc(350px*0.814)] w-[calc(344px*0.814)] lg:h-[350px] lg:w-[344px]",
		card: "h-[350px] w-[344px] origin-top-left scale-[0.814] lg:scale-100",
	},
	traffic: {
		mediaFirst: false,
		column: "lg:w-[505px]",
		text: "max-w-[400px]",
		frame: "gradient",
		size: "aspect-[350/360] w-full lg:aspect-auto lg:h-[554px] lg:w-[525px]",
		holder:
			"h-[calc(337px*0.79)] w-[calc(344px*0.79)] lg:h-[337px] lg:w-[344px]",
		card: "h-[337px] w-[344px] origin-top-left scale-[0.79] lg:scale-100",
	},
	photo: {
		mediaFirst: false,
		column: "lg:w-[475px]",
		text: "max-w-[400px]",
		frame: "gradient",
		size: "aspect-[350/360] w-full lg:aspect-auto lg:h-[553px] lg:w-[525px]",
		holder:
			"h-[calc(398px*0.66)] w-[calc(376px*0.66)] lg:h-[398px] lg:w-[376px]",
		card: "h-[398px] w-[376px] origin-top-left scale-[0.66] lg:scale-100",
	},
	skills: {
		mediaFirst: true,
		column: "lg:w-[616px]",
		text: "max-w-[540px]",
		frame: "grey",
		size: "h-[330px] w-full lg:h-[528px] lg:w-[525px]",
		holder:
			"h-[calc(343px*0.75)] w-[calc(359px*0.75)] lg:h-[343px] lg:w-[359px]",
		card: "h-[343px] w-[359px] origin-top-left scale-[0.75] lg:scale-100",
	},
	connections: {
		mediaFirst: true,
		column: "lg:w-[603px]",
		text: "max-w-[603px]",
		frame: "grey",
		size: "h-[330px] w-full lg:h-[507px] lg:w-[525px]",
		holder:
			"h-[calc(345px*0.75)] w-[calc(362px*0.75)] lg:h-[345px] lg:w-[362px]",
		card: "h-[345px] w-[362px] origin-top-left scale-[0.75] lg:scale-100",
	},
	tasks: {
		mediaFirst: true,
		column: "lg:w-[475px]",
		text: "max-w-[475px]",
		frame: "bare",
		size: "w-full lg:w-[508px]",
		holder:
			"h-[calc(436px*0.61)] w-[calc(508px*0.61)] lg:h-[436px] lg:w-[508px]",
		card: "h-[436px] w-[508px] origin-top-left scale-[0.61] lg:scale-100",
	},
};

/** Media frame surfaces (no borders, no shadows: tone only). */
export const frames = {
	gradient:
		"relative grid place-items-center overflow-hidden rounded-(--radius-card,16px)",
	grey: "relative grid place-items-center overflow-hidden rounded-(--radius-card,16px) bg-(--color-surface,#f8f8f8)",
	bare: "relative grid place-items-center",
} as const;

/** Desktop column order. */
export const sides = {
	right: "lg:flex-row",
	left: "lg:flex-row-reverse",
} as const;

/** Phone order (DOM order is copy, then media). */
export const phoneOrder = {
	copyFirst: "flex-col",
	mediaFirst: "flex-col-reverse",
} as const;

/** Optional big grey panel around both columns. */
export const panels = {
	none: "",
	grey: "rounded-(--radius-panel,24px) bg-(--color-surface,#f8f8f8) p-5 lg:px-[80px] lg:py-[80px]",
} as const;

/** Heading and stat colour: navy (home blocks) or ink (inner pages). */
export const tones = {
	navy: "text-(--color-navy,#100d30)",
	ink: "text-(--color-ink,#1c1817)",
} as const;

/** The light button is told apart by tone: grey on the white page, white inside a grey panel. */
export const buttons = {
	none: "bg-(--color-surface,#f8f8f8) hover:bg-(--color-surface-2,#efefef)",
	grey: "bg-(--color-bg,#ffffff) hover:bg-(--color-surface-2,#efefef)",
} as const;

/** Space above and below the block (phone, then desktop). */
export const padTops = {
	0: "pt-[30px] lg:pt-0",
	50: "pt-[30px] lg:pt-[50px]",
	120: "pt-[60px] lg:pt-[120px]",
} as const;

export const padBottoms = {
	0: "pb-0",
	80: "pb-[10px] lg:pb-[80px]",
	120: "pb-[50px] lg:pb-[120px]",
} as const;

export type PadTop = keyof typeof padTops;
export type PadBottom = keyof typeof padBottoms;
