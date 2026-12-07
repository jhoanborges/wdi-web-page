/**
 * Sample content for the feature cards section. Pages pass their own props;
 * these defaults only make <FeatureCards /> render a complete section on its own.
 */
import type { FeatureIcon } from "./icons";

export interface FeatureCard {
	/** Outline icon drawn above the title. */
	icon: FeatureIcon;
	title: string;
	text: string;
}

/** Heading lines, one string per line. */
export const defaultTitle: string[] = [
	"Strong tools to reach,",
	"engage, and convert",
];

export const defaultCards: FeatureCard[] = [
	{
		icon: "bolt",
		title: "Smart Workflows",
		text: "Put routine steps on autopilot and let the app do the busywork, from lead follow-ups to campaign timing.",
	},
	{
		icon: "chart",
		title: "Live Sales Insights",
		text: "Cut repeat chores with rules that run on their own and keep your whole team focused on the work that counts.",
	},
	{
		icon: "mail",
		title: "Deeper Reporting",
		text: "See plainly how sales, customers and trends are moving, then share reports built on real numbers.",
	},
];
