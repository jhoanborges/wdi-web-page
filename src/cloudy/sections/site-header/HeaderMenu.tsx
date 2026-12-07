import { type ReactNode, useRef } from "react";
import { useHeaderMenu } from "./use-header-menu";

interface Props {
	/** The bar, backdrop and drawer, rendered by SiteHeader.astro. */
	children?: ReactNode;
}

/**
 * The site header's behaviour: the morphing desktop panel and the mobile drawer
 * (see use-header-menu.ts), bound to the `<header>` that SiteHeader.astro
 * renders around this island. Its own element is `display: contents`, so it
 * adds no box. The markup stays server-rendered as children; the island holds
 * no React state, so it never re-renders and the attributes the hook writes
 * stay in place.
 */
export default function HeaderMenu({ children }: Props) {
	const ref = useRef<HTMLDivElement>(null);
	useHeaderMenu(ref);
	return (
		<div ref={ref} className="contents">
			{children}
		</div>
	);
}
