/**
 * Sample content for the stats band. Pages pass their own props; these
 * defaults only make <StatsBand /> render a complete section on its own.
 * The numbers are sample metrics: replace them with your own.
 */
export interface Stat {
	/** Shown as written; the count-up animates its number (prefix and suffix stay). */
	value: string;
	label: string;
}

export interface StatsPanel {
	title: string;
	text: string;
	cta: { label: string; href: string } | null;
}

export const defaultStats: Stat[] = [
	{ value: "20%", label: "Daily lift in online sales revenue" },
	{ value: "$8.5k", label: "Saved on reaching each new lead" },
	{ value: "4X", label: "Quicker path to ship your product" },
];

export const defaultPanel: StatsPanel = {
	title: "Start Growing Faster",
	text: "Running your daily work has never felt simpler than with these smart tools.",
	cta: { label: "Book A Call", href: "/contact" },
};
