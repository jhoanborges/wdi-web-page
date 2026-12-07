/**
 * Outline icons for the feature cards: SVG path data on a 24×24 grid, drawn
 * with a 1.5 stroke in the accent colour. Add a key here to offer a new icon.
 */
export const featureIcons = {
	/** Lightning bolt: automation. */
	bolt: [
		"M13.2 2.75 5.6 13.1a.6.6 0 0 0 .48.95h4.67l-1.5 7.2 7.65-10.45a.6.6 0 0 0-.48-.95h-4.7l1.48-7.1Z",
	],
	/** Rising line in a rounded square: analytics. */
	chart: [
		"M4 7.5A3.5 3.5 0 0 1 7.5 4h9A3.5 3.5 0 0 1 20 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5v-9Z",
		"M7.5 12.5c2.5-.3 5.2-1.8 8.5-5",
		"M13.5 7.5H16V10",
		"M8 16.5v-1.5M12 16.5v-2.5M16 16.5v-3",
	],
	/** Envelope with a plus: reports you can send. */
	mail: [
		"M20 11.5V7.5A2.5 2.5 0 0 0 17.5 5h-11A2.5 2.5 0 0 0 4 7.5v9A2.5 2.5 0 0 0 6.5 19H13",
		"m4.5 7.5 6.3 4.3a2.2 2.2 0 0 0 2.4 0l6.3-4.3",
		"M18 14.5v6M15 17.5h6",
	],
} as const;

export type FeatureIcon = keyof typeof featureIcons;
