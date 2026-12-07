/**
 * Sample content for the tool cards. Pages pass their own props; these
 * defaults only make <ToolCards /> render a complete section on its own.
 * Names and numbers in the mockups are sample data.
 */
export type ToolMockup = "people" | "lines" | "timeline";

export interface ToolCard {
	title: string;
	text: string;
	/** Which dashboard the card's grey panel shows. */
	mockup: ToolMockup;
}

/** Labels and sample data drawn in the three dashboards. */
export interface ToolMockupText {
	people: {
		title: string;
		filter: string;
		rows: { name: string; role: string; amount: string }[];
	};
	lines: {
		title: string;
		toggle: string;
		yLabels: string[];
		xLabels: string[];
	};
	timeline: {
		title: string;
		subtitle: string;
		tasks: string[];
		days: string[];
	};
}

export const defaultTitle: string[] = [
	"The toolkit you need for scaling quickly",
];

export const defaultCards: ToolCard[] = [
	{
		title: "Campaign Automation",
		text: "Line up every campaign step ahead of time so your marketers can plan with ease.",
		mockup: "people",
	},
	{
		title: "Clear Live Reporting",
		text: "See results the moment they land, so each decision rests on solid, current data.",
		mockup: "lines",
	},
	{
		title: "Results Breakdown",
		text: "Write messages that land, helped by smart AI content ideas.",
		mockup: "timeline",
	},
];

export const defaultMockupText: ToolMockupText = {
	people: {
		title: "Top performers",
		filter: "Jul",
		rows: [
			{ name: "Ryan Mercer", role: "Outreach", amount: "$21,380" },
			{ name: "Marcus Holloway", role: "Partners", amount: "$12,045" },
			{ name: "Owen Clarke", role: "Outreach", amount: "$19,870" },
		],
	},
	lines: {
		title: "Interaction",
		toggle: "Toggle",
		yLabels: ["90", "60", "30", "0"],
		xLabels: ["09.30", "10.00", "10.30", "11.00"],
	},
	timeline: {
		title: "Work timeline",
		subtitle: "Every step of the launch, day by day",
		tasks: ["Research", "Sketch", "Prototype", "Review"],
		days: ["12", "13", "14", "15", "16", "17", "18", "19"],
	},
};
