/** Types and sample content for the call-to-action banner (pages pass their own values). */

export interface Link {
	label: string;
	href: string;
}

export const defaultTitle = [
	"Start growing today and",
	"see what your team can",
	"really achieve.",
];

export const defaultCta: Link = {
	label: "Start 14 Days Free Trial",
	href: "/pricing",
};
