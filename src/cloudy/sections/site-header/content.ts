/**
 * Types and sample content for the site header. Pages pass their own menu (the
 * Cloudy template builds it from src/data/site.ts); these defaults only make
 * <SiteHeader /> render on its own.
 */

export interface Link {
	label: string;
	href: string;
}

/** Built-in glyphs for dropdown links. */
export type NavIcon = "article" | "story" | "help";

export interface NavItem {
	label: string;
	href: string;
	/** Second line under a dropdown link. */
	description?: string;
	/** Icon tile drawn before a dropdown link. */
	icon?: NavIcon;
	/** Dropdown links. */
	children?: NavItem[];
	/** Mega menu: an optional gradient promo card plus link columns. */
	mega?: {
		promo?: { title: string; points: string[]; cta: Link };
		columns: { title: string; links: NavItem[] }[];
	};
}

export const defaultNav: NavItem[] = [
	{
		label: "Explore",
		href: "/",
		mega: {
			promo: {
				title: "Meet Cloudy",
				points: ["13 Polished Ready Pages", "Every Section Sold Alone"],
				cta: { label: "Start Free Trial", href: "/pricing" },
			},
			columns: [
				{
					title: "",
					links: [
						{ label: "Home", href: "/" },
						{ label: "Plans", href: "/pricing" },
						{ label: "Our Story", href: "/about" },
						{ label: "Product", href: "/feature" },
						{ label: "Stories", href: "/case-study" },
						{ label: "Journal", href: "/blog" },
					],
				},
				{
					title: "",
					links: [
						{ label: "Contact", href: "/contact" },
						{ label: "Updates", href: "/changelog" },
						{ label: "Terms of Use", href: "/legal/terms-conditions" },
						{ label: "Privacy Notice", href: "/legal/privacy-policy" },
					],
				},
			],
		},
	},
	{ label: "Plans", href: "/pricing" },
	{ label: "Product", href: "/feature" },
	{
		label: "Learn",
		href: "/blog",
		children: [
			{
				label: "Journal",
				href: "/blog",
				icon: "article",
				description: "Fresh Guides & Walkthroughs",
			},
			{
				label: "Customer Wins",
				href: "/case-study",
				icon: "story",
				description: "How teams grow with us",
			},
			{
				label: "Support Desk",
				href: "/contact",
				icon: "help",
				description: "Get help in minutes",
			},
		],
	},
];
