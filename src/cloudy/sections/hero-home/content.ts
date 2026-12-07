/**
 * Sample content for the floating cards hero. Pages pass their own props (and
 * photo URLs); these defaults only make <HeroHome /> render a complete section
 * on its own. Figures in the cards are sample data.
 */
export interface HeroCardsText {
	report: {
		title: string;
		subtitle: string;
		filter: string;
		/** Five bars, left to right; `faded` draws a plain light bar (the selected month). */
		bars: { month: string; value: string; height: number; faded?: boolean }[];
	};
	overview: {
		title: string;
		value: string;
		caption: string;
		/** Line under the gauge; the `highlight` part is drawn in orange. */
		note: { before: string; highlight: string; after: string };
		/** Lit segments out of 14. */
		filled: number;
	};
}

export const defaultEyebrow = "The sales workspace for growing teams";
export const defaultTitle: string[] = [
	"Lift organic sales",
	"with one tidy plan",
	"across your team.",
];
export const defaultText =
	"Work side by side with your team, open your projects from any device, and keep every task on track.";
export const defaultCta = {
	label: "Try It Free for 14 Days",
	href: "/contact",
};
export const defaultNote = "No card needed to start";

export const defaultCardsText: HeroCardsText = {
	report: {
		title: "Deal summary",
		subtitle: "Your numbers for each day",
		filter: "Today",
		bars: [
			{ month: "Jan", value: "$5,310", height: 150 },
			{ month: "Feb", value: "$9,140", height: 210, faded: true },
			{ month: "Mar", value: "$4,870", height: 114 },
			{ month: "Apr", value: "$6,320", height: 155 },
			{ month: "May", value: "$7,960", height: 194 },
		],
	},
	overview: {
		title: "Sales snapshot",
		value: "76.4%",
		caption: "Revenue growth",
		note: {
			before: "You’re among the top ",
			highlight: "3%",
			after: " sellers",
		},
		filled: 9,
	},
};
