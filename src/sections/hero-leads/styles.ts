/**
 * Shared class strings for this section. Each value is a complete, literal
 * Tailwind class list so the scanner sees every class.
 */

/** Display font with its fallback stack. */
export const DISPLAY =
	"font-(family-name:--font-display,ui-sans-serif,system-ui,sans-serif)";

/** The three-colour gradient behind the mockup (purple, pink, peach, cyan). */
export const GRADIENT =
	"bg-[linear-gradient(90deg,var(--color-grad-from,#ac80f4),color-mix(in_oklch,var(--color-grad-from,#ac80f4)_35%,var(--color-grad-via,#fec281))_28%,var(--color-grad-via,#fec281)_50%,color-mix(in_srgb,var(--color-grad-via,#fec281)_55%,var(--color-grad-to,#79f4f3))_74%,var(--color-grad-to,#79f4f3))]";

/** Film grain over the gradient: the Grain.astro noise layer, blended over the colours. */
export const GRAIN =
	"pointer-events-none absolute inset-0 size-full opacity-60 mix-blend-overlay";

/** A white mockup card (no border, no shadow: tone only). */
export const CARD =
	"rounded-[8px] bg-(--color-surface,#ffffff) text-(--color-ink,#1e1a1c)";

/** A skeleton line inside a light card. */
export const SKELETON = "block h-[5px] rounded-full bg-(--color-field,#eceef1)";

/**
 * The 662 × 515 mockup stage, scaled as a whole per breakpoint: 444 × 345 (992–1439px),
 * 497 × 386 (768–991px) and 285 × 222 (below 768px).
 */
export const FRAME =
	"relative h-[515px] w-[662px] max-[1439px]:h-[345px] max-[1439px]:w-[444px] max-[991px]:mx-auto max-[991px]:h-[386px] max-[991px]:w-[497px] max-[767px]:h-[222px] max-[767px]:w-[285px]";
export const STAGE =
	"absolute top-0 left-0 h-[515px] w-[662px] origin-top-left max-[1439px]:scale-[0.6707] max-[991px]:scale-[0.7508] max-[767px]:scale-[0.4305]";
