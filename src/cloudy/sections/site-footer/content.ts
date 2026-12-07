/** Types and sample content for the site footer (pages pass their own values). */

export interface Link {
	label: string;
	href: string;
}

export interface Column {
	title: string;
	links: Link[];
}

export const defaultBlurb =
	"Simplify daily work, lift team output, and power real growth with one connected workspace.";

export const defaultColumns: Column[] = [
	{
		title: "Platform",
		links: [
			{ label: "Plans & Prices", href: "/pricing" },
			{ label: "Connections", href: "/#integrations" },
			{ label: "Connected Apps", href: "/feature" },
			{ label: "Product Tour", href: "/feature" },
		],
	},
	{
		title: "Help",
		links: [
			{ label: "Journal", href: "/blog" },
			{ label: "Post Detail", href: "/blog" },
			{ label: "Stories", href: "/case-study" },
		],
	},
	{
		title: "About",
		links: [
			{ label: "Our Story", href: "/about" },
			{ label: "Updates", href: "/changelog" },
			{ label: "Customer Wins", href: "/case-study" },
			{ label: "Contact", href: "/contact" },
		],
	},
];

export const defaultLegal: Link[] = [
	{ label: "Terms of Service", href: "/legal/terms-conditions" },
	{ label: "Privacy Notice", href: "/legal/privacy-policy" },
];
