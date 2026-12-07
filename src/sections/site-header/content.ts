/**
 * Sample content and item types for the site header. Pass your own menus and links as props
 * from the layout; these defaults only make the section render on its own.
 */
import type { Props } from "./SiteHeader.astro";

type Defaults = Required<Props>;

export type Link = { label: string; href: string };

/** One menu trigger and its panel: a muted title over columns of links. */
export interface MenuConfig {
	label: string;
	/** Muted line at the top of the panel; empty leaves it out. */
	title?: string;
	/** Each inner array is one column of links. */
	columns: Link[][];
}

export interface HeaderLabels {
	openMenu: string;
	closeMenu: string;
	drawer: string;
	mainNav: string;
	mobileNav: string;
	home: string;
}

export const defaultMenus: Defaults["menus"] = [
	{
		label: "All Pages",
		title: "Browse every page",
		columns: [
			[
				{ label: "Home v1", href: "/" },
				{ label: "Home v2", href: "/home-2" },
				{ label: "Pricing", href: "/pricing" },
				{ label: "About", href: "/about" },
				{ label: "Integrations", href: "/integrations" },
				{ label: "Careers", href: "/careers" },
			],
			[
				{ label: "Features", href: "/features" },
				{ label: "Customer Stories", href: "/case-studies" },
				{ label: "Story Details", href: "/case-studies" },
				{ label: "Request a Trial", href: "/trial" },
				{ label: "Blog", href: "/blog" },
				{ label: "Blog Details", href: "/blog" },
			],
			[
				{ label: "Contact", href: "/contact" },
				{ label: "Sign In", href: "/sign-in" },
				{ label: "Sign Up", href: "/sign-up" },
				{ label: "Terms", href: "/terms" },
				{ label: "Privacy", href: "/privacy" },
				{ label: "404", href: "/404" },
			],
		],
	},
];

export const defaultLinks: Defaults["links"] = [
	{ label: "Pricing", href: "/pricing" },
	{ label: "Support", href: "/contact" },
];
