// Builds the props of the site-wide sections (header, CTA banner, footer) from
// src/data/site.ts, so every page passes the same values:
//   <SiteHeader slot="header" {...getHeaderProps(Astro.url.pathname)} />
import {
	anchors,
	clientLogos,
	contact,
	ctaBanner,
	footer,
	headerCta,
	nav,
	site,
} from "../data/site";

export function getHeaderProps(currentPath: string) {
	return {
		brand: site.name,
		homeHref: site.homeHref,
		logoSrc: site.logo.src,
		nav,
		cta: headerCta,
		currentPath,
		labels: {
			openMenu: "Abrir menú",
			closeMenu: "Cerrar menú",
			mainNav: "Principal",
			mobileNav: "Menú móvil",
			home: "inicio",
		},
	};
}

export function getCtaProps() {
	return { title: ctaBanner.title, cta: ctaBanner.cta };
}

export function getLogoProps() {
	return { title: clientLogos.title, rows: clientLogos.rows };
}

export function getFooterProps() {
	return {
		brand: site.name,
		homeHref: site.homeHref,
		logoSrc: site.logo.src,
		blurb: footer.blurb,
		columns: footer.columns,
		copyright: footer.copyright,
		legal: footer.legal,
		homeLabel: "inicio",
	};
}

export { anchors, contact, site };
