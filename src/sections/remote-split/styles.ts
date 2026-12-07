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

/** A skeleton line inside the dark profile card. */
export const SKELETON_DARK = "block h-[6px] rounded-full bg-[#3a3538]";
