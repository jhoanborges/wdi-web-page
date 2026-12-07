/**
 * Sample content and item types for the site footer. Pass your own copy as props from the
 * layout; these defaults only make the section render on its own.
 */
import type { Props } from "./SiteFooter.astro";

type Defaults = Required<Props>;

export type Link = { label: string; href: string };
export type LinkColumn = { title: string; links: Link[] };

export const defaultBlurb: Defaults["blurb"] =
	"A calmer way to fill your pipeline: smart lead lists, fast booking and simple payments in one place.";

export const defaultTagline: Defaults["tagline"] =
	"Sales software that simply clicks";

export const defaultColumns: Defaults["columns"] = [
	{
		title: "Pages",
		links: [
			{ label: "Features", href: "/features" },
			{ label: "Pricing", href: "/pricing" },
			{ label: "Integrations", href: "/integrations" },
			{ label: "Customer Stories", href: "/case-studies" },
		],
	},
	{
		title: "Company",
		links: [
			{ label: "About", href: "/about" },
			{ label: "Contact", href: "/contact" },
			{ label: "Request Trial", href: "/trial" },
			{ label: "Careers", href: "/careers" },
		],
	},
	{
		title: "Resources",
		links: [
			{ label: "Blog", href: "/blog" },
			{ label: "Sign In", href: "/sign-in" },
			{ label: "Create Account", href: "/sign-up" },
		],
	},
];

export const defaultShortLinks: Defaults["shortLinks"] = [
	{ label: "About", href: "/about" },
	{ label: "Features", href: "/features" },
	{ label: "Stories", href: "/case-studies" },
	{ label: "Support", href: "/contact" },
];

export const defaultLegal: Defaults["legal"] = [
	{ label: "Support", href: "/contact" },
	{ label: "Privacy Policy", href: "/privacy" },
	{ label: "Terms of Service", href: "/terms" },
];
