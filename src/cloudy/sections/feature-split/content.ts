/**
 * Types and sample copy for the feature split section. Pages pass their own
 * props; these defaults only make <FeatureSplit /> render a complete section
 * (the "customers" variant) on its own.
 */

/** The product mockup (or photo) drawn in the media column. */
export type MediaKind =
	| "customers"
	| "traffic"
	| "photo"
	| "skills"
	| "connections"
	| "tasks";

export interface Stat {
	title: string;
	text: string;
}

export interface Cta {
	label: string;
	href: string;
}

/** Labels and sample numbers drawn inside the mockup cards. Any key left out keeps its default. */
export interface MockupText {
	customers: { title: string; names: string[] };
	traffic: {
		title: string;
		series: string[];
		months: string[];
		ticks: string[];
	};
	skills: {
		title: string;
		bars: { key: string; label: string; value: number }[];
	};
	connections: {
		title: string;
		range: string;
		stats: { label: string; value: string }[];
	};
	tasks: {
		title: string;
		times: string[];
		active: number;
		items: { percent: string; label: string }[];
	};
}

export const mockupDefaults: MockupText = {
	customers: {
		title: "Top Active Users",
		names: [
			"Kaden Brooks",
			"Omar Haddad",
			"Lucas Moreno",
			"Theodore Lindqvist",
		],
	},
	traffic: {
		title: "Visitor trends",
		series: ["Channel A", "Channel B", "Channel C"],
		months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
		ticks: ["100", "60", "40", "-20", "-80", "-100"],
	},
	skills: {
		title: "Team Strength",
		bars: [
			{ key: "a", label: "Outreach", value: 1 },
			{ key: "b", label: "Writing", value: 5 },
			{ key: "c", label: "Engineers", value: 3 },
			{ key: "d", label: "Product", value: 10 },
		],
	},
	connections: {
		title: "Network",
		range: "Sep 02-Oct 02",
		stats: [
			{ label: "Dormant", value: "312" },
			{ label: "Engaged", value: "2940" },
			{ label: "Overall", value: "3252" },
		],
	},
	tasks: {
		title: "My day",
		times: ["09:00", "10:00", "12:00", "14:00", "15:00", "16:00"],
		active: 3,
		items: [
			{ percent: "45%", label: "UX review" },
			{ percent: "80%", label: "API Integration" },
		],
	},
};

export const defaults = {
	title: ["Know each customer well &", "plan campaigns that fit."],
	text: "Clear customer insight is the base of a calm and productive marketing team, so each campaign reaches people who are ready to buy.",
	stats: [
		{ title: "Spend Monitoring", text: "Steady lift in web sales each day" },
		{ title: "Smart Invoicing", text: "Lower cost to win new prospects" },
	] as Stat[],
	cta: { label: "Try It Free", href: "#" } as Cta,
};
