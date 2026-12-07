/**
 * Site configuration: the ONE place for the brand name, logo, navigation and mega menu,
 * header button, footer, contact details and legal links.
 * The layouts (src/layouts/), the SEO head and the page content files (src/content/) read from
 * here, so a change in this file shows up on every page.
 *
 * Sections never import this file (they must stay installable on their own); the site layout
 * passes these values to the header and footer as props.
 * Colours, fonts and radii live in src/styles/theme.css.
 */

/** Your brand name, written once. Used in the header, footer, page titles, SEO tags and page copy. */
const name = "Flowy";

export type Link = { label: string; href: string };

export const site = {
	name,
	/** Short line used in the home page <title>; empty uses the name alone. */
	tagline: "Lead generation and meeting software",
	description: `${name} helps sales teams find better leads, book meetings faster and take payments in the same flow.`,
	/** BCP 47 language tag for <html lang> and og:locale. */
	locale: "en",
	/** <meta name="theme-color">; keep it equal to --color-bg in src/styles/theme.css. */
	themeColor: "#ffffff",
	/** Default social image (1200×630) in public/. null omits og:image. */
	ogImage: "/og-default.png" as string | null,
	/** Where the logo links to. */
	homeHref: "/",
	/** Smooth (Lenis) scrolling for the whole site. Off under reduced motion. */
	smoothScroll: true,
	/** Nombre accesible del botón de tema (lectores de pantalla). */
	themeToggleLabel: "Toggle dark mode",
} as const;

/** Contact details: footer, contact page and forms. Replace with your own. */
export const contact = {
	email: "hello@example.com",
	address: ["4140 Parker Rd. Allentown,", "New Mexico 31134, USA"],
	offices: [
		{ label: "UK Office", lines: ["Monday to Friday", "9:00 am to 6:00 pm"] },
		{
			label: "USA Office",
			lines: ["4140 Parker Rd. Allentown,", "New Mexico 31134, USA"],
		},
	],
	phones: [
		{ display: "+1-555-014-2286", href: "tel:+15550142286" },
		{ display: "+1-555-019-7731", href: "tel:+15550197731" },
	],
};

/** Header: the "All Pages" mega menu (three columns), plain links and the button at the right. */
export const header = {
	menus: [
		{
			label: "All Pages",
			title: "Browse every page",
			columns: [
				[
					{ label: "Home", href: "/" },
					{ label: "Features", href: "/features" },
					{ label: "Pricing", href: "/pricing" },
				],
				[
					{ label: "Blog", href: "/blog" },
					{
						label: "Blog Details",
						href: "/blog/build-a-lead-list-that-converts",
					},
					{ label: "Contact", href: "/#contact" },
				],
			],
		},
	],
	links: [
		{ label: "Pricing", href: "/pricing" },
		{ label: "Support", href: "/#contact" },
	] as Link[],
	cta: { label: "Start Free Trial", href: "/#contact" } as Link | null,
};

/** Footer: the light footer's link columns and the dark footer's short link row. */
export const footer = {
	blurb:
		"A calmer way to fill your pipeline: smart lead lists, fast booking and simple payments in one place.",
	tagline: "Sales software that simply clicks",
	columns: [
		{
			title: "Product",
			links: [
				{ label: "Features", href: "/features" },
				{ label: "Pricing", href: "/pricing" },
				{ label: "Integrations", href: "/#integrations" },
			],
		},
		{
			title: "Company",
			links: [
				{ label: "Blog", href: "/blog" },
				{ label: "Contact", href: "/#contact" },
				{ label: "Reviews", href: "/#reviews" },
			],
		},
		{
			title: "Resources",
			links: [
				{ label: "Latest Post", href: "/blog/build-a-lead-list-that-converts" },
				{ label: "Plans & FAQ", href: "/pricing" },
			],
		},
	],
	shortLinks: [
		{ label: "Features", href: "/features" },
		{ label: "Pricing", href: "/pricing" },
		{ label: "Blog", href: "/blog" },
		{ label: "Support", href: "/#contact" },
	] as Link[],
	legal: [
		{ label: "Support", href: "/#contact" },
		{ label: "Pricing", href: "/pricing" },
		{ label: "Blog", href: "/blog" },
	] as Link[],
	copyright: `© ${new Date().getFullYear()} ${name}. All rights reserved.`,
};
