/**
 * Shared class strings for this section. Each value is a complete, literal
 * Tailwind class list so the scanner sees every class.
 */

/** Display font with its fallback stack. */
export const DISPLAY =
	"font-(family-name:--font-display,ui-sans-serif,system-ui,sans-serif)";

/** The three-colour gradient behind the product mockups (purple, peach, cyan). */
export const GRADIENT =
	"bg-[linear-gradient(90deg,var(--color-grad-from,#ac80f4),color-mix(in_oklch,var(--color-grad-from,#ac80f4)_35%,var(--color-grad-via,#fec281))_28%,var(--color-grad-via,#fec281)_50%,color-mix(in_srgb,var(--color-grad-via,#fec281)_55%,var(--color-grad-to,#79f4f3))_74%,var(--color-grad-to,#79f4f3))]";

/** Film grain over the gradient: the Grain.astro noise layer, blended over the colours. */
export const GRAIN =
	"pointer-events-none absolute inset-0 size-full opacity-60 mix-blend-overlay";

/** A white mockup card floating on the gradient (no border, no shadow: tone only). */
export const CARD =
	"rounded-[8px] bg-(--color-surface,#ffffff) text-(--color-ink,#1e1a1c)";

/** A skeleton line inside a light card. */
export const SKELETON = "block h-[5px] rounded-full bg-(--color-field,#eceef1)";

/** A skeleton line inside a dark card. */
export const SKELETON_DARK = "block rounded-full bg-[#46424a]";

/**
 * Mockup size per breakpoint. The composition is drawn at its desktop size inside
 * `stage` and scaled down as a whole, so every card and doodle keeps its place.
 */
export const mockupBox = {
	booking: {
		frame:
			"h-[457px] w-[492px] max-[1439px]:h-[393px] max-[1439px]:w-[423px] max-[991px]:h-[338px] max-[991px]:w-[364px] max-[767px]:h-[279px] max-[767px]:w-[300px]",
		stage: "h-[457px]",
	},
	payment: {
		frame:
			"h-[452px] w-[492px] max-[1439px]:h-[389px] max-[1439px]:w-[423px] max-[991px]:h-[334px] max-[991px]:w-[364px] max-[767px]:h-[276px] max-[767px]:w-[300px]",
		stage: "h-[452px]",
	},
	leads: {
		frame:
			"h-[590px] w-[492px] max-[1439px]:h-[507px] max-[1439px]:w-[423px] max-[991px]:h-[437px] max-[991px]:w-[364px] max-[767px]:h-[360px] max-[767px]:w-[300px]",
		stage: "h-[590px]",
	},
} as const;

/** Scale of the 492px-wide stage at each breakpoint (423, 364 and 300px wide). */
export const STAGE_SCALE =
	"absolute top-0 left-0 w-[492px] origin-top-left max-[1439px]:scale-[0.8598] max-[991px]:scale-[0.7398] max-[767px]:scale-[0.6098]";

/** Grid per layout: media side and the gap between media and copy. */
export const layouts = {
	"left-wide":
		"grid-cols-[492px_minmax(0,557px)] gap-x-[211px] max-[1439px]:grid-cols-[423px_minmax(0,1fr)] max-[1439px]:gap-x-[110px]",
	left: "grid-cols-[492px_minmax(0,635px)] gap-x-[107px] max-[1439px]:grid-cols-[423px_minmax(0,1fr)] max-[1439px]:gap-x-[60px]",
	right:
		"grid-cols-[minmax(0,583px)_492px] gap-x-[107px] max-[1439px]:grid-cols-[minmax(0,1fr)_423px] max-[1439px]:gap-x-[60px]",
} as const;

/** Paragraph width per layout. */
export const textWidth = {
	"left-wide": "max-w-[474px]",
	left: "max-w-[514px]",
	right: "max-w-[472px]",
} as const;
