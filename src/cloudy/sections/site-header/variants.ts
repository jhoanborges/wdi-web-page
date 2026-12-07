/**
 * Literal Tailwind class maps and shared class strings for the site header
 * (never build class names dynamically).
 */

/** Keyboard focus ring on every header control (2px accent outline, offset 3px, 6px corners). */
export const focusRing =
	"focus-visible:rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent,#594ffe)";

/**
 * The dropdown panel: a light grey panel (the surface-2 colour token) with ink text.
 * With no shadow or outline, the grey tone sets it apart from the white page and links highlight on a white chip.
 */
export const menuPanel =
	"bg-(--color-surface-2,#efefef) text-(--color-ink,#1c1817)";

/** The header bar: in the page flow on a white band, or laid over the first section (`overlay`). */
export const barPosition = {
	overlay:
		"absolute inset-x-0 top-0 bg-(--color-bg,#ffffff) min-[810px]:bg-transparent",
	flow: "relative bg-(--color-bg,#ffffff)",
} as const;

/** Top-level desktop link or trigger: accent while it is the current section. */
export const navLinkTone = {
	active: "text-(--color-accent,#594ffe)",
	idle: "text-(--color-ink,#1c1817)",
} as const;

/** Mega menu link colour: the current page is accent. */
export const megaLinkTone = {
	active: "text-(--color-accent,#594ffe)",
	idle: "text-(--color-ink,#1c1817)",
} as const;

/** Drawer link colours. */
export const drawerLinkTone = {
	active: "text-(--color-accent,#594ffe)",
	idle: "text-(--color-ink,#1c1817)",
} as const;

export const drawerSublinkTone = {
	active: "text-(--color-accent,#594ffe)",
	idle: "text-(--color-ink-muted,#4f4b48)",
} as const;
