import { useRef } from "react";
import { useDrawer } from "./use-drawer";
import { useMorphMenu } from "./use-morph-menu";

/**
 * Runs the header's behaviour: the desktop morph menu (use-morph-menu.ts) and the mobile drawer
 * with its accordions (use-drawer.ts). It renders only a hidden marker: the links, panels and
 * drawer stay server-rendered Astro markup.
 */
export default function HeaderMenu() {
	const ref = useRef<HTMLSpanElement>(null);
	useMorphMenu(ref);
	useDrawer(ref);
	return <span ref={ref} hidden data-motion-anchor="" />;
}
